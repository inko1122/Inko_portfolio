// file: index.js
import 'dotenv/config'
import Anthropic from '@anthropic-ai/sdk'
import { GoogleGenerativeAI } from '@google/generative-ai'

// Claude (Anthropic)
const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
const claudeResp = await anthropic.messages.create({
  model: 'claude-3-5-sonnet-20240620',
  max_tokens: 100,
  messages: [{ role: 'user', content: 'Hello Claude, say hi in Korean!' }],
})
console.log('Claude says:', claudeResp.content[0].text)

// Gemini (Google)
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })
const geminiResp = await model.generateContent('Hello Gemini, say hi in Korean!')
console.log('Gemini says:', geminiResp.response.text())
