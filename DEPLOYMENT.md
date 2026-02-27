# 🚀 RecipeHub Deployment Guide

This guide covers deploying the RecipeHub application to production.

## 📋 Deployment Options

### Option 1: Docker & Docker Compose (Recommended for Learning)

Perfect for local deployment and testing. Requires Docker and Docker Compose.

#### Prerequisites
- Docker Desktop installed
- Docker Compose installed

#### Steps

1. Clone/download the project
2. Navigate to project root:
```bash
cd recipe
```

3. Build and start all services:
```bash
docker-compose up --build
```

4. Access the application:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - MongoDB: localhost:27017

5. Stop services:
```bash
docker-compose down
```

#### Benefits
- All services in one command
- Automatic networking
- Persistent MongoDB data
- Easy to stop and restart

---

### Option 2: Vercel (Recommended for Production)

Vercel is the company behind Next.js and offers excellent support.

#### Deploy Frontend

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your GitHub repository
5. Set environment variables in Vercel dashboard:
   ```
   NEXT_PUBLIC_API_URL=https://your-backend-api.com/api
   ```
6. Deploy!

#### Deploy Backend to Railway or Render

**Using Railway:**
1. Go to [railway.app](https://railway.app)
2. Create account and new project
3. Add MongoDB plugin
4. Connect GitHub repository
5. Set environment variables:
   ```
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_secret_key
   NODE_ENV=production
   ```
6. Deploy

**Using Render:**
1. Go to [render.com](https://render.com)
2. Create account
3. New Web Service → Connect repository
4. Set environment variables
5. Deploy

#### Benefits
- Automatic deployments on push
- CDN for frontend
- Free SSL/HTTPS
- Easy scaling
- Built-in monitoring

---

### Option 3: Traditional VPS (AWS, DigitalOcean, Linode)

For maximum control and best performance.

#### DigitalOcean App Platform (Easiest)

1. Create DigitalOcean account
2. Create App Platform project
3. Upload `docker-compose.yml`
4. Set environment variables
5. Deploy

#### DigitalOcean Droplets

1. Create Ubuntu 20.04 LTS droplet
2. SSH into server:
```bash
ssh root@your_server_ip
```

3. Install dependencies:
```bash
# Update system
apt update && apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install MongoDB
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | tee /etc/apt/sources.list.d/mongodb-org-6.0.list
apt-get update
apt-get install -y mongodb-org
systemctl enable mongod
systemctl start mongod

# Install Nginx
apt-get install -y nginx

# Install PM2
npm install -g pm2
```

4. Clone and setup project:
```bash
git clone https://github.com/yourusername/recipe.git
cd recipe

# Setup backend
cd backend
npm install
pm2 start server.js --name recipe-backend
pm2 startup
pm2 save

# Setup frontend
cd ../frontend
npm install
npm run build
pm2 start npm --name recipe-frontend -- start
pm2 save
```

5. Configure Nginx:
```bash
# Backup original
sudo cp /etc/nginx/sites-available/default /etc/nginx/sites-available/default.backup

# Edit Nginx config
sudo nano /etc/nginx/sites-available/default
```

Add this configuration:
```nginx
upstream backend {
    server localhost:5000;
}

upstream frontend {
    server localhost:3000;
}

server {
    listen 80 default_server;
    listen [::]:80 default_server;

    server_name _;

    # Frontend
    location / {
        proxy_pass http://frontend;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    # API
    location /api {
        proxy_pass http://backend;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

6. Enable and test Nginx:
```bash
sudo nginx -t
sudo systemctl enable nginx
sudo systemctl restart nginx
```

7. Setup SSL with Let's Encrypt:
```bash
apt-get install -y certbot python3-certbot-nginx
certbot certonly --nginx -d yourdomain.com
```

---

### Option 4: AWS (Advanced)

#### Using EC2 + RDS + ALB

1. Create EC2 instance (Ubuntu 20.04)
2. Create RDS MongoDB instance
3. Create Application Load Balancer
4. Configure security groups
5. Deploy using Docker or traditional method
6. Setup Route53 for DNS
7. Configure Cloudfront for CDN

#### Using AWS Amplify + Lambda

1. Connect GitHub to AWS Amplify
2. Frontend deploys automatically
3. Use Lambda for serverless backend
4. Configure API Gateway
5. Use DynamoDB or RDS with MongoDB

---

## 🔐 Pre-Deployment Checklist

- [ ] Change `JWT_SECRET` to a strong random string
- [ ] Set `NODE_ENV=production` in backend
- [ ] Set up MongoDB Atlas or secure MongoDB instance
- [ ] Configure CORS to allow only your domain
- [ ] Set up HTTPS/SSL certificates
- [ ] Configure environment variables on hosting platform
- [ ] Update `NEXT_PUBLIC_API_URL` to production API URL
- [ ] Test login and recipe creation
- [ ] Set up error logging/monitoring
- [ ] Configure backups for MongoDB
- [ ] Set up monitoring/alerts

---

## 📊 Monitoring & Maintenance

### Logging

Monitor application logs:
- Vercel: Built-in logs
- Railway/Render: Dashboard logs
- VPS: Check MongoDB and application logs

### Performance Monitoring

Add monitoring tools:
- MongoDB Atlas Charts for database metrics
- Sentry for error tracking
- New Relic for performance monitoring

### Backups

Ensure regular backups:
- MongoDB Atlas auto-backups
- VPS: Automated snapshots
- Implement backup-to-S3 strategy

### Updates

Keep dependencies updated:
```bash
npm update
npm audit fix
```

---

## 🔗 Useful Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Railway Documentation](https://railway.app/docs)
- [Render Documentation](https://render.com/docs)
- [DigitalOcean Docs](https://docs.digitalocean.com)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- [AWS Documentation](https://aws.amazon.com/documentation)

---

## 💡 Quick Deployment Links

### Free Options
- **Frontend**: Vercel (free tier)
- **Backend**: Railway (free tier)
- **Database**: MongoDB Atlas (free tier)
- **Total Cost**: $0/month

### Cheap Options
- **Frontend**: Vercel ($20/month)
- **Backend**: Railway ($5/month)
- **Database**: MongoDB Atlas ($57/month)
- **Total Cost**: ~$82/month

### Production Options
- **Frontend**: Vercel Enterprise
- **Backend**: AWS EC2 + RDS ($50-200/month)
- **Database**: MongoDB Atlas M10 ($57/month)
- **Total Cost**: $100-300+/month

---

## 📞 Support

Having trouble deploying? 
- Check application logs
- Verify environment variables
- Ensure all ports are open
- Check database connections
- Review firewall rules

Happy deploying! 🚀
