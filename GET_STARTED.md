# 🚀 Get Started in 5 Minutes

This guide will get you up and running with the Bolna-Slack Integration in just 5 minutes!

---

## ⚡ Quick Start

### Step 1: Clone Template Agent (1 minute)

1. Go to [Bolna Platform](https://platform.bolna.ai)
2. Navigate to **Agents**
3. Clone this template agent:
   ```
   d311e737-70e6-4075-bef6-c0ef3a7026b4
   ```

### Step 2: Get API Key (1 minute)

1. In Bolna Platform, go to **Developer Settings**
2. Click **Generate API Key**
3. Copy the key (starts with `sa-`)

### Step 3: Setup Slack (2 minutes)

1. Go to [Slack API](https://api.slack.com/apps)
2. Create New App → From scratch
3. Enable **Incoming Webhooks**
4. Add webhook to your channel
5. Copy the webhook URL

### Step 4: Configure & Install (1 minute)

```bash
# Copy environment template
cp .env.example .env

# Edit .env with your credentials
# BOLNA_API_KEY=sa-your-key-here
# SLACK_WEBHOOK_URL=https://hooks.slack.com/services/...

# Install dependencies
npm install
```

### Step 5: Test It! (30 seconds)

```bash
# Test Slack notification
npm test
```

✅ You should see a test message in your Slack channel!

---

## 🎯 Next Steps

### For Local Development

```bash
# Start development server
npm run dev

# In another terminal, start ngrok
ngrok http 3000

# Configure Bolna webhook with ngrok URL
# https://your-ngrok-url.ngrok.io/webhook/bolna
```

### For Production Deployment

Choose your platform and follow the guide:

- **Heroku**: See `DEPLOYMENT.md` → Heroku section
- **Railway**: See `DEPLOYMENT.md` → Railway section  
- **Render**: See `DEPLOYMENT.md` → Render section

---

## 📚 Documentation Guide

Not sure where to look? Here's what each document contains:

| Document | When to Use |
|----------|-------------|
| **GET_STARTED.md** (this file) | First time setup |
| **QUICK_REFERENCE.md** | Quick commands and info |
| **SETUP_GUIDE.md** | Detailed setup instructions |
| **README.md** | Complete documentation |
| **DEPLOYMENT.md** | Production deployment |
| **IMPLEMENTATION_CHECKLIST.md** | Verify completeness |
| **PROJECT_SUMMARY.md** | Project overview |

---

## 🔍 Verify Everything Works

### 1. Check Server Health
```bash
curl http://localhost:3000/health
```

Expected response:
```json
{
  "status": "healthy",
  "timestamp": "2026-04-28T19:30:00.000Z"
}
```

### 2. Test Slack Notification
```bash
npm test
```

Expected: Message appears in Slack channel ✅

### 3. Configure Bolna Webhook

1. Go to Bolna Dashboard
2. Navigate to your agent → Analytics Tab
3. Enter webhook URL
4. Whitelist IP: `13.203.39.153`
5. Save

### 4. Make Test Call

1. Use your Bolna agent to make a call
2. Complete the call
3. Check Slack for notification ✅

---

## 🐛 Troubleshooting

### No Slack message?
```bash
# Check logs
tail -f error.log

# Verify webhook URL
echo $SLACK_WEBHOOK_URL
```

### Server won't start?
```bash
# Check .env file exists
ls -la .env

# Verify all variables are set
cat .env
```

### Webhook not working?
```bash
# Verify server is running
curl http://localhost:3000/health

# Check if ngrok is active (for local dev)
curl https://your-ngrok-url.ngrok.io/health
```

---

## 💡 Pro Tips

1. **Use ngrok for local testing** - It's the easiest way to test webhooks locally
2. **Check logs first** - `combined.log` and `error.log` have all the details
3. **Test with mock data** - Use `npm test` before testing with real calls
4. **Keep ngrok running** - If using local dev, don't close the ngrok terminal

---

## 🎓 Learn More

- **Full Documentation**: See `README.md`
- **Deployment Options**: See `DEPLOYMENT.md`
- **Quick Commands**: See `QUICK_REFERENCE.md`
- **Detailed Setup**: See `SETUP_GUIDE.md`

---

## ✅ Success Checklist

- [ ] Template agent cloned
- [ ] API key obtained
- [ ] Slack webhook created
- [ ] `.env` file configured
- [ ] Dependencies installed (`npm install`)
- [ ] Test passed (`npm test`)
- [ ] Server running (`npm run dev`)
- [ ] Bolna webhook configured
- [ ] Test call completed
- [ ] Slack notification received

---

## 🎉 You're All Set!

Your Bolna-Slack Integration is now ready to send real-time notifications for all your voice AI calls!

### What Happens Now?

1. **Bolna makes a call** → Call completes
2. **Bolna sends webhook** → Your server receives it
3. **Server fetches details** → From Bolna API
4. **Server sends to Slack** → Beautiful notification appears
5. **You get notified** → In real-time! 🔔

---

## 📞 Need Help?

1. Check `QUICK_REFERENCE.md` for quick fixes
2. Review `README.md` troubleshooting section
3. Check log files: `combined.log` and `error.log`
4. Verify all environment variables are set

---

**Happy integrating! 🚀**

Template Agent: `d311e737-70e6-4075-bef6-c0ef3a7026b4`
