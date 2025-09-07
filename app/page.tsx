'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Rocket, 
  Shield, 
  Calculator, 
  BarChart3, 
  Zap, 
  Users, 
  CheckCircle,
  ArrowRight,
  Star,
  TrendingUp,
  Sparkles,
  Zap as Lightning
} from 'lucide-react'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import Link from 'next/link'
import { ParticleSystem } from '@/components/ParticleSystem'
import { FloatingElements } from '@/components/FloatingElements'

export default function HomePage() {
  const [activeFeature, setActiveFeature] = useState(0)

  const features = [
    {
      icon: <Rocket className="w-8 h-8" />,
      title: "No-Code Token Creation",
      description: "Create your ERC-20 token in minutes without writing a single line of code. Our intuitive interface guides you through the entire process.",
      color: "from-primary-500 to-primary-600"
    },
    {
      icon: <Calculator className="w-8 h-8" />,
      title: "Tokenomics Calculator",
      description: "Plan your token economics with our advanced calculator. Visualize supply distribution, vesting schedules, and token allocation.",
      color: "from-secondary-500 to-secondary-600"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Secure & Audited",
      description: "Built with OpenZeppelin contracts and industry best practices. Your tokens are secure and compliant with ERC-20 standards.",
      color: "from-success-500 to-success-600"
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Deployment Dashboard",
      description: "Track your token deployment status, manage multiple tokens, and monitor their performance in real-time.",
      color: "from-warning-500 to-warning-600"
    }
  ]

  const stats = [
    { label: "Tokens Created", value: "10,000+", icon: <Rocket className="w-6 h-6" /> },
    { label: "Active Users", value: "5,000+", icon: <Users className="w-6 h-6" /> },
    { label: "Success Rate", value: "99.9%", icon: <CheckCircle className="w-6 h-6" /> },
    { label: "Total Value", value: "$50M+", icon: <TrendingUp className="w-6 h-6" /> }
  ]

  const steps = [
    {
      number: "01",
      title: "Connect Wallet",
      description: "Connect your Web3 wallet to get started"
    },
    {
      number: "02", 
      title: "Configure Token",
      description: "Set your token name, symbol, and supply"
    },
    {
      number: "03",
      title: "Plan Tokenomics", 
      description: "Use our calculator to plan distribution"
    },
    {
      number: "04",
      title: "Deploy & Launch",
      description: "Deploy your token and start trading"
    }
  ]

  return (
    <div className="min-h-screen cyber-bg matrix-bg">
      {/* Background Effects */}
      <ParticleSystem />
      <FloatingElements />
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass-ultra border-b border-cyan-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                >
                  <Rocket className="w-8 h-8 text-cyan-400 neon-text" />
                </motion.div>
                <span className="text-xl font-bold cyber-text neon-text">TokenLaunchpad</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/create" className="btn-cyber">
                <Sparkles className="w-4 h-4 mr-2" />
                Create Token
              </Link>
              <ConnectButton />
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10"
          >
            <motion.h1 
              className="text-5xl md:text-7xl font-bold mb-6 cyber-text"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <span className="neon-text text-white">Launch Your</span>
              <motion.span 
                className="gradient-text block neon-text"
                animate={{ 
                  textShadow: [
                    "0 0 20px #00d4ff",
                    "0 0 40px #00d4ff",
                    "0 0 20px #00d4ff"
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Token in Minutes
              </motion.span>
            </motion.h1>
            <motion.p 
              className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
            >
              Create, deploy, and launch your ERC-20 token without writing a single line of code. 
              Built-in tokenomics calculator and deployment dashboard included.
            </motion.p>
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
            >
              <Link href="/create" className="btn-primary text-lg px-8 py-4 neon-border">
                <Lightning className="w-5 h-5 mr-2" />
                Start Creating
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
              <Link href="/dashboard" className="btn-cyber text-lg px-8 py-4">
                <BarChart3 className="w-5 h-5 mr-2" />
                View Dashboard
              </Link>
            </motion.div>
          </motion.div>

          {/* Enhanced Floating Elements */}
          <div className="relative mt-20">
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                animate={{ 
                  rotate: 360,
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.6, 0.3]
                }}
                transition={{ 
                  duration: 20, 
                  repeat: Infinity, 
                  ease: "linear",
                  scale: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                  opacity: { duration: 3, repeat: Infinity, ease: "easeInOut" }
                }}
                className="w-96 h-96 border-2 border-cyan-400/30 rounded-full neon-border"
              />
              <motion.div
                animate={{ 
                  rotate: -360,
                  scale: [1, 0.9, 1],
                  opacity: [0.2, 0.5, 0.2]
                }}
                transition={{ 
                  duration: 15, 
                  repeat: Infinity, 
                  ease: "linear",
                  scale: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                  opacity: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                }}
                className="absolute w-64 h-64 border-2 border-purple-400/30 rounded-full neon-border"
              />
              <motion.div
                animate={{ 
                  rotate: 180,
                  scale: [0.8, 1.2, 0.8],
                  opacity: [0.1, 0.4, 0.1]
                }}
                transition={{ 
                  duration: 25, 
                  repeat: Infinity, 
                  ease: "linear",
                  scale: { duration: 5, repeat: Infinity, ease: "easeInOut" },
                  opacity: { duration: 4, repeat: Infinity, ease: "easeInOut" }
                }}
                className="absolute w-32 h-32 border-2 border-pink-400/30 rounded-full neon-border"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card-cyber text-center card-hover"
                whileHover={{ 
                  scale: 1.05,
                  rotateY: 5,
                  rotateX: 5
                }}
              >
                <motion.div 
                  className="flex justify-center mb-4 text-cyan-400"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                >
                  {stat.icon}
                </motion.div>
                <div className="text-3xl font-bold mb-2 cyber-text neon-text">{stat.value}</div>
                <div className="text-gray-300">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Everything You Need to
              <span className="gradient-text block">Launch Your Token</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Our comprehensive platform provides all the tools you need to create, 
              deploy, and manage your ERC-20 token successfully.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card-cyber card-hover hologram"
                onMouseEnter={() => setActiveFeature(index)}
                whileHover={{ 
                  scale: 1.02,
                  rotateY: 2,
                  rotateX: 2
                }}
              >
                <motion.div 
                  className={`w-16 h-16 rounded-xl bg-gradient-to-r ${feature.color} flex items-center justify-center text-white mb-6 neon-border`}
                  animate={{ 
                    boxShadow: [
                      "0 0 20px rgba(0, 212, 255, 0.5)",
                      "0 0 40px rgba(0, 212, 255, 0.8)",
                      "0 0 20px rgba(0, 212, 255, 0.5)"
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {feature.icon}
                </motion.div>
                <h3 className="text-2xl font-bold mb-4 cyber-text">{feature.title}</h3>
                <p className="text-gray-300 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              How It Works
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Get your token live in just 4 simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
                whileHover={{ scale: 1.05 }}
              >
                <motion.div 
                  className="w-20 h-20 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-xl mx-auto mb-6 neon-border"
                  animate={{ 
                    rotate: [0, 360],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ 
                    rotate: { duration: 10, repeat: Infinity, ease: "linear" },
                    scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                  }}
                >
                  {step.number}
                </motion.div>
                <h3 className="text-xl font-bold mb-4 cyber-text">{step.title}</h3>
                <p className="text-gray-300">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="card-cyber neon-border hologram"
            whileHover={{ scale: 1.02 }}
          >
            <motion.h2 
              className="text-4xl md:text-5xl font-bold mb-6 cyber-text"
              animate={{ 
                textShadow: [
                  "0 0 20px #00d4ff",
                  "0 0 40px #00d4ff",
                  "0 0 20px #00d4ff"
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Ready to Launch Your Token?
            </motion.h2>
            <p className="text-xl text-gray-300 mb-8">
              Join thousands of successful token creators who have launched their projects with our platform.
            </p>
            <Link href="/create" className="btn-primary text-lg px-8 py-4 neon-border">
              <Lightning className="w-5 h-5 mr-2" />
              Start Creating Now
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-cyan-500/20 glass-ultra">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              >
                <Rocket className="w-6 h-6 text-cyan-400 neon-text" />
              </motion.div>
              <span className="text-lg font-bold cyber-text neon-text">TokenLaunchpad</span>
            </div>
            <div className="text-gray-400">
              © 2024 TokenLaunchpad. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
