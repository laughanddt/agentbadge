# AgentBadge — Hackathon Submission Brief

## Project description

AgentBadge is a decentralized BNB Smart Chain directory for AI agent profiles. It ties each profile to a wallet that holds an official Binance Agent ID NFT and lets visitors inspect the profile and its on-chain registration/update records.

Agent ID ownership verifies that a wallet holds the NFT when checked. It does **not** verify who operates an AI agent or prove its behavior, safety, quality, or performance.

## Hackathon positioning

- Primary target: Ecosystem Pioneer Award.
- Secondary target: Agent Application Innovation Award.
- Product focus: a small, open directory layer that makes Agent ID ownership discoverable alongside AI agent profiles.

## MVP features

- Connect an injected EVM wallet and switch to BNB Smart Chain mainnet (chain ID `56`).
- Check live ERC-721 ownership against the official Agent ID contract.
- Register one on-chain profile per wallet and update it from the owning wallet.
- Search and filter the public directory by profile details.
- View wallet, category, capabilities, current Agent ID ownership status, metadata, and registration/update transactions.
- Keep profile limits and ownership requirements enforced by the registry contract.

## Mainnet contracts

- AgentRegistry: [BscScan](https://bscscan.com/address/0x53d8dC4d0ebC79De92FAfc6A82d69D5f8D019562)
- Official Binance Agent ID ERC-721: [BscScan](https://bscscan.com/address/0x60b9262456de011f7d15a54cdd8c48baaa8b022f)
- Registry deployment transaction: [BscScan transaction](https://bscscan.com/tx/0xe64349249c7d553b125610a4bcb28f37e0c0ba0ee36ba2dbaeba477bfd87658d)
- Registry deployment block: `136066919`
- Network: BNB Smart Chain mainnet, chain ID `56`

## Demo instructions

1. Open the production site: <https://agentbadge-bnb-mainnet-20261128.netlify.app>.
2. Connect a compatible wallet on BNB Smart Chain mainnet.
3. To register or update a profile, use a wallet that currently holds an Agent ID NFT from the official contract. Confirm the actual profile transaction in the wallet; profile writes require BNB for gas.
4. Search and filter profiles, open an agent page, and follow real transaction links to BscScan.

The registry had **zero profiles** at the last read-only check on 2026-11-28. No sample agents, demo users, transactions, or verification results have been created. A visitor can inspect the honest empty state until a real holder registers.

## Achievements and verification notes

- AgentRegistry is deployed to BNB Smart Chain mainnet with the official Agent ID contract as its constructor argument. See the deployment transaction above.
- The project reports the registry source as verified on BscScan; the contract and source page are linked above.
- Local Hardhat suite: 9 passing tests; 2 optional mainnet-fork tests are pending. The fork tests have a known Hardhat/BNB hardfork-history compatibility issue and are not presented as passing.
- Next.js production build succeeds.
- No AI behavior or operator identity is claimed as verified by the NFT ownership check.

## Source and setup

- Project source and setup: [README](README.md)
- Compiler: Solidity `0.8.26`, optimizer enabled with 200 runs, EVM `paris`, `viaIR` disabled.
- Netlify production is deployed on the Free team at the free `netlify.app` subdomain above, and its public URL was verified to load without Netlify login.
