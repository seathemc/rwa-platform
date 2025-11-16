// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

/**
 * @title IERC3643
 * @dev Interface for ERC-3643 compliant security tokens
 */
interface IERC3643 is IERC20 {
    // Events
    event Transferred(address indexed from, address indexed to, uint256 value);
    event TokensMinted(address indexed to, uint256 amount);
    event TokensBurned(address indexed from, uint256 amount);
    event AddressFrozen(address indexed account);
    event AddressUnfrozen(address indexed account);
    event ForcedTransfer(address indexed from, address indexed to, uint256 amount, address indexed agent);

    // Core functions
    function mint(address to, uint256 amount) external;
    function burn(address from, uint256 amount) external;
    function forceTransfer(address from, address to, uint256 amount) external;
    function freezeAddress(address account) external;
    function unfreezeAddress(address account) external;
    function pause() external;
    function unpause() external;

    // View functions
    function canTransfer(address from, address to, uint256 amount) external view returns (bool);
    function isFrozen(address account) external view returns (bool);
    function frozenTokens(address account) external view returns (uint256);
}
