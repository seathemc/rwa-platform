// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts-upgradeable/access/AccessControlUpgradeable.sol";
import "@openzeppelin/contracts-upgradeable/proxy/utils/Initializable.sol";
import "./IdentityRegistry.sol";

/**
 * @title ICompliance
 * @dev Interface for compliance module
 */
interface ICompliance {
    function canTransfer(address from, address to, uint256 amount) external view returns (bool);
}

/**
 * @title Compliance
 * @dev Modular compliance checks for token transfers
 */
contract Compliance is Initializable, AccessControlUpgradeable, ICompliance {
    bytes32 public constant AGENT_ROLE = keccak256("AGENT_ROLE");

    IIdentityRegistry public identityRegistry;

    struct TransferRestrictions {
        bool enabled;
        uint256 maxHolders;
        uint256 currentHolders;
        uint256 lockupPeriod; // in seconds
        uint256 minHoldingPeriod; // minimum time between transfers
        bool accreditationRequired;
        uint256 maxInvestmentPerInvestor;
    }

    TransferRestrictions public restrictions;

    // Track holder count
    mapping(address => bool) private _isHolder;
    address[] private _holders;

    // Track first purchase timestamp for lockup
    mapping(address => uint256) private _firstPurchaseTime;

    // Track last transfer timestamp for minimum holding period
    mapping(address => uint256) private _lastTransferTime;

    // Track total investment per investor
    mapping(address => uint256) private _totalInvestment;

    // Events
    event RestrictionsUpdated();
    event HolderAdded(address indexed holder);
    event HolderRemoved(address indexed holder);

    /// @custom:oz-upgrades-unsafe-allow constructor
    constructor() {
        _disableInitializers();
    }

    /**
     * @dev Initialize the compliance module
     */
    function initialize(
        address admin,
        address identityRegistry_
    ) public initializer {
        __AccessControl_init();

        require(identityRegistry_ != address(0), "Invalid identity registry");

        _grantRole(DEFAULT_ADMIN_ROLE, admin);
        _grantRole(AGENT_ROLE, admin);

        identityRegistry = IIdentityRegistry(identityRegistry_);

        // Default restrictions (can be modified)
        restrictions = TransferRestrictions({
            enabled: true,
            maxHolders: 2000,
            currentHolders: 0,
            lockupPeriod: 0,
            minHoldingPeriod: 0,
            accreditationRequired: false,
            maxInvestmentPerInvestor: 0 // 0 means no limit
        });
    }

    /**
     * @dev Update transfer restrictions
     */
    function updateRestrictions(
        uint256 maxHolders,
        uint256 lockupPeriod,
        uint256 minHoldingPeriod,
        bool accreditationRequired,
        uint256 maxInvestmentPerInvestor
    ) external onlyRole(AGENT_ROLE) {
        restrictions.maxHolders = maxHolders;
        restrictions.lockupPeriod = lockupPeriod;
        restrictions.minHoldingPeriod = minHoldingPeriod;
        restrictions.accreditationRequired = accreditationRequired;
        restrictions.maxInvestmentPerInvestor = maxInvestmentPerInvestor;

        emit RestrictionsUpdated();
    }

    /**
     * @dev Check if a transfer is compliant
     */
    function canTransfer(
        address from,
        address to,
        uint256 amount
    ) external view override returns (bool) {
        if (!restrictions.enabled) return true;

        // Check max holders (only for new holders)
        if (!_isHolder[to] && restrictions.currentHolders >= restrictions.maxHolders) {
            return false;
        }

        // Check lockup period
        if (restrictions.lockupPeriod > 0) {
            uint256 firstPurchase = _firstPurchaseTime[from];
            if (firstPurchase > 0 && block.timestamp < firstPurchase + restrictions.lockupPeriod) {
                return false;
            }
        }

        // Check minimum holding period
        if (restrictions.minHoldingPeriod > 0) {
            uint256 lastTransfer = _lastTransferTime[from];
            if (lastTransfer > 0 && block.timestamp < lastTransfer + restrictions.minHoldingPeriod) {
                return false;
            }
        }

        // Check accreditation requirement
        if (restrictions.accreditationRequired) {
            try identityRegistry.isAccredited(to) returns (bool accredited) {
                if (!accredited) return false;
            } catch {
                return false;
            }
        }

        // Check max investment per investor (would need token price oracle in production)
        if (restrictions.maxInvestmentPerInvestor > 0) {
            // In production, you'd calculate: _totalInvestment[to] + (amount * tokenPrice)
            // For now, we just check the token amount
            if (_totalInvestment[to] + amount > restrictions.maxInvestmentPerInvestor) {
                return false;
            }
        }

        return true;
    }

    /**
     * @dev Add a holder (called by token contract after successful transfer)
     */
    function addHolder(address holder) external onlyRole(AGENT_ROLE) {
        if (!_isHolder[holder]) {
            _isHolder[holder] = true;
            _holders.push(holder);
            restrictions.currentHolders++;

            // Set first purchase time if not set
            if (_firstPurchaseTime[holder] == 0) {
                _firstPurchaseTime[holder] = block.timestamp;
            }

            emit HolderAdded(holder);
        }

        // Update last transfer time
        _lastTransferTime[holder] = block.timestamp;
    }

    /**
     * @dev Remove a holder (when balance reaches 0)
     */
    function removeHolder(address holder) external onlyRole(AGENT_ROLE) {
        if (_isHolder[holder]) {
            _isHolder[holder] = false;
            restrictions.currentHolders--;

            // Remove from array (gas-intensive, consider alternative for large holder counts)
            for (uint256 i = 0; i < _holders.length; i++) {
                if (_holders[i] == holder) {
                    _holders[i] = _holders[_holders.length - 1];
                    _holders.pop();
                    break;
                }
            }

            emit HolderRemoved(holder);
        }
    }

    /**
     * @dev Record investment amount
     */
    function recordInvestment(address investor, uint256 amount) external onlyRole(AGENT_ROLE) {
        _totalInvestment[investor] += amount;
    }

    /**
     * @dev Enable/disable restrictions
     */
    function setRestrictionsEnabled(bool enabled) external onlyRole(AGENT_ROLE) {
        restrictions.enabled = enabled;
        emit RestrictionsUpdated();
    }

    /**
     * @dev Get holder count
     */
    function getHolderCount() external view returns (uint256) {
        return restrictions.currentHolders;
    }

    /**
     * @dev Check if address is holder
     */
    function isHolder(address account) external view returns (bool) {
        return _isHolder[account];
    }

    /**
     * @dev Get first purchase time
     */
    function getFirstPurchaseTime(address account) external view returns (uint256) {
        return _firstPurchaseTime[account];
    }

    /**
     * @dev Get last transfer time
     */
    function getLastTransferTime(address account) external view returns (uint256) {
        return _lastTransferTime[account];
    }

    /**
     * @dev Get total investment
     */
    function getTotalInvestment(address account) external view returns (uint256) {
        return _totalInvestment[account];
    }

    /**
     * @dev Get all holders (use with caution for large arrays)
     */
    function getHolders() external view returns (address[] memory) {
        return _holders;
    }

    /**
     * @dev Get time until lockup expires
     */
    function getTimeUntilLockupExpires(address account) external view returns (uint256) {
        if (restrictions.lockupPeriod == 0) return 0;

        uint256 firstPurchase = _firstPurchaseTime[account];
        if (firstPurchase == 0) return 0;

        uint256 lockupEnd = firstPurchase + restrictions.lockupPeriod;
        if (block.timestamp >= lockupEnd) return 0;

        return lockupEnd - block.timestamp;
    }
}
