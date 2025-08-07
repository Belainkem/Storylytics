'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  BarChart3, 
  TrendingUp, 
  FileText, 
  Zap, 
  Upload, 
  Database,
  Sparkles,
  ArrowRight,
  Play,
  Settings,
  Users,
  Target
} from 'lucide-react'
import DataConnector from '@/components/DataConnector'
import StoryGenerator from '@/components/StoryGenerator'
import Analytics from '@/components/Analytics'

export default function Home() {
  const [activeTab, setActiveTab] = useState('connect')

  const features = [
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: 'Multi-Platform Support',
      description: 'Connect to Tableau, PowerBI, Looker, and more'
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: 'AI-Powered Stories',
      description: 'Generate executive-level narratives with LLM technology'
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: 'Smart Analytics',
      description: 'Automatic KPI detection and trend analysis'
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: 'Custom Templates',
      description: 'Tailor tone and style for your audience'
    }
  ]

  const tabs = [
    { id: 'connect', label: 'Connect Data', icon: <Database className="w-4 h-4" /> },
    { id: 'analyze', label: 'Analyze', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'generate', label: 'Generate Story', icon: <FileText className="w-4 h-4" /> }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-primary-600 to-secondary-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gradient">Storylytics</h1>
                <p className="text-sm text-gray-600">Narrative Generator for Data Insights</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button className="btn-secondary">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </button>
              <button className="btn-primary">
                <Users className="w-4 h-4 mr-2" />
                Get Started
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-primary-600 to-secondary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl font-bold mb-6">
              The ChatGPT of Business Reports
            </h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Transform raw dashboards into engaging narratives that stakeholders actually want to read. 
              Powered by AI to deliver insights that drive decisions.
            </p>
            <div className="flex justify-center space-x-4">
              <button className="bg-white text-primary-600 font-semibold py-3 px-6 rounded-lg hover:bg-gray-100 transition-colors">
                <Play className="w-5 h-5 mr-2 inline" />
                Watch Demo
              </button>
              <button className="border-2 border-white text-white font-semibold py-3 px-6 rounded-lg hover:bg-white hover:text-primary-600 transition-colors">
                Start Free Trial
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card text-center"
              >
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Application */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Tab Navigation */}
          <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg mb-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-md font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-white text-primary-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="min-h-[600px]">
            {activeTab === 'connect' && <DataConnector />}
            {activeTab === 'analyze' && <Analytics />}
            {activeTab === 'generate' && <StoryGenerator />}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Transform Your Data Stories?
          </h2>
          <p className="text-xl mb-8 text-gray-300">
            Join thousands of analysts who are already creating compelling narratives
          </p>
          <button className="bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors">
            Start Your Free Trial
            <ArrowRight className="w-5 h-5 ml-2 inline" />
          </button>
        </div>
      </section>
    </div>
  )
} 