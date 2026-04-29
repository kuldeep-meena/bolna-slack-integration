# Deployment Guide

This guide covers deploying the Bolna-Slack Integration to various hosting platforms.

## Prerequisites

- Git repository with your code
- Environment variables ready (BOLNA_API_KEY, SLACK_WEBHOOK_URL)
- Tested locally with ngrok

---

## Heroku Deployment

### Step 1: Install Heroku CLI

Download from [Heroku CLI](https://devcenter.heroku.com/articles/heroku-cli)

### Step 2: Login and Create App

```bash
heroku login
heroku create bolna-slack-integration
```

### Step 3: Set Environment Variables

```bash
heroku config:set BOLNA_API_KEY=sa-your-api-key
heroku config:set SLACK_WEBHOOK_URL=https://hooks.slack.com/services/YOUR/WEBHOOK/URL
heroku config:set NODE_ENV=production
```

### Step 4: Create Procfile

Create `Procfile` in root directory:
```
web: node src/index.js
```

### Step 5: Deploy

```bash
git add .
git commit -m "Deploy to Heroku"
git push heroku main
```

### Step 6: Verify

```bash
heroku logs --tail
heroku open
```

Your webhook URL: `https://your-app-name.herokuapp.com/webhook/bolna`

---

## Railway Deployment

### Step 1: Connect Repository

1. Go to [Railway](https://railway.app)
2. Click "New Project"
3. Select "Deploy from GitHub repo"
4. Choose your repository

### Step 2: Configure Environment Variables

In Railway dashboard:
- Add `BOLNA_API_KEY`
- Add `SLACK_WEBHOOK_URL`
- Add `NODE_ENV=production`

### Step 3: Deploy

Railway automatically deploys on push to main branch.

### Step 4: Get URL

Copy the generated URL from Railway dashboard.

Your webhook URL: `https://your-app.railway.app/webhook/bolna`

---

## Render Deployment

### Step 1: Create Web Service

1. Go to [Render](https://render.com)
2. Click "New +" → "Web Service"
3. Connect your Git repository

### Step 2: Configure Service

- **Name**: bolna-slack-integration
- **Environment**: Node
- **Build Command**: `npm install`
- **Start Command**: `npm start`

### Step 3: Add Environment Variables

In Render dashboard, add:
- `BOLNA_API_KEY`
- `SLACK_WEBHOOK_URL`
- `NODE_ENV=production`

### Step 4: Deploy

Click "Create Web Service"

Your webhook URL: `https://bolna-slack-integration.onrender.com/webhook/bolna`

---

## AWS Lambda + API Gateway

### Step 1: Install Serverless Framework

```bash
npm install -g serverless
```

### Step 2: Create serverless.yml

```yaml
service: bolna-slack-integration

provider:
  name: aws
  runtime: nodejs18.x
  region: us-east-1
  environment:
    BOLNA_API_KEY: ${env:BOLNA_API_KEY}
    SLACK_WEBHOOK_URL: ${env:SLACK_WEBHOOK_URL}
    NODE_ENV: production

functions:
  webhook:
    handler: src/lambda.handler
    events:
      - http:
          path: webhook/bolna
          method: post
          cors: true
```

### Step 3: Create Lambda Handler

Create `src/lambda.js`:
```javascript
const serverless = require('serverless-http');
const app = require('./index');

module.exports.handler = serverless(app);
```

### Step 4: Deploy

```bash
serverless deploy
```

---

## Docker Deployment

### Step 1: Create Dockerfile

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci --only=production

COPY . .

EXPOSE 3000

CMD ["npm", "start"]
```

### Step 2: Create .dockerignore

```
node_modules
.env
.git
*.log
.vscode
.idea
```

### Step 3: Build Image

```bash
docker build -t bolna-slack-integration .
```

### Step 4: Run Container

```bash
docker run -d \
  -p 3000:3000 \
  -e BOLNA_API_KEY=your-key \
  -e SLACK_WEBHOOK_URL=your-webhook-url \
  -e NODE_ENV=production \
  --name bolna-slack \
  bolna-slack-integration
```

### Step 5: Deploy to Docker Hub (Optional)

```bash
docker tag bolna-slack-integration yourusername/bolna-slack-integration
docker push yourusername/bolna-slack-integration
```

---

## DigitalOcean App Platform

### Step 1: Create App

1. Go to [DigitalOcean](https://cloud.digitalocean.com/apps)
2. Click "Create App"
3. Connect your GitHub repository

### Step 2: Configure

- **Type**: Web Service
- **Run Command**: `npm start`
- **HTTP Port**: 3000

### Step 3: Add Environment Variables

Add in App Platform dashboard:
- `BOLNA_API_KEY`
- `SLACK_WEBHOOK_URL`
- `NODE_ENV=production`

### Step 4: Deploy

Click "Create Resources"

---

## Google Cloud Run

### Step 1: Install gcloud CLI

Download from [Google Cloud SDK](https://cloud.google.com/sdk/docs/install)

### Step 2: Build Container

```bash
gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/bolna-slack-integration
```

### Step 3: Deploy

```bash
gcloud run deploy bolna-slack-integration \
  --image gcr.io/YOUR_PROJECT_ID/bolna-slack-integration \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars BOLNA_API_KEY=your-key,SLACK_WEBHOOK_URL=your-webhook-url,NODE_ENV=production
```

---

## Post-Deployment Steps

### 1. Update Bolna Webhook URL

1. Log in to [Bolna Dashboard](https://platform.bolna.ai)
2. Navigate to your agent
3. Go to Analytics Tab
4. Update webhook URL to your production URL
5. Ensure IP `13.203.39.153` is whitelisted
6. Save configuration

### 2. Test Production Deployment

```bash
curl https://your-production-url.com/health
```

Expected response:
```json
{
  "status": "healthy",
  "timestamp": "2026-04-28T19:30:00.000Z"
}
```

### 3. Make Test Call

1. Make a test call using your Bolna agent
2. Check Slack channel for notification
3. Review application logs

### 4. Monitor Logs

- **Heroku**: `heroku logs --tail`
- **Railway**: View in dashboard
- **Render**: View in dashboard
- **AWS**: CloudWatch Logs
- **Docker**: `docker logs bolna-slack`

---

## Troubleshooting Deployment

### Port Issues

Ensure your app uses `process.env.PORT`:
```javascript
const port = process.env.PORT || 3000;
```

### Environment Variables Not Loading

- Verify variables are set in platform dashboard
- Check for typos in variable names
- Restart the service after adding variables

### Build Failures

- Check Node.js version compatibility
- Ensure all dependencies are in `package.json`
- Review build logs for specific errors

### Webhook Not Reachable

- Verify URL is publicly accessible
- Check firewall/security group settings
- Ensure HTTPS is enabled (required by Bolna)
- Test with `curl` or Postman

---

## Security Checklist

- [ ] HTTPS enabled
- [ ] Environment variables properly set
- [ ] `.env` file not committed
- [ ] API keys rotated if exposed
- [ ] Logs don't contain sensitive data
- [ ] IP whitelisting configured (if supported)
- [ ] Rate limiting enabled (if needed)

---

## Cost Considerations

### Free Tiers Available:

- **Heroku**: 550-1000 dyno hours/month (with credit card)
- **Railway**: $5 free credit/month
- **Render**: 750 hours/month for free tier
- **Google Cloud Run**: 2 million requests/month free
- **AWS Lambda**: 1 million requests/month free

### Recommended for Production:

- **Railway**: $5-10/month for small-medium traffic
- **Render**: $7/month for starter plan
- **Heroku**: $7/month for hobby dyno
- **DigitalOcean**: $5/month for basic droplet

---

## Scaling Considerations

For high-volume deployments:

1. **Use a queue**: Redis/RabbitMQ for webhook processing
2. **Enable auto-scaling**: Configure based on CPU/memory
3. **Add monitoring**: Use Datadog, New Relic, or similar
4. **Implement caching**: Cache agent data if needed
5. **Database**: Store processed execution IDs to prevent duplicates

---

**Choose the platform that best fits your needs and budget!**
