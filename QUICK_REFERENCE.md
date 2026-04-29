# Quick Reference Card 🚀

## Essential Information

### Template Agent ID
```
d311e737-70e6-4075-bef6-c0ef3a7026b4
```

### Bolna IP to Whitelist
```
13.203.39.153
```

### Webhook Endpoint
```
POST /webhook/bolna
```

---

## Quick Start Commands

```bash
# 1. Setup
cp .env.example .env
# Edit .env with your credentials

# 2. Install
npm install

# 3. Test Slack
npm test

# 4. Run Development
npm run dev

# 5. Run Production
npm start
```

---

## Environment Variables

```env
BOLNA_API_KEY=sa-your-api-key-here
SLACK_WEBHOOK_URL=https://hooks.slack.com/services/YOUR/WEBHOOK/URL
PORT=3000
NODE_ENV=development
```

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Service status |
| GET | `/health` | Health check |
| POST | `/webhook/bolna` | Bolna webhook |

---

## Testing Commands

```bash
# Test Slack notification (mock data)
npm test

# Test with real execution ID
node src/test.js <execution-id>

# Check health
curl http://localhost:3000/health

# View logs
tail -f combined.log
tail -f error.log
```

---

## Local Development with ngrok

```bash
# Terminal 1: Start server
npm run dev

# Terminal 2: Start ngrok
ngrok http 3000

# Use ngrok URL in Bolna:
# https://abc123.ngrok.io/webhook/bolna
```

---

## Bolna Dashboard Setup

1. Go to https://platform.bolna.ai
2. Navigate to your agent
3. Click **Analytics Tab**
4. Enter webhook URL
5. Whitelist IP: `13.203.39.153`
6. Save

---

## Slack Webhook Setup

1. Go to https://api.slack.com/apps
2. Create New App
3. Enable Incoming Webhooks
4. Add webhook to channel
5. Copy webhook URL

---

## Quick Deployment

### Heroku
```bash
heroku create your-app-name
heroku config:set BOLNA_API_KEY=your-key
heroku config:set SLACK_WEBHOOK_URL=your-webhook
git push heroku main
```

### Railway
1. Connect GitHub repo
2. Add environment variables
3. Deploy automatically

### Render
1. Connect GitHub repo
2. Set build: `npm install`
3. Set start: `npm start`
4. Add environment variables

---

## Troubleshooting Quick Fixes

### No Slack notification?
```bash
# Test Slack connectivity
npm test

# Check logs
tail -f error.log
```

### Webhook not receiving?
```bash
# Verify server is running
curl http://localhost:3000/health

# Check ngrok is active
curl https://your-ngrok-url.ngrok.io/health
```

### API errors?
```bash
# Verify API key
echo $BOLNA_API_KEY

# Check .env file
cat .env
```

---

## File Structure

```
bolna-slack-integration/
├── src/
│   ├── config/
│   │   ├── config.js          # Configuration
│   │   └── logger.js          # Logging
│   ├── services/
│   │   ├── bolnaService.js    # Bolna API
│   │   └── slackService.js    # Slack API
│   ├── index.js               # Server
│   └── test.js                # Tests
├── .env.example               # Template
├── package.json               # Dependencies
└── README.md                  # Full docs
```

---

## Important URLs

- **Bolna Platform**: https://platform.bolna.ai
- **Bolna API Docs**: https://www.bolna.ai/docs
- **Slack API**: https://api.slack.com
- **Block Kit Builder**: https://app.slack.com/block-kit-builder

---

## Support Checklist

Before asking for help:
- [ ] Checked `error.log`
- [ ] Checked `combined.log`
- [ ] Verified `.env` file exists and is correct
- [ ] Tested with `npm test`
- [ ] Verified server is running
- [ ] Checked Bolna webhook configuration
- [ ] Verified IP whitelist (13.203.39.153)

---

## Log Files

- `combined.log` - All logs
- `error.log` - Errors only
- Console - Development mode

---

## Success Indicators

✅ Server starts without errors  
✅ Health endpoint returns 200  
✅ Test command sends Slack message  
✅ Webhook receives Bolna data  
✅ Slack notification appears  
✅ Logs show successful processing  

---

**Keep this card handy for quick reference!** 📌
