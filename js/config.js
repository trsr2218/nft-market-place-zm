/* ============================================================
   DAGGER'S WORLD — Configuration
   ============================================================
   HOW TO SET UP (one-time, 10 minutes):

   1. PINATA (free image storage on IPFS)
      → Sign up at https://pinata.cloud
      → Go to API Keys → New Key → Admin → Copy the JWT token
      → Paste it below as PINATA_JWT

   2. SMART CONTRACT (free to deploy, ~$0.50 gas one-time)
      → Go to https://thirdweb.com/dashboard
      → Deploy → NFT Collection → Polygon Mainnet
      → Copy the contract address → paste below as CONTRACT_ADDRESS

   3. MATIC for gas
      → Each mint costs ~$0.01–$0.05 in MATIC
      → Buy from Binance, Coinbase, or Kraken and send to your MetaMask

   4. LIVE DRAWING (optional, free — Firebase Spark plan)
      → Create a project at https://console.firebase.google.com
      → Build → Realtime Database → Create Database (test mode)
      → Project Settings → Your apps → Web app → copy the config
      → Paste apiKey / databaseURL / projectId below as FIREBASE_CONFIG
      → Without this, the Draw Live canvas still works as a local sketchpad
   ============================================================ */

const CONFIG = {

  /* --- Pinata IPFS (free tier covers 500 files / 1GB) --- */
  PINATA_JWT: 'YOUR_PINATA_JWT_TOKEN_HERE',

  /* --- Your Thirdweb NFT contract on Polygon --- */
  CONTRACT_ADDRESS: 'YOUR_CONTRACT_ADDRESS_HERE',

  /* --- Network: 137 = Polygon Mainnet | 80001 = Mumbai Testnet --- */
  CHAIN_ID: 137,
  CHAIN_NAME: 'Polygon Mainnet',
  CHAIN_RPC: 'https://polygon-rpc.com',
  CHAIN_SYMBOL: 'MATIC',
  CHAIN_EXPLORER: 'https://polygonscan.com',

  /* --- Collection info --- */
  COLLECTION_NAME: "DAGGER'S WORLD",
  COLLECTION_SYMBOL: 'DW',
  ARTIST_NAME: 'Jarell Thompson',
  OPENSEA_COLLECTION_SLUG: 'daggers-world',

  /* --- OpenSea base URL for Polygon --- */
  OPENSEA_BASE: 'https://opensea.io/assets/matic',

  /* --- Firebase Realtime Database (free tier) — powers the live shared
         drawing canvas. Leave as-is to keep Draw Live in local-only mode. --- */
  FIREBASE_CONFIG: {
    apiKey:      'YOUR_FIREBASE_API_KEY',
    databaseURL: 'YOUR_FIREBASE_DATABASE_URL',
    projectId:   'YOUR_FIREBASE_PROJECT_ID',
  },

};

/* Minimal ABI — works with OpenZeppelin ERC-721 and Thirdweb NFT Collection */
const NFT_ABI = [
  'function safeMint(address to, string memory uri) public returns (uint256)',
  'function mintTo(address _to, string calldata _uri) external returns (uint256)',
  'function totalSupply() public view returns (uint256)',
  'event Transfer(address indexed from, address indexed to, uint256 indexed tokenId)',
];
