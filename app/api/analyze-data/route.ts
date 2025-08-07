import { NextRequest, NextResponse } from 'next/server'
import { analyzeData } from '@/lib/ai-service'
import { DataProcessor } from '@/lib/data-processor'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { data, fileType } = body

    if (!data) {
      return NextResponse.json(
        { error: 'No data provided' },
        { status: 400 }
      )
    }

    let processedData

    // Process data based on file type
    if (fileType === 'csv') {
      processedData = await DataProcessor.processCSV(data)
    } else if (fileType === 'json') {
      processedData = await DataProcessor.processJSON(data)
    } else {
      return NextResponse.json(
        { error: 'Unsupported file type' },
        { status: 400 }
      )
    }

    // Generate AI insights
    const aiInsights = await analyzeData(processedData)

    return NextResponse.json({
      processedData,
      aiInsights
    })
  } catch (error) {
    console.error('Error analyzing data:', error)
    return NextResponse.json(
      { error: 'Failed to analyze data' },
      { status: 500 }
    )
  }
} 