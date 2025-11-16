// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts-upgradeable/access/AccessControlUpgradeable.sol";
import "@openzeppelin/contracts-upgradeable/proxy/utils/Initializable.sol";

/**
 * @title IIdentityRegistry
 * @dev Interface for identity registry
 */
interface IIdentityRegistry {
    function isVerified(address account) external view returns (bool);
    function getIdentity(address account) external view returns (address);
    function getCountry(address account) external view returns (uint16);
    function isCountryAllowed(uint16 country) external view returns (bool);
}

/**
 * @title IdentityRegistry
 * @dev Registry for managing verified investor identities
 */
contract IdentityRegistry is Initializable, AccessControlUpgradeable, IIdentityRegistry {
    bytes32 public constant AGENT_ROLE = keccak256("AGENT_ROLE");

    struct Identity {
        address identityContract;
        uint16 country; // ISO 3166-1 numeric country code
        bool verified;
        uint256 verifiedAt;
        uint8 kycLevel; // 1, 2, or 3
        bool accredited;
    }

    // Mapping from investor address to identity
    mapping(address => Identity) private _identities;

    // Allowed countries (ISO 3166-1 numeric codes)
    mapping(uint16 => bool) private _allowedCountries;

    // Events
    event IdentityRegistered(address indexed account, address indexed identity, uint16 country);
    event IdentityUpdated(address indexed account, address indexed identity);
    event IdentityRemoved(address indexed account);
    event CountryAllowed(uint16 indexed country);
    event CountryBlocked(uint16 indexed country);

    /// @custom:oz-upgrades-unsafe-allow constructor
    constructor() {
        _disableInitializers();
    }

    /**
     * @dev Initialize the identity registry
     */
    function initialize(address admin) public initializer {
        __AccessControl_init();

        _grantRole(DEFAULT_ADMIN_ROLE, admin);
        _grantRole(AGENT_ROLE, admin);

        // Allow US by default (840)
        _allowedCountries[840] = true;
    }

    /**
     * @dev Register a new identity
     */
    function registerIdentity(
        address account,
        address identityContract,
        uint16 country,
        uint8 kycLevel,
        bool accredited
    ) external onlyRole(AGENT_ROLE) {
        require(account != address(0), "Invalid address");
        require(_allowedCountries[country], "Country not allowed");
        require(kycLevel >= 1 && kycLevel <= 3, "Invalid KYC level");

        _identities[account] = Identity({
            identityContract: identityContract,
            country: country,
            verified: true,
            verifiedAt: block.timestamp,
            kycLevel: kycLevel,
            accredited: accredited
        });

        emit IdentityRegistered(account, identityContract, country);
    }

    /**
     * @dev Update an existing identity
     */
    function updateIdentity(
        address account,
        address identityContract,
        uint16 country,
        uint8 kycLevel,
        bool accredited
    ) external onlyRole(AGENT_ROLE) {
        require(_identities[account].verified, "Identity not registered");
        require(_allowedCountries[country], "Country not allowed");
        require(kycLevel >= 1 && kycLevel <= 3, "Invalid KYC level");

        _identities[account].identityContract = identityContract;
        _identities[account].country = country;
        _identities[account].kycLevel = kycLevel;
        _identities[account].accredited = accredited;

        emit IdentityUpdated(account, identityContract);
    }

    /**
     * @dev Remove an identity (revoke verification)
     */
    function removeIdentity(address account) external onlyRole(AGENT_ROLE) {
        require(_identities[account].verified, "Identity not registered");

        delete _identities[account];

        emit IdentityRemoved(account);
    }

    /**
     * @dev Allow a country
     */
    function allowCountry(uint16 country) external onlyRole(DEFAULT_ADMIN_ROLE) {
        _allowedCountries[country] = true;
        emit CountryAllowed(country);
    }

    /**
     * @dev Block a country
     */
    function blockCountry(uint16 country) external onlyRole(DEFAULT_ADMIN_ROLE) {
        _allowedCountries[country] = false;
        emit CountryBlocked(country);
    }

    /**
     * @dev Batch allow countries
     */
    function allowCountries(uint16[] calldata countries) external onlyRole(DEFAULT_ADMIN_ROLE) {
        for (uint256 i = 0; i < countries.length; i++) {
            _allowedCountries[countries[i]] = true;
            emit CountryAllowed(countries[i]);
        }
    }

    /**
     * @dev Check if an address is verified
     */
    function isVerified(address account) external view override returns (bool) {
        return _identities[account].verified;
    }

    /**
     * @dev Get identity contract address
     */
    function getIdentity(address account) external view override returns (address) {
        return _identities[account].identityContract;
    }

    /**
     * @dev Get country code
     */
    function getCountry(address account) external view override returns (uint16) {
        return _identities[account].country;
    }

    /**
     * @dev Check if country is allowed
     */
    function isCountryAllowed(uint16 country) external view override returns (bool) {
        return _allowedCountries[country];
    }

    /**
     * @dev Get KYC level
     */
    function getKYCLevel(address account) external view returns (uint8) {
        return _identities[account].kycLevel;
    }

    /**
     * @dev Check if account is accredited
     */
    function isAccredited(address account) external view returns (bool) {
        return _identities[account].accredited;
    }

    /**
     * @dev Get full identity details
     */
    function getIdentityDetails(address account)
        external
        view
        returns (
            address identityContract,
            uint16 country,
            bool verified,
            uint256 verifiedAt,
            uint8 kycLevel,
            bool accredited
        )
    {
        Identity memory identity = _identities[account];
        return (
            identity.identityContract,
            identity.country,
            identity.verified,
            identity.verifiedAt,
            identity.kycLevel,
            identity.accredited
        );
    }
}
