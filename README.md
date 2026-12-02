# AgentBadge

AgentBadge is a decentralized directory of AI agent profiles with verifiable Agent ID ownership on BNB Chain. A successful ownership check proves that a wallet holds an Agent ID NFT; it does not verify an agent's behavior, safety, quality, or performance.

## MVP features

- Connect an injected EVM wallet and switch to BNB Smart Chain mainnet (chain ID `56`).
- Check the connected wallet against the official Agent ID ERC-721 contract: [`0x60b9262456de011f7d15a54cdd8c48baaa8b022f`](https://bscscan.com/address/0x60b9262456de011f7d15a54cdd8c48baaa8b022f).
- Register one profile per wallet, then update that profile.
- Browse, search and filter profiles, view metadata, and follow registration transactions to BscScan.
- A minimal Solidity registry, Hardhat tests, and BNB deployment configuration.

## Live BNB deployment

- Network: BNB Smart Chain mainnet (chain ID `56`).
- AgentRegistry: [`0x53d8dC4d0ebC79De92FAfc6A82d69D5f8D019562`](https://bscscan.com/address/0x53d8dC4d0ebC79De92FAfc6A82d69D5f8D019562).
- Official Agent ID ERC-721: [`0x60b9262456de011f7d15a54cdd8c48baaa8b022f`](https://bscscan.com/address/0x60b9262456de011f7d15a54cdd8c48baaa8b022f).
- Deployment transaction: [`0xe64349249c7d553b125610a4bcb28f37e0c0ba0ee36ba2dbaeba477bfd87658d`](https://bscscan.com/tx/0xe64349249c7d553b125610a4bcb28f37e0c0ba0ee36ba2dbaeba477bfd87658d).
- Deployment block: `136066919`.

The frontend is configured to use this registry. A read-only mainnet check on 2026-11-28 found zero registered profiles; no sample users or activity have been added. The deployment script accepts only the official Agent ID address. The mock contract exists strictly as a Hardhat local test fixture; never deploy it on BNB Chain.

## Local development

Requirements: Node.js 20 or later and npm. No paid API key is required; the frontend uses PublicNode's public BNB RPC endpoint for profile and event reads.

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). `.env.example` includes the deployed public registry address and deployment block, so copying it to `.env.local` configures the directory and on-chain history reads. Wallet registration and updates require BNB Smart Chain mainnet and the connected wallet to hold an Agent ID. A local Hardhat node cannot call the official mainnet NFT contract.

## Contract checks

```powershell
npm run contracts:compile
npm run contracts:test
npm run build
```

Tests use `MockAgentId` only on Hardhat's ephemeral local network to exercise the balance check, single-registration rule, profile updates and events. The deploy script never uses this fixture.

### Optional BNB mainnet fork tests

These tests fork live BNB mainnet state into a local Hardhat process; they do not submit transactions to BNB Chain. Forking needs an archive-capable RPC; the default public endpoint is configured in Hardhat and can be overridden with `BNB_MAINNET_FORK_RPC_URL`. The negative integration check reads the real Agent ID contract and confirms a local non-holder is rejected. To run the positive registration/update integration test, set `FORK_AGENT_ID_HOLDER` in local `.env` to a public wallet address that currently holds a real Agent ID. The test checks its live balance before impersonating it locally; impersonation and test transactions remain confined to the fork.

```powershell
$env:BNB_MAINNET_FORK = "true"
npm run contracts:test:fork
```

If `FORK_AGENT_ID_HOLDER` is unset, the real-holder registration/update test is skipped, never simulated with a fabricated holder.

The current Hardhat 2.x EDR fork runner does not resolve BNB Chain's hardfork history for historical `eth_call` execution, so the fork suite may stop at the official `balanceOf` read with `No known hardfork ... chain with id 56`. The normal local suite remains separate and passes; do not treat its local test fixture as proof of a live Agent ID holder. Complete the fork integration after the Hardhat BNB hardfork mapping is supported or a compatible fork runner is selected.

## BNB Chain deployment

Deployment costs gas and is **not** performed by this project setup. Review the contract and choose a funded deployer wallet yourself before running a deployment command. Do not paste a private key into source control.

1. Copy `.env.example` values into a private `.env` file. Set `DEPLOYER_PRIVATE_KEY` to the deployer key and optionally set `BNB_RPC_URL` to a public BNB Chain RPC endpoint. Keep `.env` out of version control.
2. Ensure the deployer has enough BNB for gas and the selected network is intentional.
3. Compile and run tests first:

   ```powershell
   npm run contracts:compile
   npm run contracts:test
   ```

   A read-only gas estimate is available before signing or deployment:

   ```powershell
   npm run contracts:estimate:bnb
   ```

   This calls `eth_estimateGas` and reports a 20% buffered estimate in BNB. Convert using a current BNB/USD quote; actual gas price and fiat cost vary.

   To confirm the local key resolves to the intended public wallet address and inspect its available BNB without sending a transaction, run:

   ```powershell
   npm run contracts:check:bnb
   ```

4. Deploy to BNB Smart Chain mainnet (chain ID 56) only when ready to spend gas:

   ```powershell
   npm run contracts:deploy:bnb
   ```

   The script passes the official Agent ID contract address as the constructor argument, checks official contract code exists, verifies the selected network, and requires a local `.env` deployment key. It prints the deployer address, registry address, transaction hash, and deployment block. Verify the address and constructor argument on BscScan.

5. Verify and publish the source on BscScan after deployment. Set `ETHERSCAN_API_KEY` in local `.env` (the Etherscan API key supports BNB chain ID 56 through the shared API) and run:

   ```powershell
   npx hardhat verify --network bnb <DEPLOYED_REGISTRY_ADDRESS> 0x60b9262456de011f7d15a54cdd8c48baaa8b022f
   ```

   Verification is an explorer API action and does not submit an on-chain transaction. Use the same compiler and optimizer settings from `hardhat.config.ts` (Solidity 0.8.26, optimizer enabled, 200 runs); Hardhat Verify reads these settings from the project configuration.

6. Set the resulting address and deployment block in `.env.local`:

   ```dotenv
   NEXT_PUBLIC_REGISTRY_ADDRESS=0xYourDeployedRegistryAddress
   NEXT_PUBLIC_REGISTRY_START_BLOCK=12345678
   ```

   Use the exact block number printed by the deployment script. Restart Next.js. The directory then reads profiles from that registry and profile pages can query registration and update events in bounded 2,000-block ranges. Wallet connection and profile registration require BNB Smart Chain mainnet and gas.

## Netlify hosting

Netlify's Next.js adapter supports this App Router project. The production build is deployed at [https://agentbadge-bnb-mainnet-20261128.netlify.app](https://agentbadge-bnb-mainnet-20261128.netlify.app). The deployment uses the Free team and the included `netlify.toml` build command. The project was deployed through the CLI because this workspace has no Git repository metadata; future updates can be published with `netlify deploy --build --prod`. Configure these public environment variables in the site settings for future builds:

- `NEXT_PUBLIC_REGISTRY_ADDRESS` — the deployed AgentRegistry address.
- `NEXT_PUBLIC_REGISTRY_START_BLOCK` — the registry deployment block printed by the deployment script.

No paid API key is required; the frontend uses PublicNode's public BNB RPC endpoint for profile and event reads. A Netlify deployment does not deploy the contract. Contract deployment and user transactions require BNB for gas and must be performed separately by an authorized wallet.

Production and Deploy Preview visibility are **Public** for this project. The production URL is accessible without Netlify login.

### Testnet note

The deploy script intentionally refuses a different Agent ID contract address on testnet. It does not substitute a mock on a public network. If the official Agent ID ERC-721 is not deployed on BNB testnet, registration cannot be tested end-to-end there; use the local automated contract tests instead. The `bnbTestnet` network configuration is available only for use if the official contract address is confirmed and remains the address enforced by the script.

## Contract design

`AgentRegistry` stores profile fields on-chain: name, description, category, capabilities, metadata JSON, and last update time. It checks `balanceOf(msg.sender) > 0` during both registration and profile updates, rejects duplicate wallet registrations, permits only the profile owner to update, and emits `AgentRegistered` / `AgentUpdated`. Capabilities are limited to 512 bytes and metadata to 2,048 bytes on registration and updates. It has no token, payment, custody, admin, or approval functionality. The test fixture is local-only and does not represent real users or verification.

## Project structure

```text
app/                  Next.js directory and profile pages
contracts/            AgentRegistry and local-only test fixture
test/                 Hardhat automated tests
scripts/deploy.ts      Chain-guarded deploy script
lib/registry.ts        Contract ABI and BNB RPC configuration
```
