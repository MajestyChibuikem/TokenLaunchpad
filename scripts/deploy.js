const { ethers } = require("hardhat");

async function main() {
  console.log("🚀 Starting deployment...");

  // Get the deployer account
  const [deployer] = await ethers.getSigners();
  console.log("📝 Deploying contracts with account:", deployer.address);
  console.log("💰 Account balance:", (await deployer.getBalance()).toString());

  // Deploy TokenFactory
  console.log("\n📦 Deploying TokenFactory...");
  const TokenFactory = await ethers.getContractFactory("TokenFactory");
  const tokenFactory = await TokenFactory.deploy();
  await tokenFactory.deployed();

  console.log("✅ TokenFactory deployed to:", tokenFactory.address);

  // Log deployment information
  console.log("\n📊 Deployment Summary:");
  console.log("================================");
  console.log("TokenFactory Address:", tokenFactory.address);
  console.log("Deployer Address:", deployer.address);
  console.log("Network:", network.name);
  console.log("================================");

  // Verify deployment
  console.log("\n🔍 Verifying deployment...");
  const deploymentFee = await tokenFactory.deploymentFee();
  console.log("Deployment Fee:", ethers.utils.formatEther(deploymentFee), "ETH");

  // Save deployment info
  const deploymentInfo = {
    network: network.name,
    deployer: deployer.address,
    tokenFactory: tokenFactory.address,
    deploymentFee: ethers.utils.formatEther(deploymentFee),
    timestamp: new Date().toISOString(),
  };

  const fs = require("fs");
  const path = require("path");
  
  // Create deployments directory if it doesn't exist
  const deploymentsDir = path.join(__dirname, "../deployments");
  if (!fs.existsSync(deploymentsDir)) {
    fs.mkdirSync(deploymentsDir);
  }

  // Save deployment info to file
  const deploymentFile = path.join(deploymentsDir, `${network.name}.json`);
  fs.writeFileSync(deploymentFile, JSON.stringify(deploymentInfo, null, 2));
  console.log("💾 Deployment info saved to:", deploymentFile);

  console.log("\n🎉 Deployment completed successfully!");
  console.log("\n📋 Next steps:");
  console.log("1. Update your frontend with the TokenFactory address:", tokenFactory.address);
  console.log("2. Verify the contract on Etherscan (if on mainnet/testnet)");
  console.log("3. Test token creation through your frontend");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Deployment failed:", error);
    process.exit(1);
  });
