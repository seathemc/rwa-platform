// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts-upgradeable/token/ERC20/ERC20Upgradeable.sol";
import "@openzeppelin/contracts-upgradeable/access/AccessControlUpgradeable.sol";
import "@openzeppelin/contracts-upgradeable/security/PausableUpgradeable.sol";
import "@openzeppelin/contracts-upgradeable/proxy/utils/Initializable.sol";
import "@openzeppelin/contracts-upgradeable/proxy/utils/UUPSUpgradeable.sol";
import "./interfaces/IERC3643.sol";
import "./IdentityRegistry.sol";
import "./Compliance.sol";

/**
 * @title ERC3643Token
 * @dev Implementation of ERC-3643 compliant token for Real-World Assets
 * @notice This token includes identity verification and compliance checks on transfers
 */
contract ERC3643Token is
    Initializable,
    ERC20Upgradeable,
    AccessControlUpgradeable,
    PausableUpgradeable,
    UUPSUpgradeable,
    IERC3643
{
    bytes32 public constant AGENT_ROLE = keccak256("AGENT_ROLE");
    bytes32 public constant UPGRADER_ROLE = keccak256("UPGRADER_ROLE");

    IIdentityRegistry public identityRegistry;
    ICompliance public compliance;

    // Token metadata
    string private _tokenDescription;
    string private _tokenAssetClass;

    // Frozen addresses
    mapping(address => bool) private _frozen;
    mapping(address => uint256) private _frozenTokens;

    /// @custom:oz-upgrades-unsafe-allow constructor
    constructor() {
        _disableInitializers();
    }

    /**
     * @dev Initialize the token with required parameters
     */
    function initialize(
        string memory name_,
        string memory symbol_,
        string memory description_,
        string memory assetClass_,
        address identityRegistry_,
        address compliance_,
        address admin_
    ) public initializer {
        __ERC20_init(name_, symbol_);
        __AccessControl_init();
        __Pausable_init();
        __UUPSUpgradeable_init();

        require(identityRegistry_ != address(0), "Invalid identity registry");
        require(compliance_ != address(0), "Invalid compliance");
        require(admin_ != address(0), "Invalid admin address");

        _tokenDescription = description_;
        _tokenAssetClass = assetClass_;
        identityRegistry = IIdentityRegistry(identityRegistry_);
        compliance = ICompliance(compliance_);

        _grantRole(DEFAULT_ADMIN_ROLE, admin_);
        _grantRole(AGENT_ROLE, admin_);
        _grantRole(UPGRADER_ROLE, admin_);
    }

    /**
     * @dev Mint tokens to a verified address
     * @param to Address to mint tokens to
     * @param amount Amount of tokens to mint
     */
    function mint(address to, uint256 amount)
        external
        onlyRole(AGENT_ROLE)
        whenNotPaused
    {
        require(identityRegistry.isVerified(to), "Recipient not verified");
        require(!_frozen[to], "Recipient is frozen");

        _mint(to, amount);

        emit TokensMinted(to, amount);
    }

    /**
     * @dev Burn tokens from an address
     * @param from Address to burn tokens from
     * @param amount Amount of tokens to burn
     */
    function burn(address from, uint256 amount)
        external
        onlyRole(AGENT_ROLE)
    {
        _burn(from, amount);

        emit TokensBurned(from, amount);
    }

    /**
     * @dev Force transfer tokens (for regulatory/legal reasons)
     * @param from Source address
     * @param to Destination address
     * @param amount Amount to transfer
     */
    function forceTransfer(
        address from,
        address to,
        uint256 amount
    ) external onlyRole(AGENT_ROLE) {
        require(identityRegistry.isVerified(to), "Recipient not verified");

        _transfer(from, to, amount);

        emit ForcedTransfer(from, to, amount, msg.sender);
    }

    /**
     * @dev Freeze an address
     */
    function freezeAddress(address account)
        external
        onlyRole(AGENT_ROLE)
    {
        require(!_frozen[account], "Already frozen");
        _frozen[account] = true;
        _frozenTokens[account] = balanceOf(account);

        emit AddressFrozen(account);
    }

    /**
     * @dev Unfreeze an address
     */
    function unfreezeAddress(address account)
        external
        onlyRole(AGENT_ROLE)
    {
        require(_frozen[account], "Not frozen");
        _frozen[account] = false;
        _frozenTokens[account] = 0;

        emit AddressUnfrozen(account);
    }

    /**
     * @dev Pause all token transfers
     */
    function pause() external onlyRole(AGENT_ROLE) {
        _pause();
    }

    /**
     * @dev Unpause token transfers
     */
    function unpause() external onlyRole(AGENT_ROLE) {
        _unpause();
    }

    /**
     * @dev Check if a transfer is compliant
     */
    function canTransfer(
        address from,
        address to,
        uint256 amount
    ) public view returns (bool) {
        // Check if contract is paused
        if (paused()) return false;

        // Check if addresses are frozen
        if (_frozen[from] || _frozen[to]) return false;

        // Check if both parties have verified identities
        if (!identityRegistry.isVerified(from) || !identityRegistry.isVerified(to)) {
            return false;
        }

        // Check compliance rules
        if (!compliance.canTransfer(from, to, amount)) {
            return false;
        }

        return true;
    }

    /**
     * @dev Override transfer to add compliance checks
     */
    function transfer(address to, uint256 amount)
        public
        virtual
        override
        returns (bool)
    {
        address owner = _msgSender();
        require(canTransfer(owner, to, amount), "Transfer not compliant");

        _transfer(owner, to, amount);

        emit Transferred(owner, to, amount);

        return true;
    }

    /**
     * @dev Override transferFrom to add compliance checks
     */
    function transferFrom(
        address from,
        address to,
        uint256 amount
    ) public virtual override returns (bool) {
        require(canTransfer(from, to, amount), "Transfer not compliant");

        address spender = _msgSender();
        _spendAllowance(from, spender, amount);
        _transfer(from, to, amount);

        emit Transferred(from, to, amount);

        return true;
    }

    /**
     * @dev Get token description
     */
    function description() external view returns (string memory) {
        return _tokenDescription;
    }

    /**
     * @dev Get asset class
     */
    function assetClass() external view returns (string memory) {
        return _tokenAssetClass;
    }

    /**
     * @dev Check if address is frozen
     */
    function isFrozen(address account) external view returns (bool) {
        return _frozen[account];
    }

    /**
     * @dev Get frozen token balance
     */
    function frozenTokens(address account) external view returns (uint256) {
        return _frozenTokens[account];
    }

    /**
     * @dev Required override for UUPS upgrades
     */
    function _authorizeUpgrade(address newImplementation)
        internal
        onlyRole(UPGRADER_ROLE)
        override
    {}

    /**
     * @dev Override _beforeTokenTransfer to add pause functionality
     */
    function _beforeTokenTransfer(
        address from,
        address to,
        uint256 amount
    ) internal virtual {
        super._update(from, to, amount);
        require(!paused(), "Token transfer while paused");
    }
}
