'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Calculator, 
  PieChart, 
  TrendingUp, 
  Calendar,
  Rocket,
  CheckCircle,
  AlertCircle,
  Clock,
  DollarSign,
  Users
} from 'lucide-react'
import { PieChart as RechartsPieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'

interface TokenomicsCalculatorProps {
  formData: any
  onDeploy: () => void
  isDeploying: boolean
  deploymentStatus: 'idle' | 'pending' | 'success' | 'error'
}

interface Allocation {
  name: string
  percentage: number
  amount: number
  color: string
  description: string
}

export function TokenomicsCalculator({ 
  formData, 
  onDeploy, 
  isDeploying, 
  deploymentStatus 
}: TokenomicsCalculatorProps) {
  const [allocations, setAllocations] = useState<Allocation[]>([
    { name: 'Initial Supply', percentage: 100, amount: formData?.initialSupply || 0, color: '#3B82F6', description: 'Tokens minted to creator' },
  ])

  const [vestingSchedules, setVestingSchedules] = useState([
    { name: 'Team', percentage: 0, cliff: 12, duration: 24, color: '#10B981' },
    { name: 'Advisors', percentage: 0, cliff: 6, duration: 18, color: '#F59E0B' },
    { name: 'Community', percentage: 0, cliff: 0, duration: 12, color: '#8B5CF6' },
  ])

  const [totalAllocated, setTotalAllocated] = useState(100)

  useEffect(() => {
    if (formData) {
      setAllocations([
        { name: 'Initial Supply', percentage: 100, amount: formData.initialSupply, color: '#3B82F6', description: 'Tokens minted to creator' },
      ])
    }
  }, [formData])

  const addAllocation = () => {
    const newAllocation: Allocation = {
      name: `Allocation ${allocations.length + 1}`,
      percentage: 0,
      amount: 0,
      color: `hsl(${Math.random() * 360}, 70%, 50%)`,
      description: 'Custom allocation'
    }
    setAllocations([...allocations, newAllocation])
  }

  const updateAllocation = (index: number, field: keyof Allocation, value: any) => {
    const newAllocations = [...allocations]
    newAllocations[index] = { ...newAllocations[index], [field]: value }
    
    // Recalculate amounts based on percentages
    if (field === 'percentage') {
      newAllocations[index].amount = Math.round((value / 100) * (formData?.initialSupply || 0))
    }
    
    setAllocations(newAllocations)
    calculateTotalAllocated()
  }

  const removeAllocation = (index: number) => {
    if (allocations.length > 1) {
      const newAllocations = allocations.filter((_, i) => i !== index)
      setAllocations(newAllocations)
      calculateTotalAllocated()
    }
  }

  const calculateTotalAllocated = () => {
    const total = allocations.reduce((sum, allocation) => sum + allocation.percentage, 0)
    setTotalAllocated(total)
  }

  const chartData = allocations.map(allocation => ({
    name: allocation.name,
    value: allocation.percentage,
    color: allocation.color
  }))

  const getStatusIcon = () => {
    switch (deploymentStatus) {
      case 'pending':
        return <Clock className="w-6 h-6 text-warning-500 animate-pulse" />
      case 'success':
        return <CheckCircle className="w-6 h-6 text-success-500" />
      case 'error':
        return <AlertCircle className="w-6 h-6 text-error-500" />
      default:
        return <Rocket className="w-6 h-6 text-primary-500" />
    }
  }

  const getStatusText = () => {
    switch (deploymentStatus) {
      case 'pending':
        return 'Deploying your token...'
      case 'success':
        return 'Token deployed successfully!'
      case 'error':
        return 'Deployment failed. Please try again.'
      default:
        return 'Ready to deploy'
    }
  }

  return (
    <div className="card">
      <h3 className="text-2xl font-bold mb-6 flex items-center space-x-2">
        <Calculator className="w-6 h-6 text-primary-500" />
        <span>Tokenomics Calculator</span>
      </h3>

      {/* Supply Distribution Chart */}
      <div className="mb-8">
        <h4 className="text-lg font-semibold text-gray-200 mb-4 flex items-center space-x-2">
          <PieChart className="w-5 h-5" />
          <span>Supply Distribution</span>
        </h4>
        
        <div className="grid md:grid-cols-2 gap-6">
          {/* Chart */}
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsPieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value: any) => [`${value}%`, 'Allocation']}
                  contentStyle={{ 
                    backgroundColor: '#1e293b', 
                    border: '1px solid #475569',
                    borderRadius: '8px',
                    color: '#f1f5f9'
                  }}
                />
              </RechartsPieChart>
            </ResponsiveContainer>
          </div>

          {/* Allocation Details */}
          <div className="space-y-3">
            {allocations.map((allocation, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-dark-700 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div 
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: allocation.color }}
                  />
                  <div>
                    <input
                      type="text"
                      value={allocation.name}
                      onChange={(e) => updateAllocation(index, 'name', e.target.value)}
                      className="bg-transparent border-none text-white font-medium focus:outline-none"
                    />
                    <p className="text-sm text-gray-400">{allocation.description}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="number"
                    value={allocation.percentage}
                    onChange={(e) => updateAllocation(index, 'percentage', parseFloat(e.target.value) || 0)}
                    className="w-16 bg-dark-600 border border-dark-500 rounded px-2 py-1 text-center text-sm"
                    min="0"
                    max="100"
                  />
                  <span className="text-sm text-gray-400">%</span>
                  {allocations.length > 1 && (
                    <button
                      onClick={() => removeAllocation(index)}
                      className="text-error-500 hover:text-error-400"
                    >
                      ×
                    </button>
                  )}
                </div>
              </div>
            ))}
            
            <button
              onClick={addAllocation}
              className="w-full py-2 px-4 border border-dashed border-gray-600 rounded-lg text-gray-400 hover:text-white hover:border-gray-500 transition-colors"
            >
              + Add Allocation
            </button>

            <div className="flex justify-between items-center p-3 bg-dark-700 rounded-lg">
              <span className="font-medium">Total Allocated</span>
              <span className={`font-bold ${totalAllocated > 100 ? 'text-error-500' : 'text-success-500'}`}>
                {totalAllocated}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Vesting Schedules */}
      <div className="mb-8">
        <h4 className="text-lg font-semibold text-gray-200 mb-4 flex items-center space-x-2">
          <Calendar className="w-5 h-5" />
          <span>Vesting Schedules</span>
        </h4>
        
        <div className="space-y-4">
          {vestingSchedules.map((schedule, index) => (
            <div key={index} className="p-4 bg-dark-700 rounded-lg">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div 
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: schedule.color }}
                  />
                  <span className="font-medium">{schedule.name}</span>
                </div>
                <input
                  type="number"
                  value={schedule.percentage}
                  onChange={(e) => {
                    const newSchedules = [...vestingSchedules]
                    newSchedules[index].percentage = parseFloat(e.target.value) || 0
                    setVestingSchedules(newSchedules)
                  }}
                  className="w-16 bg-dark-600 border border-dark-500 rounded px-2 py-1 text-center text-sm"
                  min="0"
                  max="100"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Cliff (months)</label>
                  <input
                    type="number"
                    value={schedule.cliff}
                    onChange={(e) => {
                      const newSchedules = [...vestingSchedules]
                      newSchedules[index].cliff = parseInt(e.target.value) || 0
                      setVestingSchedules(newSchedules)
                    }}
                    className="w-full bg-dark-600 border border-dark-500 rounded px-3 py-2 text-sm"
                    min="0"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Duration (months)</label>
                  <input
                    type="number"
                    value={schedule.duration}
                    onChange={(e) => {
                      const newSchedules = [...vestingSchedules]
                      newSchedules[index].duration = parseInt(e.target.value) || 0
                      setVestingSchedules(newSchedules)
                    }}
                    className="w-full bg-dark-600 border border-dark-500 rounded px-3 py-2 text-sm"
                    min="1"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Deployment Section */}
      <div className="border-t border-dark-700 pt-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            {getStatusIcon()}
            <div>
              <h4 className="font-semibold">{getStatusText()}</h4>
              <p className="text-sm text-gray-400">
                Deployment fee: 0.01 ETH
              </p>
            </div>
          </div>
        </div>

        <motion.button
          onClick={onDeploy}
          disabled={isDeploying || totalAllocated !== 100}
          className={`w-full py-4 px-6 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center space-x-2 ${
            !isDeploying && totalAllocated === 100
              ? 'btn-primary'
              : 'bg-gray-600 text-gray-400 cursor-not-allowed'
          }`}
          whileHover={!isDeploying && totalAllocated === 100 ? { scale: 1.02 } : {}}
          whileTap={!isDeploying && totalAllocated === 100 ? { scale: 0.98 } : {}}
        >
          {isDeploying ? (
            <>
              <div className="spinner" />
              <span>Deploying...</span>
            </>
          ) : (
            <>
              <Rocket className="w-5 h-5" />
              <span>Deploy Token</span>
            </>
          )}
        </motion.button>

        {totalAllocated !== 100 && (
          <p className="mt-2 text-center text-sm text-warning-500">
            Total allocation must equal 100% (currently {totalAllocated}%)
          </p>
        )}
      </div>
    </div>
  )
}
