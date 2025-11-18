# Setup Guide - Immersive 3D Platform

Quick start guide to get the application running locally.

## Prerequisites

Ensure you have the following installed:

- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- **MongoDB**: v6.0 or higher (or MongoDB Atlas account)
- **Git**: Latest version

## Quick Start (5 minutes)

### 1. Clone the Repository

```bash
git clone <repository-url>
cd IA2
```

### 2. Install Dependencies

```bash
npm run install-all
```

This will install dependencies for both frontend and backend.

### 3. Set Up Environment Variables

#### Backend (.env)

Create `backend/.env`:

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env` and add:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/immersive3d
JWT_SECRET=your_super_secret_key_minimum_32_characters_long
GEMINI_API_KEY=your_google_gemini_api_key
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

#### Frontend (.env)

Create `frontend/.env`:

```bash
cd ../frontend
cp .env.example .env
```

Edit `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000
VITE_SOCKET_URL=http://localhost:5000
```

### 4. Start MongoDB

**Option A: Local MongoDB**
```bash
mongod
```

**Option B: MongoDB Atlas** (Recommended)
- Create account at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
- Create free cluster
- Get connection string
- Update `MONGODB_URI` in backend/.env

### 5. Get Google Gemini API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create API key
3. Add to `GEMINI_API_KEY` in backend/.env

### 6. Start the Application

From the root directory:

```bash
npm run dev
```

This starts both frontend and backend concurrently.

**Or start them separately:**

Terminal 1 (Backend):
```bash
cd backend
npm run dev
```

Terminal 2 (Frontend):
```bash
cd frontend
npm run dev
```

### 7. Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000
- **API Health Check**: http://localhost:5000/health

## Default Test Users

The application doesn't seed default users. Create accounts via:
- Register at: http://localhost:5173/register

**First user registered automatically gets admin privileges** (modify in backend if needed).

## Verify Installation

Test each feature:

1. **✓ Homepage loads with 3D animation**
   - Visit http://localhost:5173
   - Should see immersive 3D background

2. **✓ Shop page displays**
   - Visit http://localhost:5173/shop
   - Products grid should load

3. **✓ AI Chatbot works**
   - Click chatbot icon (bottom right)
   - Send a message
   - Should get AI response

4. **✓ Authentication works**
   - Register new account
   - Login with credentials
   - Access protected routes

5. **✓ Real-time messaging**
   - Create two accounts
   - Login with both (different browsers)
   - Send messages between them

## Project Structure

```
IA2/
├── backend/              # Node.js/Express backend
│   ├── src/
│   │   ├── config/      # Database config
│   │   ├── models/      # Mongoose models
│   │   ├── routes/      # API routes
│   │   ├── controllers/ # Route controllers
│   │   ├── middleware/  # Auth, upload, etc.
│   │   ├── services/    # Business logic (Gemini AI)
│   │   ├── socket/      # Socket.io handlers
│   │   └── server.js    # Entry point
│   └── package.json
│
├── frontend/            # React/Vite frontend
│   ├── src/
│   │   ├── components/  # React components
│   │   │   ├── 3D/     # Three.js components
│   │   │   ├── AI/     # AI Chatbot
│   │   │   ├── Auth/   # Login/Register
│   │   │   ├── Shop/   # E-commerce
│   │   │   └── Layout/ # Navbar, etc.
│   │   ├── pages/      # Page components
│   │   ├── store/      # Zustand state
│   │   ├── services/   # API & Socket
│   │   └── App.jsx     # Main app
│   └── package.json
│
├── README.md           # Project overview
├── SETUP.md           # This file
└── DEPLOYMENT.md      # Production deployment
```

## Development Workflow

### Running Tests

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

### Building for Production

```bash
# Frontend build
cd frontend
npm run build

# Backend (uses same files)
cd backend
npm start
```

### Linting

```bash
# Backend
cd backend
npm run lint

# Frontend
cd frontend
npm run lint
```

## Common Issues

### Issue: MongoDB Connection Failed

**Solution**:
- Ensure MongoDB is running: `mongod`
- Check connection string in `.env`
- For Atlas, verify IP whitelist

### Issue: Port Already in Use

**Solution**:
```bash
# Find process using port 5000
lsof -i :5000
# Kill it
kill -9 <PID>
```

### Issue: Gemini API Not Working

**Solution**:
- Verify API key is valid
- Check you have quota remaining
- Ensure key is in `.env` file

### Issue: CORS Errors

**Solution**:
- Ensure `CLIENT_URL` in backend/.env matches frontend URL
- Check backend is running on port 5000

### Issue: 3D Models Not Loading

**Solution**:
- Check browser console for errors
- Ensure Three.js dependencies installed
- Try different browser

### Issue: Socket.io Not Connecting

**Solution**:
- Verify backend is running
- Check `VITE_SOCKET_URL` in frontend/.env
- Look at browser network tab

## Feature Flags

Some features can be toggled in the code:

**Backend** (`backend/src/server.js`):
- Enable/disable specific routes
- Adjust CORS settings
- Configure upload limits

**Frontend** (`frontend/src/App.jsx`):
- Show/hide AI chatbot
- Enable/disable 3D effects
- Adjust animation settings

## Database Seeding (Optional)

Create sample data for development:

```bash
cd backend
node scripts/seed.js  # Create this script if needed
```

## API Documentation

Once backend is running, explore API at:
- Root: http://localhost:5000
- Health: http://localhost:5000/health

### Main Endpoints

- **Auth**: `/api/auth/*`
- **Products**: `/api/products/*`
- **Orders**: `/api/orders/*`
- **Posts**: `/api/posts/*`
- **Tasks**: `/api/tasks/*`
- **AI**: `/api/ai/*`

See README.md for full endpoint list.

## Contributing

1. Create feature branch: `git checkout -b feature-name`
2. Make changes
3. Test thoroughly
4. Commit: `git commit -m "Add feature"`
5. Push: `git push origin feature-name`
6. Create Pull Request

## Getting Help

- **Documentation**: See README.md and DEPLOYMENT.md
- **Issues**: Check GitHub issues
- **API Errors**: Check backend console logs
- **Frontend Errors**: Check browser console

## Next Steps

After setup:

1. Create admin account
2. Add some products via admin panel
3. Test all features
4. Customize branding/styling
5. Deploy to production (see DEPLOYMENT.md)

---

**Setup Complete!** 🎉 Start building your immersive 3D platform!
