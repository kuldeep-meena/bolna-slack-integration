const express = require('express');
const logger = require('./config/logger');
const { config, validateConfig } = require('./config/config');
const bolnaService = require('./services/bolnaService');
const slackService = require('./services/slackService');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    status: 'running',
    service: 'Bolna-Slack Integration',
    version: '1.0.0',
  });
});

app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
  });
});

app.post('/webhook/bolna', async (req, res) => {
  try {
    logger.info('Received webhook from Bolna');
    logger.debug('Webhook payload:', req.body);

    const executionId = req.body.id || req.body.execution_id;
    
    if (!executionId) {
      logger.warn('No execution ID found in webhook payload');
      return res.status(400).json({ error: 'Missing execution ID' });
    }

    res.status(200).json({ 
      received: true, 
      execution_id: executionId,
      message: 'Webhook received, processing...' 
    });

    processWebhook(executionId);

  } catch (error) {
    logger.error('Error processing webhook:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

async function processWebhook(executionId) {
  try {
    logger.info(`Processing webhook for execution ID: ${executionId}`);

    const executionData = await bolnaService.getExecutionDetails(executionId);

    const callData = bolnaService.extractCallData(executionData);

    await slackService.sendNotification(callData);

    logger.info(`Successfully processed webhook for execution ID: ${executionId}`);
  } catch (error) {
    logger.error(`Failed to process webhook for execution ID ${executionId}:`, error);
  }
}

function startServer() {
  try {
    validateConfig();
    
    const port = config.server.port;
    
    app.listen(port, () => {
      logger.info(`Server started on port ${port}`);
      logger.info(`Webhook endpoint: http://localhost:${port}/webhook/bolna`);
      logger.info('Environment:', config.nodeEnv);
    });
  } catch (error) {
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
}

if (require.main === module) {
  startServer();
}

module.exports = app;
