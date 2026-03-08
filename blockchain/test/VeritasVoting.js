import { expect } from "chai";
import hre from "hardhat";

const { ethers } = hre;

describe("VeritasVoting", function () {
    let verifier, veritasVoting;
    let owner, voter1, voter2;

    beforeEach(async function () {
        [owner, voter1, voter2] = await ethers.getSigners();

        // Deploy Mock Verifier
        const Verifier = await ethers.getContractFactory("Verifier");
        verifier = await Verifier.deploy();

        // Deploy Voting Contract
        const VeritasVoting = await ethers.getContractFactory("VeritasVoting");
        const proposals = ["Proposal 1", "Proposal 2", "Proposal 3"];
        veritasVoting = await VeritasVoting.deploy(verifier.target, proposals);
    });

    it("Should initialize with correct proposals", async function () {
        const count = await veritasVoting.getProposalsCount();
        expect(count).to.equal(3);

        const prop0 = await veritasVoting.getProposal(0);
        expect(prop0[0]).to.equal("Proposal 1");
        expect(prop0[1]).to.equal(0);
    });

    it("Should allow a valid vote to be cast anonymously", async function () {
        const proposalId = 1;
        // Generate a mock nullifier hash
        const nullifierHash = ethers.keccak256(ethers.toUtf8Bytes("voter1_secret_proof"));

        // Mock ZKP proof parameters
        const a = [1, 2];
        const b = [[1, 2], [3, 4]];
        const c = [1, 2];

        await expect(
            veritasVoting.connect(voter1).castVote(proposalId, nullifierHash, a, b, c)
        ).to.emit(veritasVoting, "VoteCast").withArgs(proposalId, nullifierHash);

        const prop1 = await veritasVoting.getProposal(proposalId);
        expect(prop1[1]).to.equal(1);
    });

    it("Should reject a vote with an invalid ZKP", async function () {
        const proposalId = 1;
        const nullifierHash = ethers.keccak256(ethers.toUtf8Bytes("voter2_secret_proof"));

        // Invalid mock ZKP proof parameters (according to our mock logic in Verifier.sol: a[0] == 0 && a[1] == 0)
        const a = [0, 0];
        const b = [[1, 2], [3, 4]];
        const c = [1, 2];

        await expect(
            veritasVoting.connect(voter2).castVote(proposalId, nullifierHash, a, b, c)
        ).to.be.revertedWith("Invalid Zero-Knowledge Proof");

        const prop1 = await veritasVoting.getProposal(proposalId);
        expect(prop1[1]).to.equal(0);
    });

    it("Should prevent double voting from the same nullifier", async function () {
        const proposalId = 2;
        const nullifierHash = ethers.keccak256(ethers.toUtf8Bytes("voter1_secret_proof_double"));

        const a = [1, 2];
        const b = [[1, 2], [3, 4]];
        const c = [1, 2];

        await veritasVoting.connect(voter1).castVote(proposalId, nullifierHash, a, b, c);

        // Attempt to vote again with the same nullifier
        await expect(
            veritasVoting.connect(voter1).castVote(0, nullifierHash, a, b, c)
        ).to.be.revertedWith("Vote already cast with this nullifier");
    });
});
