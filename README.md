# AI Legal Assistant - Indian Law

A complete, production-ready AI-powered legal assistant specializing in Indian law. Built with FastAPI, React, and OpenAI GPT-4o-mini.

## Features

### ✅ Complete Authentication System
- User signup and login with JWT tokens
- Secure password hashing with bcrypt
- Protected routes and API endpoints

### ✅ Multi-Language Legal Chat
- **English**: Ask questions in English
- **Hindi**: पूछें हिंदी में
- **Marathi**: मराठीत विचारा
- Automatic language detection and response in the same language
- Real-time chat interface with typing indicators
- Auto-scroll to latest messages
- Persistent chat history

### ✅ Indian Law Coverage
- Indian Penal Code (IPC)
- Bharatiya Nyaya Sanhita (BNS)
- Criminal Procedure Code (CrPC)
- Bharatiya Nagarik Suraksha Sanhita (BNSS)
- Civil Procedure Code (CPC)
- Indian Evidence Act

### ✅ Document Analysis
- Upload legal documents (PDF, DOCX, TXT)
- AI-powered analysis from Indian law perspective
- Extracts text and provides legal insights

### ✅ Case Strength Analyzer
- Analyze case descriptions
- Get case strength score (0-100)
- Detailed reasoning based on Indian law

### ✅ Security Features
- Centralized system prompt to prevent prompt injection
- Ignores user attempts to manipulate AI behavior
- Never reveals system instructions
- All responses include legal disclaimer

## Tech Stack

### Backend
- **FastAPI** - Modern Python web framework
- **MongoDB** - Document database with Motor async driver
- **JWT** - JSON Web Token authentication
- **OpenAI GPT-4o-mini** - Via Emergent LLM integration
- **PyPDF2, python-docx** - Document processing
- **langdetect** - Language detection

### Frontend
- **React 19** - UI framework
- **Framer Motion** - Smooth animations
- **Axios** - HTTP client
- **Plain CSS** - Custom styling (no Tailwind)
- **React Router** - Navigation

## Project Structure

```
/app/
├── backend/
│   ├── server.py          # Main FastAPI application
│   ├── requirements.txt   # Python dependencies
│   └── .env              # Environment variables
├── frontend/
│   ├── src/
│   │   ├── App.js        # Main app component
│   │   ├── App.css       # Global styles
│   │   └── pages/
│   │       ├── Login.js
│   │       ├── Signup.js
│   │       └── Dashboard.js
│   ├── package.json      # Node dependencies
│   └── .env             # Frontend config
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/signup` - Create new user account
- `POST /api/login` - Login and get JWT token

### Legal Services (Protected)
- `POST /api/ask-legal-question` - Ask legal questions in any language
- `GET /api/chat-history` - Retrieve chat history
- `POST /api/analyze-document` - Upload and analyze legal documents
- `POST /api/case-strength` - Analyze case strength
- `POST /api/set-language` - Set language preference

## Environment Variables

### Backend (.env)
```
MONGO_URL="mongodb://localhost:27017"
DB_NAME="test_database"
CORS_ORIGINS="*"
EMERGENT_LLM_KEY=sk-emergent-xxxx
JWT_SECRET=your_secret_key
```

### Frontend (.env)
```
REACT_APP_BACKEND_URL=your_backend_url
```

## Installation

### Backend Setup
```bash
cd /app/backend
pip install -r requirements.txt
```

### Frontend Setup
```bash
cd /app/frontend
yarn install
```

## Running the Application

The application is already configured to run with supervisor:

```bash
# Check status
sudo supervisorctl status

# Restart services
sudo supervisorctl restart backend
sudo supervisorctl restart frontend
```

## Testing

### Manual Testing

1. **Signup/Login**: Create account and login
2. **Chat**: Ask questions in English, Hindi, or Marathi
3. **Document**: Upload PDF/DOCX/TXT for analysis
4. **Case Strength**: Analyze case descriptions
5. **History**: View past conversations

### Example Questions
- English: "What is IPC 420?"
- Hindi: "IPC 302 क्या है?"
- Marathi: "IPC 420 काय आहे?"

## Legal Disclaimer

Every AI response includes:
> "Disclaimer: This is not legal advice."

This application provides general information about Indian law but does not constitute professional legal advice.

## Security Features

1. **Prompt Injection Protection**
   - Centralized system prompt
   - Ignores user manipulation attempts
   - Never reveals instructions

2. **Authentication**
   - JWT token-based
   - Bcrypt password hashing
   - Protected API routes

3. **Error Handling**
   - Graceful error messages
   - No system information leaks
   - Fallback responses

## Design Highlights

- **Professional UI** with clean color scheme
- **Responsive Design** works on all screen sizes
- **Smooth Animations** with Framer Motion
- **Typing Indicators** for better UX
- **Auto-scroll** in chat
- **Empty States** for better guidance

## Language Support

The system automatically detects and responds in:
- **English** (default)
- **Hindi** (Devanagari script detection)
- **Marathi** (Devanagari with Marathi indicators)

## Performance

- Fast response times with GPT-4o-mini
- Efficient document processing
- Optimized MongoDB queries
- Hot reload enabled for development

## Future Enhancements

- Voice input with OpenAI Whisper (infrastructure ready)
- Text-to-speech responses
- Electron desktop app wrapper
- More document format support
- Advanced case law search
- Multi-user chat collaboration

## License

This project is built for educational and informational purposes.

## Support

For issues or questions, refer to the application logs:
- Backend: `/var/log/supervisor/backend.*.log`
- Frontend: Browser console

---

**Built with ❤️ using Emergent Platform**
