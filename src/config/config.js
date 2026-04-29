require('dotenv').config();

const config = {
  bolna: {
    apiKey: process.env.BOLNA_API_KEY,
    apiBaseUrl: 'https://api.bolna.ai',
  },
  slack: {
    webhookUrl: process.env.SLACK_WEBHOOK_URL,
  },
  server: {
    port: process.env.PORT || 3000,
  },
  nodeEnv: process.env.NODE_ENV || 'development',
};

const validateConfig = () => {
  const required = ['BOLNA_API_KEY', 'SLACK_WEBHOOK_URL'];
  const missing = required.filter(key => !process.env[key]);
  
  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
  }
};

module.exports = { config, validateConfig };
