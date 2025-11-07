# Frontend (minimal)

This is a minimal Vite + React + TypeScript frontend designed to interact with the `Counter` contract in this repository.

Quick start:

1. cd frontend
2. npm install
3. npm run dev

Then open http://localhost:5173 and connect your wallet (MetaMask). Deploy the `Counter` contract with your Hardhat node and paste its address into the UI to read and increment the counter.

Notes:
- The UI uses the injected `window.ethereum` provider (MetaMask). If you prefer to use a JSON-RPC endpoint, add a `VITE_RPC_URL` environment variable and modify the code accordingly.
- This is intentionally small; extend it to interact with your NFT contracts (e.g., minting, rental operations) as needed.
