// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "./CustomToken.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";

contract TokenFactory is Ownable, ReentrancyGuard {
    address[] public deployedTokens;
    mapping(address => address[]) public userTokens;
    mapping(address => bool) public isDeployedToken;
    
    uint256 public deploymentFee = 0.01 ether;
    uint256 public totalFeesCollected;
    
    event TokenCreated(
        address indexed tokenAddress, 
        address indexed creator, 
        string name, 
        string symbol,
        uint256 initialSupply,
        uint256 maxSupply
    );
    event DeploymentFeeUpdated(uint256 newFee);
    event FeesWithdrawn(address indexed owner, uint256 amount);
    
    constructor() {
        _transferOwnership(msg.sender);
    }
    
    function createToken(
        string memory name,
        string memory symbol,
        uint8 decimals,
        uint256 initialSupply,
        uint256 maxSupply
    ) public payable nonReentrant {
        require(msg.value >= deploymentFee, "Insufficient deployment fee");
        require(bytes(name).length > 0, "Token name cannot be empty");
        require(bytes(symbol).length > 0, "Token symbol cannot be empty");
        require(decimals <= 18, "Decimals cannot exceed 18");
        require(initialSupply > 0, "Initial supply must be greater than 0");
        require(maxSupply >= initialSupply, "Max supply must be greater than or equal to initial supply");
        
        totalFeesCollected += msg.value;
        
        CustomToken newToken = new CustomToken(
            name,
            symbol,
            decimals,
            initialSupply,
            maxSupply,
            msg.sender
        );
        
        address tokenAddress = address(newToken);
        deployedTokens.push(tokenAddress);
        userTokens[msg.sender].push(tokenAddress);
        isDeployedToken[tokenAddress] = true;
        
        emit TokenCreated(
            tokenAddress, 
            msg.sender, 
            name, 
            symbol, 
            initialSupply, 
            maxSupply
        );
    }
    
    function getDeployedTokens() public view returns (address[] memory) {
        return deployedTokens;
    }
    
    function getUserTokens(address user) public view returns (address[] memory) {
        return userTokens[user];
    }
    
    function getDeployedTokensCount() public view returns (uint256) {
        return deployedTokens.length;
    }
    
    function getUserTokensCount(address user) public view returns (uint256) {
        return userTokens[user].length;
    }
    
    function updateDeploymentFee(uint256 newFee) public onlyOwner {
        deploymentFee = newFee;
        emit DeploymentFeeUpdated(newFee);
    }
    
    function withdrawFees() public onlyOwner {
        uint256 amount = address(this).balance;
        require(amount > 0, "No fees to withdraw");
        
        (bool success, ) = payable(owner()).call{value: amount}("");
        require(success, "Failed to withdraw fees");
        
        emit FeesWithdrawn(owner(), amount);
    }
    
    function getFactoryStats() public view returns (
        uint256 totalTokens,
        uint256 totalFees,
        uint256 currentFee
    ) {
        return (
            deployedTokens.length,
            totalFeesCollected,
            deploymentFee
        );
    }
    
    function getTokenDetails(address tokenAddress) public view returns (
        string memory name,
        string memory symbol,
        uint8 decimals,
        uint256 totalSupply,
        uint256 maxSupply,
        address owner
    ) {
        require(isDeployedToken[tokenAddress], "Token not deployed by this factory");
        
        CustomToken token = CustomToken(tokenAddress);
        (
            name,
            symbol,
            decimals,
            totalSupply,
            maxSupply,
            , // mintingEnabled
            , // burningEnabled
            // paused
        ) = token.getTokenInfo();
        
        owner = token.owner();
    }
    
    receive() external payable {
        revert("Direct payments not accepted");
    }
}
