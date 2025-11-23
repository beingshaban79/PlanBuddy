# PlanBuddy - AI-Powered Task Planning App

A React Native Expo app that transforms user goals into structured, actionable task plans using Google's Gemini AI.

## 🎯 Features

- **Goal to Plan**: Convert any goal into a structured task plan with AI
- **Task Management**: View tasks with title, due date, priority, notes, and emoji
- **Task Completion**: Mark tasks as complete/incomplete with visual feedback
- **Priority Filtering**: Filter tasks by priority (High/Medium/Low)
- **Local Persistence**: Plans and completion states persist across app launches
- **Clean UI**: Modern, intuitive interface with smooth animations
- **Error Handling**: Robust error handling with user-friendly messages
- **Loading States**: Clear feedback during API calls

## 📋 Project Structure

```
PlanBuddy-New/
├── server/                 # Node.js/Express backend
│   ├── src/
│   │   └── index.ts       # Main server with Gemini API integration
│   ├── .env               # Environment variables (Gemini API key)
│   ├── package.json
│   └── tsconfig.json
│
└── app/                    # React Native Expo frontend
    ├── src/
    │   ├── types.ts       # TypeScript interfaces
    │   ├── api.ts         # API client
    │   ├── storage.ts     # AsyncStorage persistence
    │   ├── PlanContext.tsx # React Context for state management
    │   └── screens/
    │       ├── CreatePlanScreen.tsx
    │       └── PlanScreen.tsx
    ├── app/
    │   └── _layout.tsx    # Navigation setup
    ├── .env               # Environment variables (API URL)
    ├── app.json           # Expo configuration
    └── package.json
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Expo CLI: `npm install -g expo-cli`
- iOS Simulator (Mac) or Android Emulator

### Backend Setup

1. Navigate to server directory:
```bash
cd /Users/hf/Desktop/PlanBuddy-New/server
```

2. Install dependencies:
```bash
npm install
```

3. The `.env` file is already configured with the Gemini API key. Start the server:
```bash
npm run dev
```

The backend will listen on `http://localhost:8787`

### Frontend Setup

1. In a new terminal, navigate to app directory:
```bash
cd /Users/hf/Desktop/PlanBuddy-New/app
```

2. Install dependencies (already done, but if needed):
```bash
npm install
```

3. Start the Expo app:
```bash
npm run ios
```

For Android:
```bash
npm run android
```

## 🔑 API Configuration

### Backend (Server)
- **Gemini API Key**: Already configured in `server/.env`
- **Model**: `gemini-2.0-flash`
- **Port**: 8787

### Frontend (App)
- **API Base URL**: `http://localhost:8787` (configured in `app/.env`)
- For Android emulator, use: `http://10.0.2.2:8787`

## 📱 User Flow

1. **Create Plan Screen**
   - Enter a goal (e.g., "Launch an ecommerce store")
   - Select time horizon (Today / This Week)
   - Tap "Generate Plan" to create tasks

2. **Plan Screen**
   - View all generated tasks
   - Mark tasks complete by tapping them
   - Filter by priority using filter buttons
   - Progress bar shows completion percentage
   - Tap "+ New" to create a new plan
   - Tap "Clear Plan" to delete current plan

## 💾 Data Persistence

- **Plan Storage**: Saved to AsyncStorage with key `planbuddy_plan`
- **Completion State**: Saved with key `planbuddy_completed_tasks`
- **Auto-load**: Data loads automatically on app launch
- **Auto-save**: Changes persist immediately

## 🏗️ Architecture

### State Management
- **React Context API** for global state
- **AsyncStorage** for local persistence
- **Custom hooks** for clean component integration

### API Integration
- **Gemini AI** for task generation
- **JSON validation** for robust error handling
- **Structured prompts** for consistent output

### UI Components
- **React Native** for cross-platform compatibility
- **Native Stack Navigator** for screen transitions
- **FlatList** for efficient task rendering
- **TouchableOpacity** for responsive interactions

## 🧪 Testing the App

### Test Scenario 1: Basic Plan Creation
1. Enter goal: "Learn React Native"
2. Select "Today"
3. Tap "Generate Plan"
4. Verify tasks appear with proper structure

### Test Scenario 2: Task Completion
1. Tap any task to mark it complete
2. Verify checkmark appears
3. Progress bar updates
4. Close and reopen app - completion state persists

### Test Scenario 3: Priority Filtering
1. Tap "High" filter button
2. Verify only high-priority tasks show
3. Tap "All" to reset

### Test Scenario 4: Persistence
1. Create a plan
2. Mark some tasks complete
3. Force close the app
4. Reopen - plan and completion state should persist

## 🛠️ Technology Stack

### Backend
- **Node.js** with TypeScript
- **Express.js** for HTTP server
- **@google/generative-ai** for Gemini API
- **CORS** for cross-origin requests

### Frontend
- **React Native** 0.81.5
- **Expo** 54.0.25
- **React Navigation** 7.1.8
- **AsyncStorage** for persistence
- **TypeScript** for type safety

## 📝 API Endpoint

### POST /plan

**Request:**
```json
{
  "goal": "string (required)",
  "horizon": "today | week"
}
```

**Response:**
```json
{
  "tasks": [
    {
      "id": "string",
      "title": "string",
      "dueDate": "YYYY-MM-DD",
      "priority": "low | medium | high",
      "notes": "string (optional)",
      "emoji": "string (optional)"
    }
  ]
}
```

## ⚙️ Configuration

### Environment Variables

**Server (.env)**
```
GEMINI_API_KEY=your_key_here
PORT=8787
```

**App (.env)**
```
EXPO_PUBLIC_API_BASE_URL=http://localhost:8787
```

## 🐛 Troubleshooting

### Backend won't start
- Verify Node.js is installed: `node --version`
- Check port 8787 is available: `lsof -i :8787`
- Ensure `.env` file exists with valid API key

### App can't connect to backend
- Verify backend is running on port 8787
- Check `EXPO_PUBLIC_API_BASE_URL` in `app/.env`
- For Android emulator, use `http://10.0.2.2:8787`
- Ensure both are on same network

### Tasks not persisting
- Check AsyncStorage is properly installed
- Verify app has storage permissions
- Check device storage space

## 📊 Performance Notes

- Task list renders efficiently with FlatList
- API calls are debounced to prevent duplicate requests
- Images and assets are optimized for mobile
- Bundle size is minimal with light dependencies

## 🎨 UI/UX Features

- **Responsive Design**: Works on all screen sizes
- **Touch Targets**: Minimum 44x44 pt for accessibility
- **Color Contrast**: WCAG AA compliant colors
- **Loading States**: Clear feedback during operations
- **Error Messages**: User-friendly error handling
- **Empty States**: Helpful guidance when no data

## 📄 Time Breakdown

- Backend setup: 60 minutes
- Frontend screens: 30 minutes
- State management & persistence: 60 minutes
- Testing & polish: 60 minutes
- Documentation & fixes: 30 minutes
- **Total**: ~4 hours

## 🚢 Deployment

### Backend
- Can be deployed to Heroku, Railway, or any Node.js hosting
- Ensure environment variables are set
- Update frontend API URL accordingly

### Frontend
- Can be built with `eas build` for iOS/Android
- Or use Expo Go for testing
- Configure app.json for production

## 📞 Support

For issues or questions, check:
1. Backend logs in terminal
2. React Native debugger
3. AsyncStorage contents via React Native Debugger
4. Network requests in browser DevTools

## 📄 License

MIT

---

**Built with ❤️ using React Native, Expo, and Gemini AI**
