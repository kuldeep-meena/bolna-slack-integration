const axios = require('axios');
const logger = require('../config/logger');
const { config } = require('../config/config');

class SlackService {
  constructor() {
    this.webhookUrl = config.slack.webhookUrl;
  }

  formatMessage(callData) {
    const durationMinutes = Math.floor(callData.duration / 60);
    const durationSeconds = callData.duration % 60;
    const durationFormatted = durationMinutes > 0 
      ? `${durationMinutes}m ${durationSeconds}s` 
      : `${durationSeconds}s`;

    const truncatedTranscript = callData.transcript.length > 500 
      ? callData.transcript.substring(0, 500) + '...' 
      : callData.transcript;

    return {
      blocks: [
        {
          type: 'header',
          text: {
            type: 'plain_text',
            text: '🔔 Bolna Call Ended',
            emoji: true,
          },
        },
        {
          type: 'section',
          fields: [
            {
              type: 'mrkdwn',
              text: `*Call ID:*\n${callData.id}`,
            },
            {
              type: 'mrkdwn',
              text: `*Agent ID:*\n${callData.agent_id}`,
            },
            {
              type: 'mrkdwn',
              text: `*Duration:*\n${durationFormatted}`,
            },
            {
              type: 'mrkdwn',
              text: `*Status:*\n${callData.status}`,
            },
          ],
        },
        {
          type: 'section',
          text: {
            type: 'mrkdwn',
            text: `*Transcript:*\n>${truncatedTranscript.replace(/\n/g, '\n>')}`,
          },
        },
        {
          type: 'context',
          elements: [
            {
              type: 'mrkdwn',
              text: `Call completed at: ${new Date(callData.created_at).toLocaleString()}`,
            },
          ],
        },
      ],
    };
  }

  async sendNotification(callData) {
    try {
      logger.info(`Sending Slack notification for call ID: ${callData.id}`);
      
      const message = this.formatMessage(callData);
      
      const response = await axios.post(this.webhookUrl, message, {
        headers: {
          'Content-Type': 'application/json',
        },
        timeout: 5000,
      });

      if (response.status === 200) {
        logger.info(`Successfully sent Slack notification for call ID: ${callData.id}`);
        return { success: true };
      } else {
        logger.warn(`Unexpected response from Slack: ${response.status}`);
        return { success: false, error: 'Unexpected response' };
      }
    } catch (error) {
      logger.error(`Error sending Slack notification for call ID ${callData.id}:`, {
        message: error.message,
        status: error.response?.status,
        data: error.response?.data,
      });
      
      if (error.response?.status === 429) {
        logger.warn('Slack rate limit exceeded');
      }
      
      throw error;
    }
  }
}

module.exports = new SlackService();
