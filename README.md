# Bolna-Slack Integration

A robust integration service that sends real-time Slack notifications when Bolna voice AI calls end, providing essential call details including ID, agent ID, duration, and full transcript.

> 📚 **New here?** Check out [INDEX.md](INDEX.md) for a complete documentation guide, or jump to [GET_STARTED.md](GET_STARTED.md) for a 5-minute quick start!

## 🚀 Features

- **Real-time Notifications**: Webhook-based integration for instant alerts
- **Rich Slack Messages**: Beautifully formatted Block Kit messages
- **Comprehensive Data**: Extracts call ID, agent ID, duration, and transcript
- **Error Handling**: Robust error handling with retry logic
- **Logging**: Structured logging with Winston for debugging and monitoring
- **Easy Deployment**: Simple setup and deployment to various platforms

## 📋 Prerequisites

Before you begin, ensure you have:

- **Node.js** (v14 or higher)
- **Bolna Account** with API access
  - Sign up at [Bolna Platform](https://platform.bolna.ai/sign-up)
  - Create or clone an agent
  - Generate API Key from Developer settings
- **Slack Workspace** with incoming webhook configured
  - Create a Slack App at [Slack API](https://api.slack.com/apps)
  - Enable Incoming Webhooks
  - Add webhook to your desired channel

## 🛠️ Installation

### 1. Clone or Extract the Project

```bash
cd bolna-slack-integration
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` with your credentials:

```env
BOLNA_API_KEY=sa-your-actual-api-key-here
SLACK_WEBHOOK_URL=https://hooks.slack.com/services/YOUR/WEBHOOK/URL
PORT=3000
NODE_ENV=development
```

**Important**: Never commit your `.env` file to version control!

## 🎯 Usage

### Development Mode

Run with auto-reload on file changes:

```bash
npm run dev
```

### Production Mode

```bash
npm start
```

The server will start on `http://localhost:3000` (or your configured PORT).

### Testing the Integration

#### Test Slack Notification (with mock data):

```bash
npm test
```

#### Test with Real Bolna Execution:

```bash
node src/test.js <execution_id>
```

Replace `<execution_id>` with an actual Bolna call execution ID.

## 🔧 Configuration

### Bolna Webhook Setup

1. Log in to [Bolna Dashboard](https://platform.bolna.ai)
2. Navigate to your agent
3. Go to **Analytics Tab**
4. Enter your webhook URL: `https://your-domain.com/webhook/bolna`
5. **Important**: Whitelist Bolna's IP: `13.203.39.153`
6. Save the configuration

### Local Development with ngrok

For local testing, expose your server using ngrok:

```bash
ngrok http 3000
```

Use the ngrok URL (e.g., `https://abc123.ngrok.io/webhook/bolna`) in Bolna's webhook configuration.

## 📡 API Endpoints

### `GET /`
Health check endpoint
- **Response**: Service status and version

### `GET /health`
Detailed health check
- **Response**: Health status and timestamp

### `POST /webhook/bolna`
Webhook endpoint for Bolna call events
- **Request Body**: Bolna webhook payload containing execution ID
- **Response**: Acknowledgment of receipt
- **Process**: Fetches call details from Bolna API and sends to Slack

## 🏗️ Architecture

```
┌─────────────┐         ┌──────────────────┐         ┌─────────────┐
│   Bolna     │ Webhook │   Your Server    │  POST   │   Slack     │
│   Platform  ├────────>│  (Express.js)    ├────────>│   Channel   │
└─────────────┘         └──────────────────┘         └─────────────┘
                              │
                              │ GET
                              ▼
                        ┌──────────────┐
                        │  Bolna API   │
                        │  (Execution  │
                        │   Details)   │
                        └──────────────┘
```

### Workflow:
1. Bolna sends webhook when call ends
2. Server receives webhook with execution ID
3. Server fetches full call details from Bolna API
4. Server extracts required fields (id, agent_id, duration, transcript)
5. Server formats and sends notification to Slack
6. Logs all activities for monitoring

## 📁 Project Structure

```
bolna-slack-integration/
├── src/
│   ├── config/
│   │   ├── config.js          # Configuration management
│   │   └── logger.js          # Winston logger setup
│   ├── services/
│   │   ├── bolnaService.js    # Bolna API integration
│   │   └── slackService.js    # Slack webhook integration
│   ├── index.js               # Main Express server
│   └── test.js                # Test utilities
├── .env.example               # Environment variables template
├── .gitignore                 # Git ignore rules
├── package.json               # Dependencies and scripts
└── README.md                  # This file
```

## 🚀 Deployment

### Heroku

1. Create Heroku app:
```bash
heroku create your-app-name
```

2. Set environment variables:
```bash
heroku config:set BOLNA_API_KEY=your-key
heroku config:set SLACK_WEBHOOK_URL=your-webhook-url
heroku config:set NODE_ENV=production
```

3. Deploy:
```bash
git push heroku main
```

4. Update Bolna webhook URL to: `https://your-app-name.herokuapp.com/webhook/bolna`

### Railway

1. Connect your GitHub repository
2. Add environment variables in Railway dashboard
3. Deploy automatically on push
4. Use Railway-provided URL for Bolna webhook

### Docker

Create `Dockerfile`:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t bolna-slack-integration .
docker run -p 3000:3000 --env-file .env bolna-slack-integration
```

## 🔍 Monitoring & Logs

Logs are written to:
- `combined.log` - All logs
- `error.log` - Error logs only
- Console (development mode)

Log format: JSON with timestamps, service name, and log levels.

## 🐛 Troubleshooting

### Webhook Not Receiving Data

- ✅ Verify webhook URL is correct and accessible
- ✅ Check Bolna IP whitelist: `13.203.39.153`
- ✅ Ensure server is running and port is open
- ✅ Check firewall rules
- ✅ Review server logs for incoming requests

### Slack Messages Not Sending

- ✅ Verify Slack webhook URL is correct
- ✅ Check Slack app permissions
- ✅ Verify message format is valid JSON
- ✅ Check for rate limiting (429 errors)
- ✅ Test with `npm test` to isolate issue

### Missing Transcript or Duration

- ✅ Ensure call has completed
- ✅ Verify API response structure
- ✅ Check for null/undefined values in logs
- ✅ Verify Bolna API key has correct permissions

### API Authentication Errors

- ✅ Verify API key is correct and active
- ✅ Check Authorization header format: `Bearer {key}`
- ✅ Ensure API key starts with `sa-`
- ✅ Regenerate API key if necessary

## 🔒 Security Best Practices

- ✅ Never commit `.env` file
- ✅ Use HTTPS for webhook endpoints in production
- ✅ Implement IP whitelisting if possible
- ✅ Rotate API keys periodically
- ✅ Monitor logs for suspicious activity
- ✅ Use environment variables for all secrets

## 📝 Example Slack Message

```
🔔 Bolna Call Ended

Call ID: 4c06b4d1-4096-4561-919a-4f94539c8d4a
Agent ID: 3c90c3cc-0d44-4b50-8888-8dd25736052a
Duration: 2m 5s
Status: completed

Transcript:
> Agent: Hello, how can I help you today?
> User: I would like to know about your services...

Call completed at: 4/28/2026, 7:30:00 PM
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

MIT License - feel free to use this project for any purpose.

## 📧 Support

For issues or questions:
- Check the [Troubleshooting](#-troubleshooting) section
- Review logs in `combined.log` and `error.log`
- Consult [Bolna API Docs](https://www.bolna.ai/docs)
- Consult [Slack API Docs](https://api.slack.com)

## 🎓 Resources

- [Bolna API Documentation](https://www.bolna.ai/docs/api-reference/introduction)
- [Bolna Webhooks Guide](https://www.bolna.ai/docs/polling-call-status-webhooks)
- [Slack Incoming Webhooks](https://api.slack.com/messaging/webhooks)
- [Slack Block Kit Builder](https://app.slack.com/block-kit-builder)
- [Express.js Documentation](https://expressjs.com)

---

**Built for the Bolna Integration Assignment** 🚀
