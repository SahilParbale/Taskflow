# MongoDB Setup Guide for TaskFlow

## Quick Setup Options

### Option 1: Start MongoDB Service (Recommended - Requires Admin)

1. **Open PowerShell as Administrator**
   - Right-click on PowerShell
   - Select "Run as Administrator"

2. **Start MongoDB Service**
   ```powershell
   net start MongoDB
   ```

3. **Verify MongoDB is Running**
   ```powershell
   sc query MongoDB
   ```

### Option 2: Add MongoDB to PATH and Run Manually

1. **Find MongoDB Installation Directory**
   - Default location: `C:\Program Files\MongoDB\Server\8.0\bin`
   - Or search for "mongod.exe" in File Explorer

2. **Add to System PATH**
   - Open System Properties → Advanced → Environment Variables
   - Under "System variables", find "Path"
   - Click "Edit" → "New"
   - Add: `C:\Program Files\MongoDB\Server\8.0\bin`
   - Click OK on all dialogs

3. **Create Data Directory**
   ```powershell
   mkdir C:\data\db
   ```

4. **Start MongoDB**
   ```powershell
   mongod --dbpath C:\data\db
   ```

### Option 3: Use MongoDB Atlas (Cloud - No Local Install Needed)

1. **Create Free Account**
   - Go to https://www.mongodb.com/cloud/atlas
   - Sign up for free tier

2. **Create Cluster**
   - Click "Build a Database"
   - Select "Free" tier (M0)
   - Choose a cloud provider and region
   - Click "Create Cluster"

3. **Configure Access**
   - Create database user (username + password)
   - Add IP address (0.0.0.0/0 for development)

4. **Get Connection String**
   - Click "Connect" on your cluster
   - Select "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database password

5. **Update Backend .env File**
   ```env
   PORT=5000
   MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/task-tracker?retryWrites=true&w=majority
   NODE_ENV=development
   ```

## After MongoDB is Running

1. **Start Backend Server**
   ```bash
   cd backend
   npm start
   ```
   Should see: "MongoDB Connected" and "Server running on port 5000"

2. **Frontend is Already Running**
   - Should be on http://localhost:5173
   - Refresh the page if needed

3. **Test the Application**
   - Create tasks via voice input
   - Create tasks manually
   - Edit and delete tasks
   - Use search and filters

## Troubleshooting

### "Access Denied" Error
- Run PowerShell as Administrator
- Or use MongoDB Atlas (cloud option)

### "mongod not recognized"
- MongoDB not in PATH
- Use full path: `"C:\Program Files\MongoDB\Server\8.0\bin\mongod.exe" --dbpath C:\data\db`
- Or add to PATH (see Option 2)

### Connection Refused
- MongoDB service not running
- Check with: `sc query MongoDB`
- Start service or run mongod manually

### Port 27017 Already in Use
- Another MongoDB instance is running
- Stop it: `net stop MongoDB`
- Or use different port: `mongod --port 27018`

## Quick Test

Once MongoDB is running, test the backend:

```bash
# Test health endpoint
curl http://localhost:5000/api/health

# Create a test task
curl -X POST http://localhost:5000/api/tasks -H "Content-Type: application/json" -d "{\"title\":\"Test Task\",\"priority\":\"High\"}"

# Get all tasks
curl http://localhost:5000/api/tasks
```

---

**Need Help?** Check the main README.md for more details or contact support.
