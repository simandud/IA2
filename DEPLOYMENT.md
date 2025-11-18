# Deployment Guide - Immersive 3D Platform

This guide will help you deploy the Immersive 3D Platform to production.

## Prerequisites

- Node.js 18+ installed
- MongoDB Atlas account or MongoDB server
- Google Gemini API key
- Hosting accounts (Vercel/Netlify for frontend, Heroku/Railway for backend)

## Environment Setup

### Backend Environment Variables

Create a `.env` file in the `backend` directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_jwt_key_min_32_characters
GEMINI_API_KEY=your_google_gemini_api_key
CLIENT_URL=https://your-frontend-domain.com
NODE_ENV=production
```

### Frontend Environment Variables

Create a `.env` file in the `frontend` directory:

```env
VITE_API_URL=https://your-backend-domain.com
VITE_SOCKET_URL=https://your-backend-domain.com
```

## Backend Deployment

### Option 1: Heroku

1. Install Heroku CLI
2. Login to Heroku:
   ```bash
   heroku login
   ```

3. Create a new Heroku app:
   ```bash
   cd backend
   heroku create your-app-name
   ```

4. Add MongoDB Atlas:
   ```bash
   heroku addons:create mongolab:sandbox
   ```

5. Set environment variables:
   ```bash
   heroku config:set JWT_SECRET=your_jwt_secret
   heroku config:set GEMINI_API_KEY=your_gemini_key
   heroku config:set CLIENT_URL=https://your-frontend.vercel.app
   heroku config:set NODE_ENV=production
   ```

6. Deploy:
   ```bash
   git push heroku main
   ```

### Option 2: Railway

1. Visit [railway.app](https://railway.app)
2. Connect your GitHub repository
3. Select the `backend` folder as the root
4. Add environment variables in Railway dashboard
5. Deploy automatically on push

### Option 3: DigitalOcean App Platform

1. Create a new app on DigitalOcean
2. Connect your GitHub repository
3. Set build command: `npm install && npm start`
4. Add environment variables
5. Deploy

## Frontend Deployment

### Option 1: Vercel

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   cd frontend
   vercel
   ```

3. Set environment variables in Vercel dashboard:
   - `VITE_API_URL`: Your backend URL
   - `VITE_SOCKET_URL`: Your backend URL

4. Deploy to production:
   ```bash
   vercel --prod
   ```

### Option 2: Netlify

1. Install Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```

2. Build the project:
   ```bash
   cd frontend
   npm run build
   ```

3. Deploy:
   ```bash
   netlify deploy --prod --dir=dist
   ```

4. Set environment variables in Netlify dashboard

## MongoDB Setup

### MongoDB Atlas (Recommended)

1. Create account at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster (Free tier available)
3. Create a database user
4. Whitelist your IP or allow from anywhere (0.0.0.0/0) for production
5. Get connection string and add to environment variables

## Google Gemini API Setup

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Add the API key to your environment variables

## Post-Deployment Checklist

- [ ] Backend is running and accessible
- [ ] Frontend is deployed and can connect to backend
- [ ] MongoDB connection is working
- [ ] Socket.io real-time features work
- [ ] Google Gemini AI chatbot responds
- [ ] All environment variables are set
- [ ] CORS is properly configured
- [ ] SSL certificates are enabled (HTTPS)
- [ ] Error logging is set up
- [ ] Backup strategy is in place

## Monitoring

### Recommended Tools

- **Backend**: Use Railway/Heroku logs or set up Sentry
- **Frontend**: Vercel Analytics or Google Analytics
- **Database**: MongoDB Atlas monitoring
- **Uptime**: UptimeRobot or Pingdom

## Scaling Considerations

### Backend Scaling

- Enable auto-scaling on hosting platform
- Use Redis for session management (optional)
- Implement rate limiting
- Use CDN for static assets

### Database Scaling

- Enable MongoDB sharding if needed
- Set up read replicas
- Implement database indexing
- Regular backups

### Frontend Optimization

- Enable Vercel/Netlify Edge caching
- Lazy load components
- Optimize images
- Use CDN for 3D models

## Security

- [ ] Enable HTTPS everywhere
- [ ] Set secure headers (CORS, CSP, etc.)
- [ ] Implement rate limiting
- [ ] Regular security audits
- [ ] Keep dependencies updated
- [ ] Use environment variables for secrets
- [ ] Implement input validation
- [ ] Enable MongoDB authentication

## CI/CD Setup

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Heroku
        uses: akhileshns/heroku-deploy@v3.12.12
        with:
          heroku_api_key: ${{secrets.HEROKU_API_KEY}}
          heroku_app_name: "your-app-name"
          heroku_email: "your-email@example.com"
          appdir: "backend"

  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID}}
          vercel-project-id: ${{ secrets.PROJECT_ID}}
          working-directory: ./frontend
```

## Troubleshooting

### Common Issues

**Issue**: CORS errors
- **Solution**: Ensure `CLIENT_URL` is correctly set in backend environment

**Issue**: Socket.io not connecting
- **Solution**: Check that `VITE_SOCKET_URL` matches backend URL

**Issue**: 3D models not loading
- **Solution**: Ensure proper MIME types are served by hosting platform

**Issue**: MongoDB connection timeout
- **Solution**: Check IP whitelist and connection string

## Support

For issues and questions:
- Check the main README.md
- Review logs on hosting platform
- Check MongoDB Atlas logs
- Test API endpoints individually

## Backup Strategy

1. Enable MongoDB Atlas automatic backups
2. Export environment variables regularly
3. Keep deployment scripts in version control
4. Document all configuration changes

## Performance Monitoring

- Set up Google Analytics for frontend
- Monitor API response times
- Track MongoDB query performance
- Monitor server resource usage
- Set up alerts for downtime

---

**Next Steps**: After deployment, test all features thoroughly and monitor logs for any issues.
