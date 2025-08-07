import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export interface StoryGenerationParams {
  data: any
  template: string
  tone: string
  audience: string
  customPrompt?: string
}

export interface StoryTemplate {
  id: string
  name: string
  systemPrompt: string
  userPromptTemplate: string
}

export const storyTemplates: StoryTemplate[] = [
  {
    id: 'executive',
    name: 'Executive Summary',
    systemPrompt: `You are a senior business analyst specializing in creating executive-level reports. 
    Your writing should be:
    - Concise and actionable
    - Focused on strategic insights
    - Professional and authoritative
    - Data-driven with clear recommendations
    - Suitable for C-suite and board members`,
    userPromptTemplate: `Create an executive summary report based on the following data:
    
    Data: {data}
    
    Please structure the report with:
    1. Executive Summary (2-3 paragraphs)
    2. Key Highlights (bullet points)
    3. Strategic Insights (numbered list)
    4. Recommendations (immediate and strategic)
    5. Looking Ahead (forward-looking statements)
    
    Tone: {tone}
    Audience: {audience}
    
    Make it engaging and actionable for executives.`
  },
  {
    id: 'marketing',
    name: 'Marketing Report',
    systemPrompt: `You are a marketing analytics expert who creates compelling marketing reports. 
    Your writing should be:
    - Engaging and story-driven
    - Focused on campaign performance
    - Customer-centric insights
    - Actionable marketing recommendations
    - Data-backed but accessible`,
    userPromptTemplate: `Create a marketing report based on the following data:
    
    Data: {data}
    
    Please structure the report with:
    1. Campaign Performance Overview
    2. Customer Insights & Behavior
    3. Channel Performance Analysis
    4. ROI & Conversion Metrics
    5. Marketing Recommendations
    
    Tone: {tone}
    Audience: {audience}
    
    Make it engaging and actionable for marketing teams.`
  },
  {
    id: 'sales',
    name: 'Sales Analysis',
    systemPrompt: `You are a sales analytics expert who creates actionable sales reports. 
    Your writing should be:
    - Revenue-focused and results-driven
    - Pipeline and conversion oriented
    - Territory and performance analysis
    - Actionable sales strategies
    - Clear next steps and targets`,
    userPromptTemplate: `Create a sales analysis report based on the following data:
    
    Data: {data}
    
    Please structure the report with:
    1. Revenue Performance Summary
    2. Pipeline Analysis
    3. Territory Performance
    4. Conversion Metrics
    5. Sales Strategy Recommendations
    
    Tone: {tone}
    Audience: {audience}
    
    Make it actionable for sales teams and management.`
  },
  {
    id: 'weekly',
    name: 'Weekly Summary',
    systemPrompt: `You are a business analyst who creates weekly summary reports. 
    Your writing should be:
    - Concise and scannable
    - Week-over-week comparisons
    - Key wins and challenges
    - Quick insights and trends
    - Action items for the week ahead`,
    userPromptTemplate: `Create a weekly summary report based on the following data:
    
    Data: {data}
    
    Please structure the report with:
    1. Week in Review (highlights)
    2. Key Metrics & Trends
    3. Wins & Challenges
    4. Insights & Learnings
    5. Next Week Priorities
    
    Tone: {tone}
    Audience: {audience}
    
    Keep it concise and actionable for weekly stakeholders.`
  }
]

export const toneStyles = {
  executive: 'Formal, professional, authoritative, and strategic',
  friendly: 'Casual, approachable, conversational, and warm',
  technical: 'Detailed, analytical, precise, and data-focused',
  storytelling: 'Narrative, engaging, story-driven, and compelling'
}

export async function generateStory(params: StoryGenerationParams): Promise<string> {
  try {
    const template = storyTemplates.find(t => t.id === params.template)
    if (!template) {
      throw new Error(`Template ${params.template} not found`)
    }

    const tone = toneStyles[params.tone as keyof typeof toneStyles] || toneStyles.executive
    
    const userPrompt = template.userPromptTemplate
      .replace('{data}', JSON.stringify(params.data, null, 2))
      .replace('{tone}', tone)
      .replace('{audience}', params.audience)

    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: template.systemPrompt
        },
        {
          role: 'user',
          content: userPrompt
        }
      ],
      temperature: 0.7,
      max_tokens: 2000
    })

    return completion.choices[0]?.message?.content || 'Failed to generate story'
  } catch (error) {
    console.error('Error generating story:', error)
    throw new Error('Failed to generate story. Please try again.')
  }
}

export async function analyzeData(data: any): Promise<any> {
  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: `You are a data analyst. Analyze the provided data and return insights in JSON format with the following structure:
          {
            "kpis": [
              {
                "name": "KPI name",
                "value": "current value",
                "change": "percentage change",
                "trend": "up/down/neutral",
                "insight": "brief insight"
              }
            ],
            "trends": [
              {
                "name": "trend name",
                "description": "trend description",
                "impact": "high/medium/low"
              }
            ],
            "insights": [
              {
                "title": "insight title",
                "description": "insight description",
                "type": "positive/negative/neutral"
              }
            ],
            "recommendations": [
              {
                "title": "recommendation title",
                "description": "recommendation description",
                "priority": "high/medium/low"
              }
            ]
          }`
        },
        {
          role: 'user',
          content: `Analyze this data: ${JSON.stringify(data, null, 2)}`
        }
      ],
      temperature: 0.3,
      max_tokens: 1500
    })

    const content = completion.choices[0]?.message?.content
    if (!content) {
      throw new Error('No analysis generated')
    }

    return JSON.parse(content)
  } catch (error) {
    console.error('Error analyzing data:', error)
    throw new Error('Failed to analyze data. Please try again.')
  }
}

export async function enhanceStory(story: string, enhancement: string): Promise<string> {
  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: 'You are a business writing expert. Enhance the provided story based on the user\'s request while maintaining the original structure and tone.'
        },
        {
          role: 'user',
          content: `Original story: ${story}\n\nEnhancement request: ${enhancement}`
        }
      ],
      temperature: 0.7,
      max_tokens: 2000
    })

    return completion.choices[0]?.message?.content || story
  } catch (error) {
    console.error('Error enhancing story:', error)
    throw new Error('Failed to enhance story. Please try again.')
  }
} 