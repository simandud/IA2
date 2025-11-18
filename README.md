# Immersive 3D Platform

A cutting-edge, immersive 3D web platform for showcasing 3D printing articles with integrated e-commerce, AI-powered customer service, and social networking features for workforce management.

## Features

### 🎨 Immersive 3D Experience
- **Three.js** powered 3D product visualization
- Interactive 3D gallery for 3D printing articles
- Minimalist yet immersive design
- Smooth animations and transitions
- Mobile and desktop responsive 3D interactions

### 🛒 E-Commerce Integration
- Product catalog with 3D previews
- Shopping cart and checkout system
- Order management
- Payment integration ready
- Product search and filtering

### 🤖 AI Customer Service
- **Google Gemini AI** powered chatbot
- 24/7 intelligent customer support
- Natural language understanding
- Context-aware responses
- Multi-language support

### 👥 Social Network Features
- Employee profiles and authentication
- News feed and posts
- Like, comment, and share functionality
- Real-time messaging (Socket.io)
- File sharing capabilities
- Task management system
- Performance metrics dashboard

### 🔐 Security & Authentication
- JWT-based authentication
- Role-based access control (Admin, Manager, Employee)
- Secure password hashing with bcrypt
- HTTPS ready
- Input validation and sanitization

## Tech Stack

### Frontend
- **React 18** - UI framework
- **Three.js** - 3D graphics
- **React Three Fiber** - React renderer for Three.js
- **Drei** - Useful helpers for React Three Fiber
- **Vite** - Build tool
- **TailwindCSS** - Styling
- **Socket.io Client** - Real-time communication
- **Axios** - HTTP client
- **React Router** - Navigation
- **Zustand** - State management

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **Socket.io** - Real-time communication
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Google Gemini AI** - AI customer service
- **Multer** - File uploads
- **Express Validator** - Input validation

## Installation

### Prerequisites
- Node.js (v18 or higher)
- MongoDB
- Google Gemini API key

### Setup

1. Clone the repository:
```bash
git clone <repository-url>
cd IA2
```

2. Install all dependencies:
```bash
npm run install-all
```

3. Set up environment variables:

**Backend (.env in /backend):**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/immersive3d
JWT_SECRET=your_jwt_secret_key
GEMINI_API_KEY=your_google_gemini_api_key
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

**Frontend (.env in /frontend):**
```env
VITE_API_URL=http://localhost:5000
VITE_SOCKET_URL=http://localhost:5000
```

4. Start development servers:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`
The backend will run on `http://localhost:5000`

## Project Structure

```
IA2/
├── frontend/                 # React frontend
│   ├── public/              # Static files
│   ├── src/
│   │   ├── components/      # React components
│   │   │   ├── 3D/         # 3D components
│   │   │   ├── Auth/       # Authentication
│   │   │   ├── Chat/       # Messaging
│   │   │   ├── Shop/       # E-commerce
│   │   │   ├── Social/     # Social network
│   │   │   └── Admin/      # Admin panel
│   │   ├── pages/          # Page components
│   │   ├── hooks/          # Custom hooks
│   │   ├── store/          # State management
│   │   ├── utils/          # Utilities
│   │   ├── services/       # API services
│   │   └── App.jsx         # Main app
│   └── package.json
│
├── backend/                 # Node.js backend
│   ├── src/
│   │   ├── config/         # Configuration
│   │   ├── models/         # Database models
│   │   ├── routes/         # API routes
│   │   ├── controllers/    # Route controllers
│   │   ├── middleware/     # Custom middleware
│   │   ├── services/       # Business logic
│   │   │   └── geminiAI.js # Google AI service
│   │   ├── socket/         # Socket.io handlers
│   │   └── server.js       # Server entry
│   └── package.json
│
└── package.json            # Root package.json

```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Products (3D Articles)
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Shop
- `POST /api/cart` - Add to cart
- `GET /api/cart` - Get cart items
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user orders

### Social Features
- `POST /api/posts` - Create post
- `GET /api/posts` - Get feed
- `POST /api/posts/:id/like` - Like post
- `POST /api/posts/:id/comment` - Comment on post

### Tasks
- `GET /api/tasks` - Get tasks
- `POST /api/tasks` - Create task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

### AI Customer Service
- `POST /api/ai/chat` - Chat with AI assistant

### Messages (Real-time via Socket.io)
- `message:send` - Send message
- `message:receive` - Receive message
- `typing:start` - User typing
- `typing:stop` - User stopped typing

## Deployment

### Frontend (Vercel/Netlify)
1. Build the frontend:
```bash
cd frontend && npm run build
```

2. Deploy the `dist` folder to Vercel or Netlify

### Backend (Heroku/Railway/DigitalOcean)
1. Set environment variables in your hosting platform
2. Deploy the backend folder
3. Ensure MongoDB is accessible

### Environment Variables for Production
Update the `CLIENT_URL` and API URLs to your production domains.

## Contributing
Pull requests are welcome. For major changes, please open an issue first.

## License
MIT

## Support
For support, contact the development team or open an issue.
