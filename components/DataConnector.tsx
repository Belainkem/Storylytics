'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Upload, 
  Database, 
  FileText, 
  Link, 
  CheckCircle, 
  AlertCircle,
  Tableau,
  BarChart3,
  Eye,
  Settings
} from 'lucide-react'
import toast from 'react-hot-toast'

interface DataSource {
  id: string
  name: string
  type: 'tableau' | 'powerbi' | 'looker' | 'csv' | 'excel' | 'api'
  icon: React.ReactNode
  description: string
  connected: boolean
}

export default function DataConnector() {
  const [selectedSource, setSelectedSource] = useState<string | null>(null)
  const [connectionDetails, setConnectionDetails] = useState({
    url: '',
    username: '',
    password: '',
    apiKey: ''
  })
  const [isConnecting, setIsConnecting] = useState(false)

  const dataSources: DataSource[] = [
    {
      id: 'tableau',
      name: 'Tableau',
      type: 'tableau',
      icon: <BarChart3 className="w-6 h-6" />,
      description: 'Connect to Tableau Server or Online',
      connected: false
    },
    {
      id: 'powerbi',
      name: 'Power BI',
      type: 'powerbi',
      icon: <BarChart3 className="w-6 h-6" />,
      description: 'Connect to Power BI Service',
      connected: false
    },
    {
      id: 'looker',
      name: 'Looker',
      type: 'looker',
      icon: <Eye className="w-6 h-6" />,
      description: 'Connect to Looker Analytics Platform',
      connected: false
    },
    {
      id: 'csv',
      name: 'CSV File',
      type: 'csv',
      icon: <FileText className="w-6 h-6" />,
      description: 'Upload CSV or Excel files',
      connected: false
    },
    {
      id: 'api',
      name: 'API Endpoint',
      type: 'api',
      icon: <Link className="w-6 h-6" />,
      description: 'Connect to REST API endpoints',
      connected: false
    }
  ]

  const handleSourceSelect = (sourceId: string) => {
    setSelectedSource(sourceId)
    setConnectionDetails({
      url: '',
      username: '',
      password: '',
      apiKey: ''
    })
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      toast.success(`File ${file.name} uploaded successfully!`)
      // Here you would process the file
    }
  }

  const handleConnect = async () => {
    if (!selectedSource) return

    setIsConnecting(true)
    
    // Simulate connection process
    setTimeout(() => {
      setIsConnecting(false)
      toast.success(`Successfully connected to ${dataSources.find(s => s.id === selectedSource)?.name}!`)
      setSelectedSource(null)
    }, 2000)
  }

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Connect Your Data</h2>
        <p className="text-gray-600">Choose your data source to start generating insights</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {dataSources.map((source) => (
          <motion.div
            key={source.id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`card cursor-pointer transition-all duration-200 ${
              selectedSource === source.id ? 'ring-2 ring-primary-500 bg-primary-50' : ''
            }`}
            onClick={() => handleSourceSelect(source.id)}
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                {source.icon}
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{source.name}</h3>
                <p className="text-sm text-gray-600">{source.description}</p>
              </div>
            </div>
            
            {source.connected && (
              <div className="flex items-center text-success-600 text-sm">
                <CheckCircle className="w-4 h-4 mr-1" />
                Connected
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {selectedSource && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card"
        >
          <h3 className="text-lg font-semibold mb-4">
            Connect to {dataSources.find(s => s.id === selectedSource)?.name}
          </h3>

          {selectedSource === 'csv' ? (
            <div className="space-y-4">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 mb-4">Drag and drop your file here, or click to browse</p>
                <input
                  type="file"
                  accept=".csv,.xlsx,.xls"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="file-upload"
                />
                <label htmlFor="file-upload" className="btn-primary cursor-pointer">
                  Choose File
                </label>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {selectedSource === 'api' ? 'API Endpoint URL' : 'Server URL'}
                </label>
                <input
                  type="url"
                  className="input-field"
                  placeholder={selectedSource === 'api' ? 'https://api.example.com/data' : 'https://your-server.com'}
                  value={connectionDetails.url}
                  onChange={(e) => setConnectionDetails({ ...connectionDetails, url: e.target.value })}
                />
              </div>

              {selectedSource !== 'api' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
                    <input
                      type="text"
                      className="input-field"
                      placeholder="Enter username"
                      value={connectionDetails.username}
                      onChange={(e) => setConnectionDetails({ ...connectionDetails, username: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                    <input
                      type="password"
                      className="input-field"
                      placeholder="Enter password"
                      value={connectionDetails.password}
                      onChange={(e) => setConnectionDetails({ ...connectionDetails, password: e.target.value })}
                    />
                  </div>
                </>
              )}

              {selectedSource === 'api' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">API Key</label>
                  <input
                    type="password"
                    className="input-field"
                    placeholder="Enter API key"
                    value={connectionDetails.apiKey}
                    onChange={(e) => setConnectionDetails({ ...connectionDetails, apiKey: e.target.value })}
                  />
                </div>
              )}

              <div className="flex space-x-3 pt-4">
                <button
                  onClick={handleConnect}
                  disabled={isConnecting}
                  className="btn-primary flex items-center"
                >
                  {isConnecting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Connecting...
                    </>
                  ) : (
                    <>
                      <Database className="w-4 h-4 mr-2" />
                      Connect
                    </>
                  )}
                </button>
                <button
                  onClick={() => setSelectedSource(null)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </motion.div>
      )}

      {/* Connected Sources */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Connected Sources</h3>
        <div className="space-y-3">
          {dataSources.filter(s => s.connected).length === 0 ? (
            <p className="text-gray-500 text-center py-8">No data sources connected yet</p>
          ) : (
            dataSources.filter(s => s.connected).map((source) => (
              <div key={source.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
                    {source.icon}
                  </div>
                  <div>
                    <p className="font-medium">{source.name}</p>
                    <p className="text-sm text-gray-600">Connected</p>
                  </div>
                </div>
                <button className="text-gray-400 hover:text-gray-600">
                  <Settings className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
} 