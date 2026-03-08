import hre from "hardhat";

async function main() {
    console.log("Deploying contracts...");

    // Deploy Mock Verifier
    const Verifier = await hre.ethers.getContractFactory("Verifier");
    const verifier = await Verifier.deploy();
    await verifier.waitForDeployment();
    console.log("Verifier deployed to:", verifier.target);

    // Deploy Voting Contract
    const proposals = ["Fund Public Infrastructure", "Increase R&D Budget", "Lower Taxes"];
    const VeritasVoting = await hre.ethers.getContractFactory("VeritasVoting");
    const veritasVoting = await VeritasVoting.deploy(verifier.target, proposals);
    await veritasVoting.waitForDeployment();
    console.log("VeritasVoting deployed to:", veritasVoting.target);
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
