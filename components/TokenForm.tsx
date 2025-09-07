'use client'

import { useForm, UseFormReturn } from 'react-hook-form'
import { motion } from 'framer-motion'
import { 
  Tag, 
  Hash, 
  Settings, 
  Globe, 
  MessageCircle,
  ExternalLink,
  AlertCircle
} from 'lucide-react'

interface TokenFormProps {
  form: UseFormReturn<any>
  onSubmit: (data: any) => void
  isConnected: boolean
}

export function TokenForm({ form, onSubmit, isConnected }: TokenFormProps) {
  const { register, handleSubmit, formState: { errors, isSubmitting }, watch } = form
  const watchedValues = watch()

  return (
    <div className="card">
      <h3 className="text-2xl font-bold mb-6 flex items-center space-x-2">
        <Settings className="w-6 h-6 text-primary-500" />
        <span>Token Configuration</span>
      </h3>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Basic Information */}
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-gray-200">Basic Information</h4>
          
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Token Name *
            </label>
            <div className="relative">
              <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                {...register('name')}
                type="text"
                placeholder="e.g., My Awesome Token"
                className="input-field pl-10"
              />
            </div>
            {errors.name && (
              <p className="mt-1 text-sm text-error-500 flex items-center space-x-1">
                <AlertCircle className="w-4 h-4" />
                <span>{errors.name.message as string}</span>
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Token Symbol *
            </label>
            <div className="relative">
              <Hash className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                {...register('symbol')}
                type="text"
                placeholder="e.g., MAT"
                className="input-field pl-10 uppercase"
                maxLength={10}
              />
            </div>
            {errors.symbol && (
              <p className="mt-1 text-sm text-error-500 flex items-center space-x-1">
                <AlertCircle className="w-4 h-4" />
                <span>{errors.symbol.message as string}</span>
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Decimals *
            </label>
            <select
              {...register('decimals', { valueAsNumber: true })}
              className="input-field"
            >
              <option value={18}>18 (Standard)</option>
              <option value={6}>6 (USDC Style)</option>
              <option value={8}>8 (Bitcoin Style)</option>
              <option value={0}>0 (Whole Numbers)</option>
            </select>
            <p className="mt-1 text-sm text-gray-400">
              Most tokens use 18 decimals. USDC uses 6, Bitcoin uses 8.
            </p>
          </div>
        </div>

        {/* Supply Configuration */}
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-gray-200">Supply Configuration</h4>
          
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Initial Supply *
            </label>
            <input
              {...register('initialSupply', { valueAsNumber: true })}
              type="number"
              placeholder="1000000"
              className="input-field"
              min="1"
            />
            {errors.initialSupply && (
              <p className="mt-1 text-sm text-error-500 flex items-center space-x-1">
                <AlertCircle className="w-4 h-4" />
                <span>{errors.initialSupply.message as string}</span>
              </p>
            )}
            <p className="mt-1 text-sm text-gray-400">
              Total tokens that will be minted initially to your wallet
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Maximum Supply *
            </label>
            <input
              {...register('maxSupply', { valueAsNumber: true })}
              type="number"
              placeholder="10000000"
              className="input-field"
              min={watchedValues.initialSupply || 1}
            />
            {errors.maxSupply && (
              <p className="mt-1 text-sm text-error-500 flex items-center space-x-1">
                <AlertCircle className="w-4 h-4" />
                <span>{errors.maxSupply.message as string}</span>
              </p>
            )}
            <p className="mt-1 text-sm text-gray-400">
              Maximum number of tokens that can ever exist
            </p>
          </div>

          {watchedValues.initialSupply && watchedValues.maxSupply && (
            <div className="p-4 bg-dark-700 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-400">Remaining for Minting</span>
                <span className="font-semibold">
                  {(watchedValues.maxSupply - watchedValues.initialSupply).toLocaleString()}
                </span>
              </div>
              <div className="w-full bg-dark-600 rounded-full h-2">
                <div 
                  className="bg-primary-500 h-2 rounded-full transition-all duration-300"
                  style={{ 
                    width: `${Math.min((watchedValues.initialSupply / watchedValues.maxSupply) * 100, 100)}%` 
                  }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Additional Information */}
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-gray-200">Additional Information</h4>
          
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Description
            </label>
            <textarea
              {...register('description')}
              placeholder="Describe your token's purpose and utility..."
              className="input-field"
              rows={3}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Website URL
            </label>
            <div className="relative">
              <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                {...register('website')}
                type="url"
                placeholder="https://yourproject.com"
                className="input-field pl-10"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Twitter Handle
              </label>
              <div className="relative">
                <MessageCircle className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  {...register('twitter')}
                  type="text"
                  placeholder="@yourproject"
                  className="input-field pl-10"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Telegram Group
              </label>
              <div className="relative">
                <MessageCircle className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  {...register('telegram')}
                  type="text"
                  placeholder="t.me/yourproject"
                  className="input-field pl-10"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <motion.button
          type="submit"
          disabled={!isConnected || isSubmitting}
          className={`w-full py-4 px-6 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center space-x-2 ${
            isConnected && !isSubmitting
              ? 'btn-primary'
              : 'bg-gray-600 text-gray-400 cursor-not-allowed'
          }`}
          whileHover={isConnected && !isSubmitting ? { scale: 1.02 } : {}}
          whileTap={isConnected && !isSubmitting ? { scale: 0.98 } : {}}
        >
          {isSubmitting ? (
            <>
              <div className="spinner" />
              <span>Processing...</span>
            </>
          ) : (
            <>
              <ExternalLink className="w-5 h-5" />
              <span>Continue to Tokenomics</span>
            </>
          )}
        </motion.button>

        {!isConnected && (
          <p className="text-center text-sm text-warning-500">
            Please connect your wallet to continue
          </p>
        )}
      </form>
    </div>
  )
}
