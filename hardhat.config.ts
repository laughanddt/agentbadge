import '@nomicfoundation/hardhat-toolbox';
import type { HardhatUserConfig } from 'hardhat/config';
import { subtask } from 'hardhat/config.js';
import { TASK_COMPILE_SOLIDITY_GET_SOLC_BUILD } from 'hardhat/builtin-tasks/task-names.js';
import { createRequire } from 'node:module';
const localRequire = createRequire(import.meta.url);
const { loadEnvConfig } = localRequire('@next/env');
loadEnvConfig(process.cwd());
const forkMainnet = process.env.BNB_MAINNET_FORK === 'true';
const mainnetForkUrl = process.env.BNB_MAINNET_FORK_RPC_URL || 'https://bsc-rpc.blockreq.com/v1/rpc/public';

// Use Hardhat's bundled solc-js so compile/test work offline after npm install.
subtask(TASK_COMPILE_SOLIDITY_GET_SOLC_BUILD).setAction(async ({ solcVersion }, _hre, runSuper) => {
  if (solcVersion === '0.8.26') {
    const solc = localRequire('solc');
    return { compilerPath: localRequire.resolve('solc/soljson.js'), isSolcJs: true, version: solcVersion, longVersion: solc.version() };
  }
  return runSuper();
});

const config: HardhatUserConfig = {
  solidity: { version: '0.8.26', settings: { optimizer: { enabled: true, runs: 200 } } },
  networks: {
    hardhat: {
      chainId: forkMainnet ? 56 : 31337,
      ...(forkMainnet ? { forking: { url: mainnetForkUrl } } : {})
    },
    bnb: { url: process.env.BNB_RPC_URL || 'https://bsc-dataseed.bnbchain.org', chainId: 56, accounts: process.env.DEPLOYER_PRIVATE_KEY ? [process.env.DEPLOYER_PRIVATE_KEY] : [] },
    bnbTestnet: { url: process.env.BNB_TESTNET_RPC_URL || 'https://bsc-testnet-dataseed.bnbchain.org', chainId: 97, accounts: process.env.DEPLOYER_PRIVATE_KEY ? [process.env.DEPLOYER_PRIVATE_KEY] : [] }
  },
  etherscan: { apiKey: process.env.ETHERSCAN_API_KEY || '' }
};
export default config;
