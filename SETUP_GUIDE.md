# Quick Setup Guide

## Step 1: Clone the Template Agent

The easiest way to get started is to use the pre-configured template agent:

**Template Agent ID**: `d311e737-70e6-4075-bef6-c0ef3a7026b4`

### How to Clone the Agent:

1. Log in to [Bolna Platform](https://platform.bolna.ai)
2. Navigate to **Agents** section
3. Click **Clone Agent** or **Import Agent**
4. Use the template agent ID: `d311e737-70e6-4075-bef6-c0ef3a7026b4`
5. Customize the agent settings as needed
6. Note your new agent ID for reference

## Step 2: Get Your Bolna API Key

1. Go to [Bolna Platform](https://platform.bolna.ai)
2. Navigate to **Developer Settings** or **API Keys**
3. Click **Generate New API Key**
4. Copy the API key (starts with `sa-`)
5. **Important**: Save this key securely - you won't see it again!

## Step 3: Set Up Slack Webhook

1. Go to [Slack API Apps](https://api.slack.com/apps)
2. Click **Create New App** → **From scratch**
3. Name your app (e.g., "Bolna Call Notifications")
4. Select your workspace
5. Navigate to **Incoming Webhooks**
6. Toggle **Activate Incoming Webhooks** to ON
7. Click **Add New Webhook to Workspace**
8. Select the channel where you want notifications
9. Copy the webhook URL (starts with `https://hooks.slack.com/services/`)

## Step 4: Configure the Integration

1. Create your `.env` file:
```bash
cp .env.example .env
```

2. Edit `.env` with your credentials:
```env
BOLNA_API_KEY=sa-your-actual-api-key-here
SLACK_WEBHOOK_URL=https://hooks.slack.com/services/YOUR/WEBHOOK/URL
PORT=3000
NODE_ENV=development
```

## Step 5: Install Dependencies

```bash
npm install
```

## Step 6: Test the Integration

### Test Slack notification (with mock data):
```bash
npm test
```

You should see a test message in your Slack channel!

### Test with a real Bolna execution:
```bash
node src/test.js <your-execution-id>
```

Replace `<your-execution-id>` with an actual execution ID from a completed call.

## Step 7: Start the Server

### Development mode (with auto-reload):
```bash
npm run dev
```

### Production mode:
```bash
npm start
```

The server will start on `http://localhost:3000`

## Step 8: Configure Bolna Webhook

### For Local Development (using ngrok):

1. Install ngrok: https://ngrok.com/download
2. Start your server: `npm run dev`
3. In a new terminal, run: `ngrok http 3000`
4. Copy the ngrok URL (e.g., `https://abc123.ngrok.io`)
5. Go to [Bolna Dashboard](https://platform.bolna.ai)
6. Navigate to your agent → **Analytics Tab**
7. Enter webhook URL: `https://abc123.ngrok.io/webhook/bolna`
8. **Important**: Whitelist Bolna's IP: `13.203.39.153`
9. Save the configuration

### For Production Deployment:

1. Deploy to your hosting platform (Heroku, Railway, etc.)
2. Get your production URL
3. Configure webhook in Bolna: `https://your-domain.com/webhook/bolna`
4. Whitelist Bolna's IP: `13.203.39.153`

## Step 9: Make a Test Call

1. Use your Bolna agent to make a test call
2. Complete the call
3. Check your Slack channel for the notification!

## Troubleshooting

### No Slack notification received?
- ✅ Check that `SLACK_WEBHOOK_URL` is correct in `.env`
- ✅ Verify the webhook is active in Slack
- ✅ Run `npm test` to test Slack connectivity
- ✅ Check `error.log` for error messages

### Webhook not receiving data?
- ✅ Verify your server is running
- ✅ Check that webhook URL is correct in Bolna
- ✅ Ensure Bolna IP `13.203.39.153` is whitelisted
- ✅ For ngrok: Make sure ngrok is still running
- ✅ Check `combined.log` for incoming requests

### API authentication errors?
- ✅ Verify API key is correct and starts with `sa-`
- ✅ Check that API key is active in Bolna dashboard
- ✅ Ensure no extra spaces in `.env` file

## Next Steps

- 📖 Read the full [README.md](README.md) for detailed documentation
- 🚀 See [DEPLOYMENT.md](DEPLOYMENT.md) for production deployment guides
- 🔧 Customize the Slack message format in `src/services/slackService.js`
- 📊 Monitor logs in `combined.log` and `error.log`

## Support

For issues or questions:
- Check the logs: `combined.log` and `error.log`
- Review [Bolna API Docs](https://www.bolna.ai/docs)
- Review [Slack API Docs](https://api.slack.com)

---

**Happy integrating! 🎉**
