import { GoogleGenerativeAI } from '@google/generative-ai';

class GeminiAIService {
  constructor() {
    if (!process.env.GEMINI_API_KEY) {
      console.warn('GEMINI_API_KEY not set. AI customer service will not work.');
      this.genAI = null;
      return;
    }

    this.genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    this.model = this.genAI.getGenerativeModel({ model: 'gemini-pro' });

    // System context for the AI
    this.systemContext = `You are an intelligent customer service assistant for an immersive 3D printing e-commerce platform.

Your role is to help customers with:
- Product information and recommendations
- 3D printing specifications and materials
- Order tracking and support
- Technical questions about 3D models
- General customer inquiries
- Navigation and platform features

Always be:
- Professional and friendly
- Accurate and helpful
- Concise but informative
- Patient and understanding

If you don't know something, be honest and offer to connect the customer with a human representative.

Product categories include: Miniatures, Prototypes, Art pieces, Functional items, Jewelry, and Other custom 3D prints.

Common materials: PLA, ABS, PETG, Resin, TPU, Nylon.

Always maintain a helpful and professional tone.`;
  }

  async chat(userMessage, conversationHistory = []) {
    try {
      if (!this.genAI) {
        throw new Error('Gemini AI not initialized. Please set GEMINI_API_KEY.');
      }

      // Build conversation context
      let fullPrompt = this.systemContext + '\n\n';

      // Add conversation history
      if (conversationHistory.length > 0) {
        fullPrompt += 'Previous conversation:\n';
        conversationHistory.forEach(msg => {
          fullPrompt += `${msg.role === 'user' ? 'Customer' : 'Assistant'}: ${msg.content}\n`;
        });
        fullPrompt += '\n';
      }

      // Add current message
      fullPrompt += `Customer: ${userMessage}\nAssistant:`;

      // Generate response
      const result = await this.model.generateContent(fullPrompt);
      const response = await result.response;
      const text = response.text();

      return {
        success: true,
        response: text,
        timestamp: new Date()
      };
    } catch (error) {
      console.error('Gemini AI Error:', error);
      return {
        success: false,
        response: 'I apologize, but I\'m having trouble processing your request right now. Please try again or contact our support team for immediate assistance.',
        error: error.message
      };
    }
  }

  async getProductRecommendations(userPreferences) {
    try {
      if (!this.genAI) {
        throw new Error('Gemini AI not initialized.');
      }

      const prompt = `Based on these customer preferences: ${JSON.stringify(userPreferences)},
      suggest 3D printing products they might be interested in. Consider their interests, budget, and use case.
      Provide 3-5 specific product recommendations with brief explanations.`;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;

      return {
        success: true,
        recommendations: response.text()
      };
    } catch (error) {
      console.error('Recommendation Error:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }

  async analyzeCustomerIntent(message) {
    try {
      if (!this.genAI) {
        return { intent: 'general', confidence: 0 };
      }

      const prompt = `Analyze this customer message and determine their intent.
      Message: "${message}"

      Classify as one of: product_inquiry, order_tracking, technical_support, complaint, compliment, general_question
      Respond with just the classification.`;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const intent = response.text().trim().toLowerCase();

      return {
        success: true,
        intent: intent,
        confidence: 0.85
      };
    } catch (error) {
      console.error('Intent Analysis Error:', error);
      return {
        success: false,
        intent: 'general',
        confidence: 0
      };
    }
  }
}

// Create and export a singleton instance
const geminiAIService = new GeminiAIService();

export default geminiAIService;
