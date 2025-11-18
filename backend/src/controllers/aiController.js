import geminiAIService from '../services/geminiAI.js';

// @desc    Chat with AI assistant
// @route   POST /api/ai/chat
// @access  Public
export const chatWithAI = async (req, res) => {
  try {
    const { message, conversationHistory } = req.body;

    if (!message) {
      return res.status(400).json({
        success: false,
        message: 'Message is required'
      });
    }

    const response = await geminiAIService.chat(message, conversationHistory || []);

    res.json(response);
  } catch (error) {
    console.error('AI Chat Error:', error);
    res.status(500).json({
      success: false,
      message: 'Error processing AI chat',
      error: error.message
    });
  }
};

// @desc    Get product recommendations from AI
// @route   POST /api/ai/recommendations
// @access  Public
export const getRecommendations = async (req, res) => {
  try {
    const { preferences } = req.body;

    if (!preferences) {
      return res.status(400).json({
        success: false,
        message: 'User preferences are required'
      });
    }

    const recommendations = await geminiAIService.getProductRecommendations(preferences);

    res.json(recommendations);
  } catch (error) {
    console.error('AI Recommendations Error:', error);
    res.status(500).json({
      success: false,
      message: 'Error getting recommendations',
      error: error.message
    });
  }
};

// @desc    Analyze customer intent
// @route   POST /api/ai/analyze-intent
// @access  Private/Admin
export const analyzeIntent = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({
        success: false,
        message: 'Message is required'
      });
    }

    const analysis = await geminiAIService.analyzeCustomerIntent(message);

    res.json(analysis);
  } catch (error) {
    console.error('Intent Analysis Error:', error);
    res.status(500).json({
      success: false,
      message: 'Error analyzing intent',
      error: error.message
    });
  }
};
