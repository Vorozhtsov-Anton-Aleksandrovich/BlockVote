import { expect } from "chai";
import { network } from "hardhat";

const { ethers, networkHelpers } = await network.create();

describe("BlockVote", () => {
  async function deployFixture() {
    const [first, second] = await ethers.getSigners();
    const vote = await ethers.deployContract("BlockVote");
    await vote.waitForDeployment();
    return { first, second, vote };
  }

  it("counts votes and records voter", async () => {
    const { first, second, vote } = await networkHelpers.loadFixture(deployFixture);
    await vote.vote(true);
    await vote.connect(second).vote(false);
    expect(await vote.getResults()).to.deep.equal([1n, 1n]);
    expect(await vote.hasVoted(first.address)).to.equal(true);
  });

  it("emits VoteCast", async () => {
    const { first, vote } = await networkHelpers.loadFixture(deployFixture);
    await expect(vote.vote(true)).to.emit(vote, "VoteCast").withArgs(first.address, true);
  });

  it("rejects repeated voting", async () => {
    const { vote } = await networkHelpers.loadFixture(deployFixture);
    await vote.vote(true);
    await expect(vote.vote(false)).to.be.revertedWith("Already voted");
    expect(await vote.getResults()).to.deep.equal([1n, 0n]);
  });
});
