# 🎓 CodeMentor - AI-Powered Coding Learning Platform

A beautiful, beginner-friendly web app that helps students learn coding concepts using AI and real-world examples.

## ✨ Features

- 🌟 **Simple & Clean UI** - Minimal, attractive design perfect for beginners
- 💬 **Chat-based Learning** - Interactive conversations like ChatGPT
- 🌍 **Real-world Examples** - Concepts explained with everyday analogies
- 🔐 **Google OAuth** - Secure authentication with Google accounts
- 🎨 **Beautiful Design** - Soft colors, rounded corners, and friendly aesthetics
- 📱 **Responsive** - Works on desktop, tablet, and mobile

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **NextAuth.js** - Google authentication

### Backend (Coming in next steps)
- **Python** - Backend API
- **FastAPI** - Modern Python web framework
- **Google Gemini API** - AI-powered responses

## 📋 Prerequisites

Before you begin, make sure you have:
- Node.js 18+ installed
- npm or yarn package manager
- A Google Cloud Console account (for OAuth)
- A code editor (VS Code recommended)

## 🚀 Frontend Setup (Current Step)

### Step 1: Install Dependencies

```bash
cd coding-tutor
npm install
```

### Step 2: Set Up Google OAuth

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable Google+ API
4. Go to "Credentials" → "Create Credentials" → "OAuth 2.0 Client ID"
5. Configure OAuth consent screen:
   - User Type: External
   - App name: CodeMentor
   - Support email: Your email
   - Authorized domains: localhost (for development)
6. Create OAuth Client ID:
   - Application type: Web application
   - Authorized JavaScript origins: `http://localhost:3000`
   - Authorized redirect URIs: `http://localhost:3000/api/auth/callback/google`
7. Copy the Client ID and Client Secret

### Step 3: Configure Environment Variables

Update the `.env.local` file with your credentials:

```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=generate-a-random-secret-here
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
BACKEND_API_URL=http://localhost:8000
```

To generate a random secret:
```bash
openssl rand -base64 32
```

### Step 4: Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser!

## 📁 Project Structure

```
coding-tutor/
├── app/
│   ├── api/
│   │   ├── auth/[...nextauth]/    # NextAuth configuration
│   │   ├── chat/                   # Chat API endpoint
│   │   └── user/                   # User API endpoints
│   ├── chat/                       # Chat page
│   ├── profile/                    # Profile page
│   ├── globals.css                 # Global styles
│   ├── layout.tsx                  # Root layout
│   └── page.tsx                    # Landing page
├── components/
│   └── AuthProvider.tsx            # Session provider
├── public/                         # Static assets
├── .env.local                      # Environment variables
├── next.config.js                  # Next.js config
├── tailwind.config.js              # Tailwind config
└── package.json
```

## 🎨 Design System

### Color Palette
- **Primary**: Blue shades (#0ea5e9 to #0369a1)
- **Accent**: Warm yellows (#fbbf24 to #f59e0b)
- **Success**: Green (#10b981)
- **Background**: Light gray (#fafbfc)

### Typography
- **Font Family**: Inter (Google Fonts)
- **Sizes**: Large, readable text for beginners

### Components
- Rounded corners (1-2rem radius)
- Soft shadows
- Smooth transitions
- Minimal animations

## 📱 Pages Overview

### 1. Landing Page (`/`)
- App branding
- One-line description
- Google OAuth button
- Feature highlights

### 2. Chat Page (`/chat`)
- Real-time AI conversation
- Clean message interface
- Quick action buttons
- User-friendly input

### 3. Profile Page (`/profile`)
- User information
- API key management
- Learning history
- Progress stats

## 🔜 Next Steps

### Backend Development (Python)

1. **Set up FastAPI backend**
   - Create Python virtual environment
   - Install FastAPI, Uvicorn
   - Set up Google Gemini API integration

2. **API Endpoints to create:**
   - `POST /api/chat` - Handle chat messages
   - `POST /api/user/api-key` - Save user's Gemini API key
   - `GET /api/user/history` - Fetch learning history

3. **Database Setup:**
   - PostgreSQL or MongoDB
   - User table
   - Conversation history table
   - API keys (encrypted)

4. **Gemini API Integration:**
   - Use user's own API key
   - Format prompts for coding education
   - Handle responses with real-world examples

## 🔒 Security Notes

- User API keys should be encrypted in database
- Use environment variables for all secrets
- Implement rate limiting on backend
- Validate all user inputs
- Use HTTPS in production

## 🎯 User Flow

1. User lands on homepage
2. Clicks "Continue with Google"
3. Authenticates with Google OAuth
4. Redirected to chat page
5. (First time) Prompted to add Gemini API key
6. Starts asking coding questions
7. Receives AI responses with real-world examples
8. Can view learning history in profile

## 🐛 Troubleshooting

### OAuth Issues
- Verify redirect URIs match exactly
- Check Google Cloud Console credentials
- Ensure OAuth consent screen is configured

### Build Errors
- Delete `.next` folder and `node_modules`
- Run `npm install` again
- Check Node.js version (18+)

### API Connection
- Ensure backend is running on correct port
- Check BACKEND_API_URL in .env.local
- Verify CORS settings in backend

## 📝 Development Tips

- Use `npm run dev` for hot reload
- Check browser console for errors
- Use React DevTools for debugging
- Test responsive design in browser DevTools

## 🤝 Contributing

This is a learning project! Feel free to:
- Add new features
- Improve the UI
- Fix bugs
- Enhance documentation

## 📄 License

MIT License - Feel free to use for learning!

## 🎓 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [NextAuth.js Guide](https://next-auth.js.org/)
- [Google Gemini API](https://ai.google.dev/)

---

**Ready for the next step?** Let's build the Python backend! 🚀
