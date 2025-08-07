import * as XLSX from 'xlsx'

export interface ProcessedData {
  columns: string[]
  rows: any[]
  summary: DataSummary
  insights: DataInsight[]
}

export interface DataSummary {
  totalRows: number
  totalColumns: number
  numericColumns: string[]
  dateColumns: string[]
  categoricalColumns: string[]
  missingValues: { [key: string]: number }
}

export interface DataInsight {
  type: 'trend' | 'outlier' | 'correlation' | 'distribution'
  title: string
  description: string
  confidence: number
  data?: any
}

export class DataProcessor {
  static async processCSV(csvContent: string): Promise<ProcessedData> {
    try {
      const lines = csvContent.split('\n')
      const headers = lines[0].split(',').map(h => h.trim())
      const rows = lines.slice(1)
        .filter(line => line.trim())
        .map(line => {
          const values = line.split(',').map(v => v.trim())
          const row: any = {}
          headers.forEach((header, index) => {
            row[header] = values[index] || ''
          })
          return row
        })

      return this.analyzeData(headers, rows)
    } catch (error) {
      throw new Error('Failed to process CSV file')
    }
  }

  static async processExcel(file: File): Promise<ProcessedData> {
    try {
      const arrayBuffer = await file.arrayBuffer()
      const workbook = XLSX.read(arrayBuffer, { type: 'array' })
      const sheetName = workbook.SheetNames[0]
      const worksheet = workbook.Sheets[sheetName]
      const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 })

      if (jsonData.length < 2) {
        throw new Error('Excel file must have at least headers and one data row')
      }

      const headers = jsonData[0] as string[]
      const rows = jsonData.slice(1).map((row: any) => {
        const rowObj: any = {}
        headers.forEach((header, index) => {
          rowObj[header] = row[index] || ''
        })
        return rowObj
      })

