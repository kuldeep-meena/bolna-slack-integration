require('dotenv').config();
const bolnaService = require('./services/bolnaService');
const slackService = require('./services/slackService');
const logger = require('./config/logger');

const mockCallData = {
  id: '4c06b4d1-4096-4561-919a-4f94539c8d4a',
  agent_id: '3c90c3cc-0d44-4b50-8888-8dd25736052a',
  duration: 125,
  transcript: 'Agent: Hello, how can I help you today?\nUser: I would like to know about your services.\nAgent: Sure, I can help you with that. We offer various AI-powered solutions...',
  status: 'completed',
  created_at: new Date().toISOString(),
  recording_url: 'https://example.com/recording.mp3',
};

async function testSlackNotification() {
  console.log('\n=== Testing Slack Notification ===\n');
  
  try {
    logger.info('Sending test notification to Slack...');
    await slackService.sendNotification(mockCallData);
    console.log('✅ Test notification sent successfully!');
    console.log('\nCheck your Slack channel for the message.');
  } catch (error) {
    console.error('❌ Failed to send test notification:', error.message);
    if (error.response) {
      console.error('Response status:', error.response.status);
      console.error('Response data:', error.response.data);
    }
  }
}

async function testBolnaAPI(executionId) {
  console.log('\n=== Testing Bolna API ===\n');
  
  if (!executionId) {
    console.log('⚠️  No execution ID provided. Skipping Bolna API test.');
    console.log('Usage: node src/test.js <execution_id>');
    return;
  }
  
  try {
    logger.info(`Fetching execution details for ID: ${executionId}`);
    const executionData = await bolnaService.getExecutionDetails(executionId);
    const callData = bolnaService.extractCallData(executionData);
    
    console.log('✅ Successfully fetched execution data:');
    console.log(JSON.stringify(callData, null, 2));
    
    console.log('\nSending to Slack...');
    await slackService.sendNotification(callData);
    console.log('✅ Notification sent successfully!');
  } catch (error) {
    console.error('❌ Failed to fetch execution data:', error.message);
    if (error.response) {
      console.error('Response status:', error.response.status);
      console.error('Response data:', error.response.data);
    }
  }
}

async function runTests() {
  const executionId = process.argv[2];
  
  console.log('╔════════════════════════════════════════════╗');
  console.log('║   Bolna-Slack Integration Test Suite      ║');
  console.log('╚════════════════════════════════════════════╝');
  
  await testSlackNotification();
  
  if (executionId) {
    await testBolnaAPI(executionId);
  }
  
  console.log('\n=== Tests Complete ===\n');
}

runTests().catch(error => {
  console.error('Test suite failed:', error);
  process.exit(1);
});
