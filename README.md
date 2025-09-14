# Cheat Assist - AI-Powered Screen Assistant

A desktop widget that combines speech-to-text, screen capture, and AI analysis to help you understand what's on your screen through voice commands.

## 🚀 Features

- **🎤 Voice Input**: Hold-to-talk voice recognition using OpenAI Whisper
- **📸 Screen Capture**: Automatic screen capture with OCR text extraction
- **🤖 AI Analysis**: Intelligent explanations of screen content using GPT-4o-mini
- **🖥️ Desktop Widget**: Always-on-top, draggable desktop application
- **🌐 Web Interface**: Browser-based version accessible via URL
- **🔄 Real-time Processing**: Live transcription and AI responses

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- OpenAI API key
- macOS, Windows, or Linux

## 🛠️ Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/cheat-assist.git
   cd cheat-assist
   ```

2. **Install dependencies:**
   ```bash
   npm install
   cd desktop-app
   npm install
   cd ..
   ```

3. **Set up environment variables:**
   Create a `.env` file in the root directory:
   ```bash
   OPENAI_API_KEY=your_openai_api_key_here
   ```

## 🚀 Usage

### Desktop Widget (Recommended)

1. **Start the backend server:**
   ```bash
   node server.mjs
   ```

2. **Start the desktop widget:**
   ```bash
   cd desktop-app
   npm start
   ```

3. **Use the widget:**
   - Hold the microphone button and speak
   - Say "explain what's on my screen" for automatic screen capture
   - Drag the widget around your screen
   - The widget stays on top of other applications

### Web Interface

1. **Start the server:**
   ```bash
   node server.mjs
   ```

2. **Open your browser:**
   Navigate to `http://localhost:7070`

### Quick Start Script

Use the provided script to start everything at once:
```bash
./start-widget.sh
```

## 🎯 Voice Commands

The app automatically triggers screen capture when you say:
- "explain what's on my screen"
- "explain this page"
- "explain this code"
- "what's on my screen"
- "analyze this page"
- "help me understand this"

## 📁 Project Structure

```
cheat-assist/
├── desktop-app/           # Electron desktop application
│   ├── main.js           # Main Electron process
│   ├── index.html        # Desktop widget UI
│   └── package.json      # Desktop app dependencies
├── UI/                   # Web interface files
│   └── index.html        # Web-based UI
├── server.mjs            # Backend server (Express)
├── ocr.mjs              # Screen capture and OCR
├── index.js             # Non-streaming LLM helper
├── package.json         # Main dependencies
└── README.md            # This file
```

## 🔧 API Endpoints

- `POST /v1/transcribe` - Audio transcription
- `POST /v1/capture-screen` - Screen capture with OCR
- `POST /v1/answer/stream` - Streaming AI responses

## 🛠️ Development

### Running in Development Mode

1. **Backend development:**
   ```bash
   node server.mjs
   ```

2. **Desktop app development:**
   ```bash
   cd desktop-app
   npm run dev  # If you add a dev script
   ```

### Building for Production

```bash
cd desktop-app
npm run build
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- OpenAI for Whisper and GPT-4o-mini APIs
- Tesseract.js for OCR functionality
- Electron for desktop app framework
- Express.js for backend server

## 📞 Support

If you encounter any issues or have questions, please open an issue on GitHub.

## 🔮 Future Features

- [ ] Multi-language support
- [ ] Custom voice commands
- [ ] Screen recording capabilities
- [ ] Mobile app version
- [ ] Plugin system for custom integrations

---

**Made with ❤️ for HackMIT 2025**
