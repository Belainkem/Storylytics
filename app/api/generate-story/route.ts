import { NextRequest, NextResponse } from 'next/server'
import { generateStory, StoryGenerationParams } from '@/lib/ai-service'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { data, template, tone, audience, customPrompt }: StoryGenerationParams = body

    if (!data || !template || !tone || !audience) {
      return NextResponse.json(
        { error: 'Missing required parameters' },
        { status: 400 }
      )
    }

    const story = await generateStory({
      data,
      template,
      tone,
      audience,
      customPrompt
    })

    return NextResponse.json({ story })
  } catch (error) {
    console.error('Error generating story:', error)
    return NextResponse.json(
      { error: 'Failed to generate story' },
      { status: 500 }
    )
  }
} 