      return this.analyzeData(headers, rows)
    } catch (error) {
      throw new Error('Failed to process Excel file')
    }
  }

  static async processJSON(jsonData: any): Promise<ProcessedData> {
    try {
      if (Array.isArray(jsonData)) {
        if (jsonData.length === 0) {
          throw new Error('JSON array is empty')
        }
        const headers = Object.keys(jsonData[0])
        return this.analyzeData(headers, jsonData)
      } else {
        // Single object - convert to array
        const headers = Object.keys(jsonData)
        return this.analyzeData(headers, [jsonData])
      }
    } catch (error) {
      throw new Error('Failed to process JSON data')
    }
  }

  private static analyzeData(headers: string[], rows: any[]): ProcessedData {
    const summary = this.generateSummary(headers, rows)
    const insights = this.generateInsights(headers, rows, summary)

    return {
      columns: headers,
      rows,
      summary,
      insights
    }
  }

  private static generateSummary(headers: string[], rows: any[]): DataSummary {
    const numericColumns: string[] = []
    const dateColumns: string[] = []
    const categoricalColumns: string[] = []
    const missingValues: { [key: string]: number } = {}

    headers.forEach(header => {
      let numericCount = 0
      let dateCount = 0
      let missingCount = 0
      const uniqueValues = new Set()

      rows.forEach(row => {
        const value = row[header]
        if (value === null || value === undefined || value === '') {
          missingCount++
        } else {
          uniqueValues.add(value)
          
          // Check if numeric
          if (!isNaN(Number(value)) && value !== '') {
            numericCount++
          }
          
          // Check if date
          if (this.isDate(value)) {
            dateCount++
          }
        }
      })

      missingValues[header] = missingCount

      if (numericCount > rows.length * 0.5) {
        numericColumns.push(header)
      } else if (dateCount > rows.length * 0.3) {
        dateColumns.push(header)
      } else if (uniqueValues.size < rows.length * 0.8) {
        categoricalColumns.push(header)
      }
    })

    return {
      totalRows: rows.length,
      totalColumns: headers.length,
      numericColumns,
      dateColumns,
      categoricalColumns,
      missingValues
    }
  }

  private static generateInsights(headers: string[], rows: any[], summary: DataSummary): DataInsight[] {
    const insights: DataInsight[] = []

    // Data quality insights
    const highMissingColumns = Object.entries(summary.missingValues)
      .filter(([_, count]) => count > rows.length * 0.1)
      .map(([column, count]) => ({
        type: 'distribution' as const,
        title: `Missing Data in ${column}`,
        description: `${count} out of ${rows.length} rows (${((count / rows.length) * 100).toFixed(1)}%) have missing values`,
        confidence: 0.9,
        data: { column, missingCount: count, totalRows: rows.length }
      }))

    insights.push(...highMissingColumns)

    // Numeric insights
    summary.numericColumns.forEach(column => {
      const values = rows
        .map(row => Number(row[column]))
        .filter(val => !isNaN(val))
        .sort((a, b) => a - b)

      if (values.length > 0) {
        const mean = values.reduce((a, b) => a + b, 0) / values.length
        const median = values[Math.floor(values.length / 2)]
        const min = values[0]
        const max = values[values.length - 1]

        insights.push({
          type: 'distribution',
          title: `${column} Distribution`,
          description: `Mean: ${mean.toFixed(2)}, Median: ${median.toFixed(2)}, Range: ${min} to ${max}`,
          confidence: 0.8,
          data: { column, mean, median, min, max, values }
        })

        // Outlier detection
        const q1 = values[Math.floor(values.length * 0.25)]
        const q3 = values[Math.floor(values.length * 0.75)]
        const iqr = q3 - q1
        const outliers = values.filter(val => val < q1 - 1.5 * iqr || val > q3 + 1.5 * iqr)

        if (outliers.length > 0) {
          insights.push({
            type: 'outlier',
            title: `Outliers in ${column}`,
            description: `${outliers.length} outliers detected (${((outliers.length / values.length) * 100).toFixed(1)}% of data)`,
            confidence: 0.7,
            data: { column, outliers, totalValues: values.length }
          })
        }
      }
    })

    // Categorical insights
    summary.categoricalColumns.forEach(column => {
      const valueCounts: { [key: string]: number } = {}
      rows.forEach(row => {
        const value = row[column]
        if (value !== null && value !== undefined && value !== '') {
          valueCounts[value] = (valueCounts[value] || 0) + 1
        }
      })

      const sortedValues = Object.entries(valueCounts)
        .sort(([,a], [,b]) => b - a)

      if (sortedValues.length > 0) {
        const [topValue, topCount] = sortedValues[0]
        insights.push({
          type: 'distribution',
          title: `${column} Distribution`,
          description: `Most common value: "${topValue}" (${topCount} occurrences, ${((topCount / rows.length) * 100).toFixed(1)}%)`,
          confidence: 0.8,
          data: { column, valueCounts, topValue, topCount }
        })
      }
    })

    return insights
  }

  private static isDate(value: any): boolean {
    if (typeof value === 'string') {
      const date = new Date(value)
      return !isNaN(date.getTime())
    }
    return false
  }

  static detectDataTypes(data: any[]): { [key: string]: string } {
    if (data.length === 0) return {}

    const sample = data[0]
    const types: { [key: string]: string } = {}

    Object.keys(sample).forEach(key => {
      const values = data.map(row => row[key]).filter(val => val !== null && val !== undefined && val !== '')
      
      if (values.length === 0) {
        types[key] = 'unknown'
        return
      }

      const numericCount = values.filter(val => !isNaN(Number(val))).length
      const dateCount = values.filter(val => this.isDate(val)).length
      const uniqueCount = new Set(values).size

      if (numericCount > values.length * 0.8) {
        types[key] = 'numeric'
      } else if (dateCount > values.length * 0.5) {
        types[key] = 'date'
      } else if (uniqueCount < values.length * 0.5) {
        types[key] = 'categorical'
      } else {
        types[key] = 'text'
      }
    })

    return types
  }

  static calculateKPIs(data: any[], numericColumns: string[]): any[] {
    return numericColumns.map(column => {
      const values = data
        .map(row => Number(row[column]))
        .filter(val => !isNaN(val))

      if (values.length === 0) {
        return {
          column,
          mean: 0,
          median: 0,
          min: 0,
          max: 0,
          sum: 0,
          count: 0
        }
      }

      const sum = values.reduce((a, b) => a + b, 0)
      const mean = sum / values.length
      const sorted = values.sort((a, b) => a - b)
      const median = sorted[Math.floor(sorted.length / 2)]
      const min = sorted[0]
      const max = sorted[sorted.length - 1]

      return {
        column,
        mean: Math.round(mean * 100) / 100,
        median: Math.round(median * 100) / 100,
        min,
        max,
        sum: Math.round(sum * 100) / 100,
        count: values.length
      }
    })
  }
} 