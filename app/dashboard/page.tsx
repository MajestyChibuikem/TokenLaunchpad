'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Rocket, 
  BarChart3, 
  Search, 
  Filter,
  ExternalLink,
  Copy,
  Eye,
  Settings,
  TrendingUp,
  Users,
  DollarSign,
  Clock,
  CheckCircle,
  AlertCircle,
  ArrowLeft
} from 'lucide-react'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { useAccount } from 'wagmi'
import Link from 'next/link'

interface Token {
  id: string
  name: string
  symbol: string
  address: string
  initialSupply: number
  maxSupply: number
  decimals: number
  deployedAt: Date
  status: 'deployed' | 'pending' | 'failed'
  transactions: Transaction[]
}

interface Transaction {
  id: string
  type: 'deploy' | 'mint' | 'transfer' | 'burn'
  hash: string
  status: 'pending' | 'confirmed' | 'failed'
  timestamp: Date
  amount?: number
  from?: string
  to?: string
}

export default function DashboardPage() {
  const { isConnected, address } = useAccount()
  const [tokens, setTokens] = useState<Token[]>([])
  const [filteredTokens, setFilteredTokens] = useState<Token[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | 'deployed' | 'pending' | 'failed'>('all')
  const [isLoading, setIsLoading] = useState(true)

  // Mock data for demonstration
  useEffect(() => {
    const mockTokens: Token[] = [
      {
        id: '1',
        name: 'My Awesome Token',
        symbol: 'MAT',
        address: '0x1234567890123456789012345678901234567890',
        initialSupply: 1000000,
        maxSupply: 10000000,
        decimals: 18,
        deployedAt: new Date('2024-01-15'),
        status: 'deployed',
        transactions: [
          {
            id: '1',
            type: 'deploy',
            hash: '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890',
            status: 'confirmed',
            timestamp: new Date('2024-01-15T10:30:00'),
          }
        ]
      },
      {
        id: '2',
        name: 'Test Token',
        symbol: 'TEST',
        address: '0x0987654321098765432109876543210987654321',
        initialSupply: 500000,
        maxSupply: 5000000,
        decimals: 18,
        deployedAt: new Date('2024-01-10'),
        status: 'deployed',
        transactions: [
          {
            id: '2',
            type: 'deploy',
            hash: '0xfedcba0987654321fedcba0987654321fedcba0987654321fedcba0987654321',
            status: 'confirmed',
            timestamp: new Date('2024-01-10T14:20:00'),
          }
        ]
      }
    ]

    setTokens(mockTokens)
    setFilteredTokens(mockTokens)
    setIsLoading(false)
  }, [])

  useEffect(() => {
    let filtered = tokens

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(token => 
        token.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        token.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
        token.address.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Apply status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(token => token.status === statusFilter)
    }

    setFilteredTokens(filtered)
  }, [tokens, searchTerm, statusFilter])

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    // You could add a toast notification here
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'deployed':
        return <CheckCircle className="w-5 h-5 text-success-500" />
      case 'pending':
        return <Clock className="w-5 h-5 text-warning-500 animate-pulse" />
      case 'failed':
        return <AlertCircle className="w-5 h-5 text-error-500" />
      default:
        return <Clock className="w-5 h-5 text-gray-500" />
    }
  }

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'deploy':
        return <Rocket className="w-4 h-4" />
      case 'mint':
        return <TrendingUp className="w-4 h-4" />
      case 'transfer':
        return <Users className="w-4 h-4" />
      case 'burn':
        return <DollarSign className="w-4 h-4" />
      default:
        return <Settings className="w-4 h-4" />
    }
  }

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900">
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Connect Your Wallet</h1>
            <p className="text-gray-400 mb-6">Please connect your wallet to view your dashboard</p>
            <ConnectButton />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-dark-900/80 backdrop-blur-lg border-b border-dark-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href="/" className="flex items-center space-x-2">
                <ArrowLeft className="w-5 h-5 text-gray-400" />
                <span className="text-gray-400">Back to Home</span>
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Rocket className="w-8 h-8 text-primary-500" />
                <span className="text-xl font-bold gradient-text">TokenLaunchpad</span>
              </div>
              <ConnectButton />
            </div>
          </div>
        </div>
      </nav>

      <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
            <p className="text-gray-400">
              Manage your deployed tokens and track transactions
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="card"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Total Tokens</p>
                  <p className="text-2xl font-bold">{tokens.length}</p>
                </div>
                <Rocket className="w-8 h-8 text-primary-500" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="card"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Deployed</p>
                  <p className="text-2xl font-bold text-success-500">
                    {tokens.filter(t => t.status === 'deployed').length}
                  </p>
                </div>
                <CheckCircle className="w-8 h-8 text-success-500" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="card"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Pending</p>
                  <p className="text-2xl font-bold text-warning-500">
                    {tokens.filter(t => t.status === 'pending').length}
                  </p>
                </div>
                <Clock className="w-8 h-8 text-warning-500" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="card"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Total Transactions</p>
                  <p className="text-2xl font-bold">
                    {tokens.reduce((sum, token) => sum + token.transactions.length, 0)}
                  </p>
                </div>
                <BarChart3 className="w-8 h-8 text-secondary-500" />
              </div>
            </motion.div>
          </div>

          {/* Filters */}
          <div className="card mb-8">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search tokens by name, symbol, or address..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="input-field pl-10"
                  />
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Filter className="w-5 h-5 text-gray-400" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as any)}
                  className="input-field"
                >
                  <option value="all">All Status</option>
                  <option value="deployed">Deployed</option>
                  <option value="pending">Pending</option>
                  <option value="failed">Failed</option>
                </select>
              </div>
            </div>
          </div>

          {/* Tokens List */}
          <div className="space-y-6">
            {isLoading ? (
              <div className="text-center py-12">
                <div className="spinner mx-auto mb-4" />
                <p className="text-gray-400">Loading your tokens...</p>
              </div>
            ) : filteredTokens.length === 0 ? (
              <div className="card text-center py-12">
                <Rocket className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">No tokens found</h3>
                <p className="text-gray-400 mb-6">
                  {searchTerm || statusFilter !== 'all' 
                    ? 'Try adjusting your search or filters'
                    : 'You haven\'t deployed any tokens yet'
                  }
                </p>
                {!searchTerm && statusFilter === 'all' && (
                  <Link href="/create" className="btn-primary">
                    Create Your First Token
                  </Link>
                )}
              </div>
            ) : (
              filteredTokens.map((token, index) => (
                <motion.div
                  key={token.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="card"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    {/* Token Info */}
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
                          <span className="text-white font-bold text-sm">
                            {token.symbol.substring(0, 2)}
                          </span>
                        </div>
                        <div>
                          <h3 className="text-xl font-bold">{token.name}</h3>
                          <p className="text-gray-400">{token.symbol}</p>
                        </div>
                        {getStatusIcon(token.status)}
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-gray-400">Initial Supply</p>
                          <p className="font-semibold">{token.initialSupply.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-gray-400">Max Supply</p>
                          <p className="font-semibold">{token.maxSupply.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-gray-400">Decimals</p>
                          <p className="font-semibold">{token.decimals}</p>
                        </div>
                        <div>
                          <p className="text-gray-400">Deployed</p>
                          <p className="font-semibold">{token.deployedAt.toLocaleDateString()}</p>
                        </div>
                      </div>

                      {/* Contract Address */}
                      <div className="mt-4 p-3 bg-dark-700 rounded-lg">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <p className="text-gray-400 text-sm mb-1">Contract Address</p>
                            <p className="font-mono text-sm break-all">
                              {token.address}
                            </p>
                          </div>
                          <div className="flex items-center space-x-2 ml-4">
                            <button
                              onClick={() => copyToClipboard(token.address)}
                              className="p-2 text-gray-400 hover:text-white transition-colors"
                              title="Copy address"
                            >
                              <Copy className="w-4 h-4" />
                            </button>
                            <a
                              href={`https://etherscan.io/address/${token.address}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2 text-gray-400 hover:text-white transition-colors"
                              title="View on Etherscan"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col space-y-2">
                      <button className="btn-outline flex items-center justify-center space-x-2">
                        <Eye className="w-4 h-4" />
                        <span>View Details</span>
                      </button>
                      <button className="btn-primary flex items-center justify-center space-x-2">
                        <Settings className="w-4 h-4" />
                        <span>Manage Token</span>
                      </button>
                    </div>
                  </div>

                  {/* Recent Transactions */}
                  {token.transactions.length > 0 && (
                    <div className="mt-6 pt-6 border-t border-dark-700">
                      <h4 className="text-lg font-semibold mb-4">Recent Transactions</h4>
                      <div className="space-y-3">
                        {token.transactions.slice(0, 3).map((tx) => (
                          <div key={tx.id} className="flex items-center justify-between p-3 bg-dark-700 rounded-lg">
                            <div className="flex items-center space-x-3">
                              {getTransactionIcon(tx.type)}
                              <div>
                                <p className="font-medium capitalize">{tx.type}</p>
                                <p className="text-sm text-gray-400">
                                  {tx.timestamp.toLocaleString()}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              {getStatusIcon(tx.status)}
                              <a
                                href={`https://etherscan.io/tx/${tx.hash}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-primary-500 hover:text-primary-400"
                              >
                                <ExternalLink className="w-4 h-4" />
                              </a>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
