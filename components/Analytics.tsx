'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  BarChart3, 
  PieChart, 
  LineChart,
  Target,
  DollarSign,
  Users,
  ShoppingCart,
  Eye,
  Download
} from 'lucide-react'
import { LineChart as RechartsLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart as RechartsPieChart, Cell } from 'recharts'

interface KPI {
  id: string
  name: string
  value: string
  change: number
  changeType: 'up' | 'down' | 'neutral'
  icon: React.ReactNode
  color: string
}

interface ChartData {
  name: string
  value: number
  [key: string]: any
}

export default function Analytics() {
  const [selectedMetric, setSelectedMetric] = useState('revenue')
  const [timeRange, setTimeRange] = useState('30d')

  const kpis: KPI[] = [
    {
      id: 'revenue',
      name: 'Total Revenue',
      value: '$124,567',
      change: 12.5,
      changeType: 'up',
      icon: <DollarSign className="w-5 h-5" />,
      color: 'bg-green-500'
    },
    {
      id: 'users',
      name: 'Active Users',
      value: '8,234',
      change: -2.1,
      changeType: 'down',
      icon: <Users className="w-5 h-5" />,
      color: 'bg-blue-500'
    },
    {
      id: 'conversion',
      name: 'Conversion Rate',
      value: '3.2%',
      change: 0.8,
      changeType: 'up',
      icon: <Target className="w-5 h-5" />,
      color: 'bg-purple-500'
    },
    {
      id: 'orders',
      name: 'Total Orders',
      value: '1,847',
      change: 5.3,
      changeType: 'up',
      icon: <ShoppingCart className="w-5 h-5" />,
      color: 'bg-orange-500'
    }
  ]

  const lineChartData: ChartData[] = [
    { name: 'Jan', revenue: 4000, users: 2400, orders: 2400 },
    { name: 'Feb', revenue: 3000, users: 1398, orders: 2210 },
    { name: 'Mar', revenue: 2000, users: 9800, orders: 2290 },
    { name: 'Apr', revenue: 2780, users: 3908, orders: 2000 },
    { name: 'May', revenue: 1890, users: 4800, orders: 2181 },
    { name: 'Jun', revenue: 2390, users: 3800, orders: 2500 },
    { name: 'Jul', revenue: 3490, users: 4300, orders: 2100 },
  ]

  const barChartData: ChartData[] = [
    { name: 'Product A', sales: 4000, revenue: 2400 },
    { name: 'Product B', sales: 3000, revenue: 1398 },
    { name: 'Product C', sales: 2000, revenue: 9800 },
    { name: 'Product D', sales: 2780, revenue: 3908 },
    { name: 'Product E', sales: 1890, revenue: 4800 },
  ]

  const pieChartData: ChartData[] = [
    { name: 'Desktop', value: 400 },
    { name: 'Mobile', value: 300 },
    { name: 'Tablet', value: 200 },
    { name: 'Other', value: 100 },
  ]

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042']

  const getTrendIcon = (type: 'up' | 'down' | 'neutral') => {
    switch (type) {
      case 'up':
        return <TrendingUp className="w-4 h-4" />
      case 'down':
        return <TrendingDown className="w-4 h-4" />
      default:
        return <Minus className="w-4 h-4" />
    }
  }

  const getTrendClass = (type: 'up' | 'down' | 'neutral') => {
    switch (type) {
      case 'up':
        return 'trend-up'
      case 'down':
        return 'trend-down'
      default:
        return 'trend-neutral'
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Analytics Dashboard</h2>
          <p className="text-gray-600">Key metrics and insights from your data</p>
        </div>
        <div className="flex space-x-3">
          <select 
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="input-field w-auto"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
          <button className="btn-secondary">
            <Download className="w-4 h-4 mr-2" />
            Export
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi) => (
          <motion.div
            key={kpi.id}
            whileHover={{ scale: 1.02 }}
            className="metric-card"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-10 h-10 ${kpi.color} rounded-lg flex items-center justify-center text-white`}>
                {kpi.icon}
              </div>
              <div className={`flex items-center ${getTrendClass(kpi.changeType)}`}>
                {getTrendIcon(kpi.changeType)}
                <span className="ml-1">{Math.abs(kpi.change)}%</span>
              </div>
            </div>
            <h3 className="text-sm font-medium text-gray-600 mb-1">{kpi.name}</h3>
            <p className="text-2xl font-bold text-gray-900">{kpi.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Line Chart */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Revenue Trend</h3>
            <div className="flex space-x-2">
              <button 
                onClick={() => setSelectedMetric('revenue')}
                className={`px-3 py-1 rounded text-sm font-medium ${
                  selectedMetric === 'revenue' ? 'bg-primary-100 text-primary-700' : 'text-gray-600'
                }`}
              >
                Revenue
              </button>
              <button 
                onClick={() => setSelectedMetric('users')}
                className={`px-3 py-1 rounded text-sm font-medium ${
                  selectedMetric === 'users' ? 'bg-primary-100 text-primary-700' : 'text-gray-600'
                }`}
              >
                Users
              </button>
              <button 
                onClick={() => setSelectedMetric('orders')}
                className={`px-3 py-1 rounded text-sm font-medium ${
                  selectedMetric === 'orders' ? 'bg-primary-100 text-primary-700' : 'text-gray-600'
                }`}
              >
                Orders
              </button>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <RechartsLineChart data={lineChartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line 
                type="monotone" 
                dataKey={selectedMetric} 
                stroke="#0ea5e9" 
                strokeWidth={2}
                dot={{ fill: '#0ea5e9', strokeWidth: 2, r: 4 }}
              />
            </RechartsLineChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Product Performance</h3>
            <Eye className="w-5 h-5 text-gray-400" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barChartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="sales" fill="#0ea5e9" />
              <Bar dataKey="revenue" fill="#8b5cf6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Traffic Sources</h3>
            <PieChart className="w-5 h-5 text-gray-400" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <RechartsPieChart>
              <Pie
                data={pieChartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {pieChartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </RechartsPieChart>
          </ResponsiveContainer>
        </div>

        {/* Insights Panel */}
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Key Insights</h3>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-success-500 rounded-full mt-2"></div>
              <div>
                <p className="font-medium text-gray-900">Revenue Growth</p>
                <p className="text-sm text-gray-600">Revenue increased by 12.5% compared to last month</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-warning-500 rounded-full mt-2"></div>
              <div>
                <p className="font-medium text-gray-900">User Decline</p>
                <p className="text-sm text-gray-600">Active users decreased by 2.1% - investigate retention</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-primary-500 rounded-full mt-2"></div>
              <div>
                <p className="font-medium text-gray-900">Conversion Improvement</p>
                <p className="text-sm text-gray-600">Conversion rate improved by 0.8% - marketing efforts working</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-secondary-500 rounded-full mt-2"></div>
              <div>
                <p className="font-medium text-gray-900">Order Volume</p>
                <p className="text-sm text-gray-600">Total orders up 5.3% - strong demand for products</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 