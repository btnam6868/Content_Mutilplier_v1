/**
 * LLMClient - Class quản lý việc gọi các AI providers khác nhau
 * Hỗ trợ: OpenAI, Anthropic (Claude), Google Gemini, Deepseek
 */

import OpenAI from 'openai';
import Anthropic from '@anthropic-ai/sdk';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { AIProvider, LLMConfig } from '../types';

export class LLMClient {
  private openai?: OpenAI;
  private anthropic?: Anthropic;
  private gemini?: GoogleGenerativeAI;
  private deepseek?: OpenAI; // Deepseek dùng OpenAI-compatible API

  constructor() {
    // Khởi tạo các client nếu có API key
    if (process.env.OPENAI_API_KEY) {
      this.openai = new OpenAI({
        apiKey: process.env.OPENAI_API_KEY,
      });
      console.log('✅ OpenAI client initialized');
    }

    if (process.env.ANTHROPIC_API_KEY) {
      this.anthropic = new Anthropic({
        apiKey: process.env.ANTHROPIC_API_KEY,
      });
      console.log('✅ Anthropic client initialized');
    }

    if (process.env.GEMINI_API_KEY) {
      this.gemini = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
      console.log('✅ Gemini client initialized');
    }

    if (process.env.DEEPSEEK_API_KEY) {
      this.deepseek = new OpenAI({
        apiKey: process.env.DEEPSEEK_API_KEY,
        baseURL: 'https://api.deepseek.com',
      });
      console.log('✅ Deepseek client initialized');
    }
  }

  /**
   * Method chính để generate completion từ bất kỳ provider nào
   */
  async generateCompletion(
    prompt: string,
    model: string,
    temperature: number = 0.7
  ): Promise<string> {
    const provider = this.detectProvider(model);

    console.log(`🤖 Generating with ${provider} (${model})`);

    switch (provider) {
      case 'openai':
        return this.generateWithOpenAI(prompt, model, temperature);
      case 'anthropic':
        return this.generateWithAnthropic(prompt, model, temperature);
      case 'gemini':
        return this.generateWithGemini(prompt, model, temperature);
      case 'deepseek':
        return this.generateWithDeepseek(prompt, model, temperature);
      default:
        throw new Error(`Unknown provider for model: ${model}`);
    }
  }

  /**
   * Detect provider từ tên model
   */
  private detectProvider(model: string): AIProvider {
    if (model.startsWith('gpt-') || model.startsWith('o1-')) {
      return 'openai';
    } else if (model.startsWith('claude-')) {
      return 'anthropic';
    } else if (model.startsWith('gemini-')) {
      return 'gemini';
    } else if (model.startsWith('deepseek-')) {
      return 'deepseek';
    }

    // Default fallback
    throw new Error(`Cannot detect provider for model: ${model}`);
  }

  /**
   * Generate với OpenAI
   */
  private async generateWithOpenAI(
    prompt: string,
    model: string,
    temperature: number
  ): Promise<string> {
    if (!this.openai) {
      throw new Error('OpenAI API key not configured');
    }

    const response = await this.openai.chat.completions.create({
      model: model,
      messages: [{ role: 'user', content: prompt }],
      temperature: temperature,
      max_tokens: 2000,
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      throw new Error('No content returned from OpenAI');
    }

    return content;
  }

  /**
   * Generate với Anthropic (Claude)
   */
  private async generateWithAnthropic(
    prompt: string,
    model: string,
    temperature: number
  ): Promise<string> {
    if (!this.anthropic) {
      throw new Error('Anthropic API key not configured');
    }

    const response = await this.anthropic.messages.create({
      model: model,
      max_tokens: 2000,
      temperature: temperature,
      messages: [{ role: 'user', content: prompt }],
    });

    const content = response.content[0];
    if (content.type !== 'text') {
      throw new Error('Unexpected response type from Anthropic');
    }

    return content.text;
  }

  /**
   * Generate với Google Gemini
   */
  private async generateWithGemini(
    prompt: string,
    model: string,
    temperature: number
  ): Promise<string> {
    if (!this.gemini) {
      throw new Error('Gemini API key not configured');
    }

    const geminiModel = this.gemini.getGenerativeModel({
      model: model,
      generationConfig: {
        temperature: temperature,
        maxOutputTokens: 2000,
      },
    });

    const result = await geminiModel.generateContent(prompt);
    const response = result.response;
    const content = response.text();

    if (!content) {
      throw new Error('No content returned from Gemini');
    }

    return content;
  }

  /**
   * Generate với Deepseek (OpenAI-compatible API)
   */
  private async generateWithDeepseek(
    prompt: string,
    model: string,
    temperature: number
  ): Promise<string> {
    if (!this.deepseek) {
      throw new Error('Deepseek API key not configured');
    }

    const response = await this.deepseek.chat.completions.create({
      model: model,
      messages: [{ role: 'user', content: prompt }],
      temperature: temperature,
      max_tokens: 2000,
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      throw new Error('No content returned from Deepseek');
    }

    return content;
  }

  /**
   * Kiểm tra provider nào available
   */
  getAvailableProviders(): AIProvider[] {
    const available: AIProvider[] = [];

    if (this.openai) available.push('openai');
    if (this.anthropic) available.push('anthropic');
    if (this.gemini) available.push('gemini');
    if (this.deepseek) available.push('deepseek');

    return available;
  }
}
