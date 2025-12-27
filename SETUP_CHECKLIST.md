# 📋 Setup Checklist for CodeMentor

## ✅ Pre-Development Checklist

### 1. Install Node.js
- [ ] Download and install Node.js 18+ from nodejs.org
- [ ] Verify: `node --version` (should show v18 or higher)
- [ ] Verify: `npm --version`

### 2. Install Code Editor
- [ ] Install VS Code or your preferred editor
- [ ] Install extensions: ES7+ React/Redux, Tailwind CSS IntelliSense

## ✅ Google Cloud Setup

### 3. Create Google Cloud Project
- [ ] Go to https://console.cloud.google.com/
- [ ] Create new project: "CodeMentor"
- [ ] Note down Project ID

### 4. Enable APIs
- [ ] Search for "Google+ API" and enable it
- [ ] Search for "Google OAuth2 API" and enable it

### 5. Configure OAuth Consent Screen
- [ ] Go to "APIs & Services" → "OAuth consent screen"
- [ ] Select "External" user type
- [ ] Fill in:
  - [ ] App name: CodeMentor
  - [ ] User support email: your-email@gmail.com
  - [ ] Developer contact: your-email@gmail.com
- [ ] Save and continue through all steps

### 6. Create OAuth Credentials
- [ ] Go to "Credentials" → "Create Credentials" → "OAuth 2.0 Client ID"
- [ ] Application type: Web application
- [ ] Name: CodeMentor Web Client
- [ ] Authorized JavaScript origins:
  - [ ] http://localhost:3000
- [ ] Authorized redirect URIs:
  - [ ] http://localhost:3000/api/auth/callback/google
- [ ] Click "Create"
- [ ] Copy Client ID: ________________________________
- [ ] Copy Client Secret: ________________________________

## ✅ Frontend Setup

### 7. Install Dependencies
```bash
cd coding-tutor
npm install
```
- [ ] Dependencies installed successfully
- [ ] No error messages

### 8. Configure Environment
- [ ] Open `.env.local` file
- [ ] Add your Google Client ID
- [ ] Add your Google Client Secret
- [ ] Generate NextAuth Secret: `openssl rand -base64 32`
- [ ] Add NextAuth Secret to `.env.local`

### 9. Run Development Server
```bash
npm run dev
```
- [ ] Server starts without errors
- [ ] Open http://localhost:3000
- [ ] Landing page loads correctly

### 10. Test Authentication
- [ ] Click "Continue with Google"
- [ ] Google sign-in popup appears
- [ ] Successfully authenticate
- [ ] Redirected to /chat page
- [ ] Profile picture shows in navigation

## ✅ Next Steps (Backend)

### 11. Get Gemini API Key
- [ ] Go to https://makersuite.google.com/app/apikey
- [ ] Create API key
- [ ] Test API key in profile page

### 12. Python Backend Setup (Coming Next)
- [ ] Install Python 3.9+
- [ ] Set up virtual environment
- [ ] Install FastAPI
- [ ] Configure Gemini API
- [ ] Connect to frontend

## 🎯 Testing Checklist

### Frontend Features
- [ ] Landing page displays correctly
- [ ] Google OAuth works
- [ ] Chat page loads after login
- [ ] Can send messages (mock response)
- [ ] Profile page shows user info
- [ ] Logout works correctly
- [ ] Responsive on mobile

## 🐛 Common Issues & Solutions

### Issue: OAuth Error "redirect_uri_mismatch"
**Solution:** Check that redirect URI in Google Cloud Console exactly matches:
`http://localhost:3000/api/auth/callback/google`

### Issue: "NEXTAUTH_SECRET" error
**Solution:** Make sure you've generated and added a secret to `.env.local`

### Issue: Page won't load
**Solution:** 
1. Check terminal for errors
2. Try deleting `.next` folder
3. Run `npm install` again
4. Restart dev server

### Issue: Styles not working
**Solution:**
1. Check if Tailwind is configured correctly
2. Restart dev server
3. Clear browser cache

## 📞 Need Help?

- Check the README.md for detailed instructions
- Review Next.js documentation
- Check browser console for errors
- Review terminal output for error messages

---

**When everything is checked, you're ready to code! 🚀**
