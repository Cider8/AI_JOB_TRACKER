# MongoDB Setup Guide

## Getting a Free MongoDB Atlas Connection

1. **Create Account**
   - Go to https://www.mongodb.com/cloud/atlas
   - Sign up with email or Google

2. **Create a Cluster**
   - Click "Create a Deployment"
   - Choose "Free" tier (M0)
   - Select your region
   - Click "Create"
   - Wait 5-10 minutes for the cluster to be ready

3. **Get Connection String**
   - Click "Connect" button
   - Select "Drivers"
   - Choose "Node.js" version "4.x or later"
   - Copy the connection string (looks like below)

4. **Update server/.env**
   - Replace the MONGO_URI line with your connection string
   - The string format: `mongodb+srv://USERNAME:PASSWORD@cluster0.xxxxx.mongodb.net/database-name`
   
   Example:
   ```
   MONGO_URI=mongodb+srv://myuser:mypassword123@cluster0.abc123.mongodb.net/ai-job-tracker
   JWT_SECRET=dev-change-this-to-a-long-random-string
   NODE_ENV=development
   CLIENT_URL=http://localhost:5173
   ```

5. **Important Notes**
   - URL-encode special characters in your password (e.g., @ becomes %40)
   - Don't use special characters like $, &, % in password for simpler setup
   - The database name (ai-job-tracker) will be created automatically

6. **Restart Server**
   Once updated, the server will automatically restart with nodemon and connect successfully.

## Need Help?
- MongoDB Atlas docs: https://docs.atlas.mongodb.com/
- Connection troubleshooting: https://docs.mongodb.com/drivers/node/
