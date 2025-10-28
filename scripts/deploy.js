import hre from "hardhat";

async function main() {
  console.log("Starting deployment...");

  // Use hre.ethers here
  const NFTCollection = await hre.ethers.getContractFactory("NFTCollection");

  const nft = await NFTCollection.deploy();

  await nft.waitForDeployment();

  console.log("✅ NFTCollection deployed to:", await nft.getAddress());
}

main().catch((error) => {
  console.error("❌ Deployment failed:", error);
  process.exitCode = 1;
});

