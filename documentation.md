Project 2: Token Launchpad
Overview
A platform for creating and launching ERC-20 tokens without coding knowledge, with built-in tokenomics calculator.
Technical Stack

Smart Contracts: Solidity (Factory Pattern)
Frontend: React/Next.js
Blockchain: Ethereum/BSC/Polygon
Backend: Node.js/Express (optional)

Smart Contract Architecture
TokenFactory.sol
solidity// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import @openzeppelin/contracts/token/ERC20/ERC20.sol;
import @openzeppelin/contracts/access/Ownable.sol;

contract CustomToken is ERC20, Ownable {
    uint8 private _decimals;
    uint256 public maxSupply;
    bool public mintingEnabled;
    
    constructor(
        string memory name,
        string memory symbol,
        uint8 decimals_,
        uint256 initialSupply,
        uint256 maxSupply_,
        address owner
    ) ERC20(name, symbol) {
        _decimals = decimals_;
        maxSupply = maxSupply_;
        mintingEnabled = true;
        _mint(owner, initialSupply);
        _transferOwnership(owner);
    }
    
    function mint(address to, uint256 amount) public onlyOwner {
        require(mintingEnabled, Minting is disabled);
        require(totalSupply() + amount <= maxSupply, Exceeds max supply);
        _mint(to, amount);
    }
    
    function burn(uint256 amount) public {
        _burn(msg.sender, amount);
    }
    
    function decimals() public view override returns (uint8) {
        return _decimals;
    }
}

contract TokenFactory {
    address[] public deployedTokens;
    mapping(address => address[]) public userTokens;
    
    event TokenCreated(address tokenAddress, address creator);
    
    function createToken(
        string memory name,
        string memory symbol,
        uint8 decimals,
        uint256 initialSupply,
        uint256 maxSupply
    ) public payable {
        require(msg.value >= 0.01 ether, Insufficient fee);
        
        CustomToken newToken = new CustomToken(
            name,
            symbol,
            decimals,
            initialSupply * 10**decimals,
            maxSupply * 10**decimals,
            msg.sender
        );
        
        deployedTokens.push(address(newToken));
        userTokens[msg.sender].push(address(newToken));
        
        emit TokenCreated(address(newToken), msg.sender);
    }
    
    function getDeployedTokens() public view returns (address[] memory) {
        return deployedTokens;
    }
    
    function getUserTokens(address user) public view returns (address[] memory) {
        return userTokens[user];
    }
}
Frontend Features

Token Configuration Form

Name, Symbol, Decimals
Initial Supply, Max Supply
Advanced features (mintable, burnable)


Tokenomics Calculator

Supply distribution visualization
Vesting schedule calculator
Token allocation pie chart


Deployment Dashboard

Transaction status tracking
Contract verification
Token management interface



API Endpoints

POST /api/deploy-token - Deploy new token
GET /api/user-tokens/:address - Get user's tokens
POST /api/verify-contract - Verify on block explorer
