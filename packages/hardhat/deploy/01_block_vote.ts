import { artifacts, deployScript } from "../rocketh/deploy.js";

export default deployScript(
  async env => {
    await env.deploy("BlockVote", {
      account: env.namedAccounts.deployer,
      artifact: artifacts.BlockVote,
      args: [],
    });
  },
  { tags: ["BlockVote"] },
);
