# 🎨 NFT Rental Marketplace (ERC-4907)

A decentralized application (DApp) that allows users to **rent out NFTs without transferring ownership**, implemented using the **ERC-4907 standard**.  
This project demonstrates how blockchain technology can extend the utility of NFTs by enabling time-limited access rights for digital assets such as in-game items, art, and domain names.

---

## 📌 Problem Statement
NFTs (Non-Fungible Tokens) are unique digital assets, but their utility is often limited to ownership and trading.  
Current NFT marketplaces lack mechanisms for **temporary access** or **rental models**, forcing users to either fully buy or sell assets.  
This restricts the economic potential of NFTs and discourages broader adoption in gaming, digital media, and metaverse applications.

---

## 🎯 Objectives
1. Implement an NFT contract using **ERC-4907**, which extends ERC-721 to support rentable NFTs.  
2. Build a **trustless rental marketplace** where users can:
   - Mint NFTs.
   - List NFTs for rent with fixed duration and price.
   - Rent NFTs without ownership transfer.  
3. Ensure **automatic expiry of rental rights** once the duration ends.  
4. Provide a **web-based frontend** for interaction with the smart contracts.  

---

## 🏗️ System Architecture
- **Smart Contracts (Solidity)**  
  - `NFTCollection.sol` → Implements ERC-4907 standard.  
  - `RentalMarketplace.sol` → Manages NFT listings, rental agreements, and payments.  

- **Frontend (React + Vite + Ethers.js)**  
  - User-friendly DApp interface.  
  - Wallet connection via MetaMask.  
  - Pages: Home, My NFTs, Marketplace.  

- **Storage (IPFS)**  
  - Stores NFT metadata (name, image, description).  

- **Blockchain Network**  
  - Ethereum Testnet (Sepolia).  

---

## ⚙️ Tech Stack
- **Blockchain & Smart Contracts:** Solidity, Hardhat, Ethers.js  
- **Frontend:** React, Vite, TailwindCSS (for UI)  
- **Wallet:** MetaMask  
- **Storage:** IPFS / Pinata  
- **Test Network:** Sepolia  

---

## 🚀 Features
- ✅ Mint NFTs with metadata stored on IPFS.  
- ✅ List NFTs for rent with price & duration.  
- ✅ Rent NFTs using ERC-4907 user role.  
- ✅ Automatic expiration of user rights after rental period.  
- ✅ Simple UI for minting, renting, and browsing NFTs.  

---

## 🔬 Implementation Phases
1. **Smart Contracts**  
   - Write ERC-4907 contract for rentable NFTs.  
   - Build marketplace contract for listing/rental logic.  

2. **Testing**  
   - Unit testing using Hardhat + Chai.  
   - Test scenarios: minting, listing, renting, expiry, payments.  

3. **Deployment**  
   - Deploy contracts on Sepolia testnet.  
   - Verify contracts on Etherscan.  

4. **Frontend**  
   - Build React-based DApp.  
   - Integrate wallet connection and contract interaction.  

---

## 📊 Future Scope
- Dynamic rental pricing (based on demand).  
- Reputation system for renters & owners.  
- Support for cross-chain NFT rentals (Ethereum ↔ Polygon).  
- DAO-based governance for dispute resolution.  

---

## 🧑‍💻 How to Run
1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/nft-rental-marketplace.git
   cd nft-rental-marketplace

## License

---

MIT License

Copyright (c) 2025 Vaibhav Shewale
---