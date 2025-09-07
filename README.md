# Token Launchpad 🚀

A modern, no-code platform for creating and launching ERC-20 tokens with built-in tokenomics calculator and deployment dashboard.

## ✨ Features

- **No-Code Token Creation**: Create ERC-20 tokens without writing any code
- **Tokenomics Calculator**: Plan your token economics with supply distribution visualization
- **Vesting Schedules**: Configure vesting schedules for team, advisors, and community
- **Deployment Dashboard**: Track token deployments and manage multiple tokens
- **Multi-Chain Support**: Deploy on Ethereum, Polygon, BSC, and more
- **Secure Contracts**: Built with OpenZeppelin and industry best practices
- **Modern UI**: Beautiful, responsive design inspired by modern Web3 applications

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS, Framer Motion
- **Web3**: Wagmi, RainbowKit, Ethers.js
- **Smart Contracts**: Solidity, Hardhat, OpenZeppelin
- **Charts**: Recharts
- **Forms**: React Hook Form, Zod validation

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn
- MetaMask or any Web3 wallet

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd TokenLaunchpad
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env.local
   ```
   
   Edit `.env.local` and add your configuration:
   ```env
   NEXT_PUBLIC_CHAIN_ID=11155111
   NEXT_PUBLIC_RPC_URL=https://sepolia.infura.io/v3/YOUR_INFURA_PROJECT_ID
   NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_walletconnect_project_id
   ```

4. **Compile smart contracts**
   ```bash
   npm run compile
   ```

5. **Start local blockchain (optional)**
   ```bash
   npm run node
   ```

6. **Deploy contracts (in a new terminal)**
   ```bash
   npm run deploy
   ```

7. **Start the development server**
   ```bash
   npm run dev
   ```

8. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📋 Usage Guide

### Creating a Token

1. **Connect Wallet**: Click "Connect Wallet" and connect your Web3 wallet
2. **Configure Token**: Fill in the token details (name, symbol, supply, etc.)
3. **Plan Tokenomics**: Use the calculator to plan your token distribution
4. **Deploy**: Click "Deploy Token" and confirm the transaction

### Managing Tokens

1. **Dashboard**: View all your deployed tokens in the dashboard
2. **Track Transactions**: Monitor deployment and transaction status
3. **Token Management**: Access token management features

## 🏗️ Project Structure

```
TokenLaunchpad/
├── app/                    # Next.js app directory
│   ├── create/            # Token creation page
│   ├── dashboard/         # Dashboard page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── providers.tsx      # Web3 providers
├── components/            # React components
│   ├── TokenForm.tsx      # Token configuration form
│   └── TokenomicsCalculator.tsx # Tokenomics calculator
├── contracts/             # Smart contracts
│   ├── CustomToken.sol    # ERC-20 token contract
│   └── TokenFactory.sol   # Token factory contract
├── scripts/               # Deployment scripts
│   └── deploy.js          # Contract deployment script
├── hardhat.config.js      # Hardhat configuration
├── package.json           # Dependencies and scripts
└── README.md             # This file
```

## 🔧 Configuration

### Smart Contracts

The project includes two main smart contracts:

- **CustomToken.sol**: ERC-20 token implementation with minting, burning, and pausing capabilities
- **TokenFactory.sol**: Factory contract for deploying new tokens with a fee mechanism

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_CHAIN_ID` | Target blockchain network ID | Yes |
| `NEXT_PUBLIC_RPC_URL` | RPC endpoint for the blockchain | Yes |
| `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` | WalletConnect project ID | Yes |
| `NEXT_PUBLIC_TOKEN_FACTORY_ADDRESS` | Deployed TokenFactory address | Yes (after deployment) |

## 🚀 Deployment

### Local Development

1. Start local Hardhat node:
   ```bash
   npm run node
   ```

2. Deploy contracts:
   ```bash
   npm run deploy
   ```

3. Update `.env.local` with the deployed contract address

### Testnet Deployment

1. Configure your testnet in `hardhat.config.js`
2. Set up your private key in environment variables
3. Deploy to testnet:
   ```bash
   npm run deploy -- --network sepolia
   ```

### Mainnet Deployment

⚠️ **Warning**: Deploy to mainnet only after thorough testing!

1. Configure mainnet settings
2. Ensure sufficient ETH for deployment
3. Deploy:
   ```bash
   npm run deploy -- --network mainnet
   ```

## 🧪 Testing

Run the test suite:

```bash
npm test
```

## 📊 Features in Detail

### Token Configuration
- Token name and symbol
- Configurable decimals (0-18)
- Initial and maximum supply
- Optional description and social links

### Tokenomics Calculator
- Supply distribution visualization
- Interactive pie chart
- Vesting schedule configuration
- Real-time allocation validation

### Deployment Dashboard
- Token overview and statistics
- Transaction tracking
- Contract address management
- Status monitoring

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/your-repo/issues) page
2. Create a new issue with detailed information
3. Join our community discussions

## 🙏 Acknowledgments

- [OpenZeppelin](https://openzeppelin.com/) for secure smart contracts
- [Wagmi](https://wagmi.sh/) for Web3 React hooks
- [RainbowKit](https://www.rainbowkit.com/) for wallet connection
- [Next.js](https://nextjs.org/) for the React framework
- [Tailwind CSS](https://tailwindcss.com/) for styling

---

**Happy Token Launching! 🚀**
