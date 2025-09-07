// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/Pausable.sol";

contract CustomToken is ERC20, Ownable, Pausable {
    uint8 private _decimals;
    uint256 public maxSupply;
    bool public mintingEnabled;
    bool public burningEnabled;
    
    event MintingToggled(bool enabled);
    event BurningToggled(bool enabled);
    event MaxSupplyUpdated(uint256 newMaxSupply);
    
    constructor(
        string memory name,
        string memory symbol,
        uint8 decimals_,
        uint256 initialSupply,
        uint256 maxSupply_,
        address owner
    ) ERC20(name, symbol) {
        require(decimals_ <= 18, "Decimals cannot exceed 18");
        require(initialSupply <= maxSupply_, "Initial supply cannot exceed max supply");
        require(owner != address(0), "Owner cannot be zero address");
        
        _decimals = decimals_;
        maxSupply = maxSupply_ * 10**decimals_;
        mintingEnabled = true;
        burningEnabled = true;
        
        _mint(owner, initialSupply * 10**decimals_);
        _transferOwnership(owner);
    }
    
    function mint(address to, uint256 amount) public onlyOwner whenNotPaused {
        require(mintingEnabled, "Minting is disabled");
        require(to != address(0), "Cannot mint to zero address");
        require(totalSupply() + amount <= maxSupply, "Exceeds max supply");
        
        _mint(to, amount);
    }
    
    function burn(uint256 amount) public whenNotPaused {
        require(burningEnabled, "Burning is disabled");
        require(amount > 0, "Amount must be greater than 0");
        
        _burn(msg.sender, amount);
    }
    
    function burnFrom(address account, uint256 amount) public onlyOwner whenNotPaused {
        require(burningEnabled, "Burning is disabled");
        require(amount > 0, "Amount must be greater than 0");
        
        _spendAllowance(account, msg.sender, amount);
        _burn(account, amount);
    }
    
    function toggleMinting() public onlyOwner {
        mintingEnabled = !mintingEnabled;
        emit MintingToggled(mintingEnabled);
    }
    
    function toggleBurning() public onlyOwner {
        burningEnabled = !burningEnabled;
        emit BurningToggled(burningEnabled);
    }
    
    function updateMaxSupply(uint256 newMaxSupply) public onlyOwner {
        require(newMaxSupply >= totalSupply(), "New max supply cannot be less than current supply");
        maxSupply = newMaxSupply * 10**_decimals;
        emit MaxSupplyUpdated(maxSupply);
    }
    
    function pause() public onlyOwner {
        _pause();
    }
    
    function unpause() public onlyOwner {
        _unpause();
    }
    
    function decimals() public view override returns (uint8) {
        return _decimals;
    }
    
    function getTokenInfo() public view returns (
        string memory name,
        string memory symbol,
        uint8 decimals_,
        uint256 totalSupply_,
        uint256 maxSupply_,
        bool mintingEnabled_,
        bool burningEnabled_,
        bool paused_
    ) {
        return (
            name(),
            symbol(),
            _decimals,
            totalSupply(),
            maxSupply,
            mintingEnabled,
            burningEnabled,
            paused()
        );
    }
}
