const axios = require('axios');
const logger = require('../config/logger');
const { config } = require('../config/config');

class BolnaService {
  constructor() {
    this.apiKey = config.bolna.apiKey;
    this.baseUrl = config.bolna.apiBaseUrl;
    this.client = axios.create({
      baseURL: this.baseUrl,
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
      },
      timeout: 10000,
    });
  }

  async getExecutionDetails(executionId) {
    try {
      logger.info(`Fetching execution details for ID: ${executionId}`);
      
      const response = await this.client.get(`/executions/${executionId}`);
      
      logger.info(`Successfully fetched execution details for ID: ${executionId}`);
      return response.data;
    } catch (error) {
      logger.error(`Error fetching execution details for ID ${executionId}:`, {
        message: error.message,
        status: error.response?.status,
        data: error.response?.data,
      });
      throw error;
    }
  }

  extractCallData(executionData) {
    try {
      const callData = {
        id: executionData.id,
        agent_id: executionData.agent_id,
        duration: executionData.telephony_data?.duration || 0,
        transcript: executionData.transcript || 'No transcript available',
        status: executionData.status,
        created_at: executionData.created_at,
        recording_url: executionData.telephony_data?.recording_url,
      };

      logger.debug('Extracted call data:', callData);
      return callData;
    } catch (error) {
      logger.error('Error extracting call data:', error);
      throw new Error('Failed to extract call data from execution');
    }
  }
}

module.exports = new BolnaService();
