'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { 
  Rocket, 
  Calculator, 
  Settings, 
  PieChart, 
  TrendingUp,
  ArrowLeft,
  CheckCircle,
  AlertCircle,
  Info
} from 'lucide-react'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { useAccount } from 'wagmi'
import Link from 'next/link'
import { TokenomicsCalculator } from '@/components/TokenomicsCalculator'
import { TokenForm } from '@/components/TokenForm'

const formSchema = z.object({
  name: z.string().min(1, 'Token name is required').max(50, 'Token name must be less than 50 characters'),
  symbol: z.string().min(1, 'Token symbol is required').max(10, 'Token symbol must be less than 10 characters'),
  decimals: z.number().min(0).max(18),
  initialSupply: z.number().positive('Initial supply must be positive'),
  maxSupply: z.number().positive('Max supply must be positive'),
  description: z.string().optional(),
  website: z.string().url().optional().or(z.literal('')),
  twitter: z.string().optional(),
  telegram: z.string().optional(),
})

type FormData = z.infer<typeof formSchema>

export default function CreatePage() {
  const { isConnected } = useAccount()
  const [activeTab, setActiveTab] = useState<'form' | 'tokenomics'>('form')
  const [formData, setFormData] = useState<FormData | null>(null)
  const [isDeploying, setIsDeploying] = useState(false)
  const [deploymentStatus, setDeploymentStatus] = useState<'idle' | 'pending' | 'success' | 'error'>('idle')

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      symbol: '',
      decimals: 18,
      initialSupply: 1000000,
      maxSupply: 10000000,
      description: '',
      website: '',
      twitter: '',
      telegram: '',
    }
  })

  const onSubmit = async (data: FormData) => {
    if (!isConnected) {
      alert('Please connect your wallet first')
      return
    }

    setFormData(data)
    setActiveTab('tokenomics')
  }

  const handleDeploy = async () => {
    if (!formData) return

    setIsDeploying(true)
    setDeploymentStatus('pending')

    try {
      // TODO: Implement actual deployment logic
      await new Promise(resolve => setTimeout(resolve, 3000)) // Simulate deployment
      setDeploymentStatus('success')
    } catch (error) {
      console.error('Deployment failed:', error)
      setDeploymentStatus('error')
    } finally {
      setIsDeploying(false)
    }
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
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Create Your Token
              </h1>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                Configure your ERC-20 token and plan your tokenomics. 
                Deploy in minutes with our secure, audited contracts.
              </p>
            </motion.div>
          </div>

          {/* Wallet Connection Warning */}
          {!isConnected && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="card mb-8 border-warning-500/50 bg-warning-50/10"
            >
              <div className="flex items-center space-x-3">
                <AlertCircle className="w-6 h-6 text-warning-500" />
                <div>
                  <h3 className="font-semibold text-warning-500">Wallet Not Connected</h3>
                  <p className="text-gray-300">Please connect your wallet to create a token</p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Tabs */}
          <div className="flex justify-center mb-8">
            <div className="flex bg-dark-800 rounded-lg p-1">
              <button
                onClick={() => setActiveTab('form')}
                className={`px-6 py-3 rounded-md font-medium transition-all duration-200 flex items-center space-x-2 ${
                  activeTab === 'form'
                    ? 'bg-primary-600 text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <Settings className="w-5 h-5" />
                <span>Token Configuration</span>
              </button>
              <button
                onClick={() => setActiveTab('tokenomics')}
                disabled={!formData}
                className={`px-6 py-3 rounded-md font-medium transition-all duration-200 flex items-center space-x-2 ${
                  activeTab === 'tokenomics'
                    ? 'bg-primary-600 text-white'
                    : formData
                    ? 'text-gray-400 hover:text-white'
                    : 'text-gray-600 cursor-not-allowed'
                }`}
              >
                <Calculator className="w-5 h-5" />
                <span>Tokenomics Calculator</span>
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Column - Form or Tokenomics */}
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              {activeTab === 'form' ? (
                <TokenForm form={form} onSubmit={onSubmit} isConnected={isConnected} />
              ) : (
                <TokenomicsCalculator 
                  formData={formData} 
                  onDeploy={handleDeploy}
                  isDeploying={isDeploying}
                  deploymentStatus={deploymentStatus}
                />
              )}
            </motion.div>

            {/* Right Column - Preview */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              <div className="card sticky top-24">
                <h3 className="text-2xl font-bold mb-6 flex items-center space-x-2">
                  <PieChart className="w-6 h-6 text-primary-500" />
                  <span>Token Preview</span>
                </h3>

                {formData ? (
                  <div className="space-y-4">
                    <div className="p-4 bg-dark-700 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-400">Name</span>
                        <span className="font-semibold">{formData.name}</span>
                      </div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-400">Symbol</span>
                        <span className="font-semibold">{formData.symbol}</span>
                      </div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-400">Decimals</span>
                        <span className="font-semibold">{formData.decimals}</span>
                      </div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-400">Initial Supply</span>
                        <span className="font-semibold">{formData.initialSupply.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400">Max Supply</span>
                        <span className="font-semibold">{formData.maxSupply.toLocaleString()}</span>
                      </div>
                    </div>

                    {formData.description && (
                      <div className="p-4 bg-dark-700 rounded-lg">
                        <span className="text-gray-400 block mb-2">Description</span>
                        <p className="text-sm">{formData.description}</p>
                      </div>
                    )}

                    <div className="p-4 bg-primary-500/10 border border-primary-500/20 rounded-lg">
                      <div className="flex items-center space-x-2 mb-2">
                        <Info className="w-5 h-5 text-primary-500" />
                        <span className="font-semibold text-primary-500">Deployment Fee</span>
                      </div>
                      <p className="text-sm text-gray-300">
                        A fee of 0.01 ETH is required to deploy your token. This covers gas costs and platform maintenance.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Calculator className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                    <p className="text-gray-400">
                      Configure your token to see a preview here
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
