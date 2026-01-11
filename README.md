# Task Manager App - React Native Tech Screen

A simple and intuitive task management application built with React Native and Expo.

## Features

- ✅ **Add Tasks**: Create new tasks with descriptions
- ✅ **Mark as Complete**: Toggle tasks between complete and incomplete states
- ✅ **Delete Tasks**: Remove tasks with confirmation dialog
- ✅ **Task Counter**: See how many tasks are remaining
- ✅ **Visual Feedback**: Intuitive UI with clear visual states for completed tasks
- ✅ **Empty State**: Friendly message when no tasks exist

## Screenshots

The app features:
- Clean, modern interface with an indigo color scheme
- Checkbox-style task completion toggle
- Strike-through text for completed tasks
- Swipe-friendly delete buttons
- Task counter showing remaining incomplete tasks

## Technology Stack

- **React Native**: Cross-platform mobile framework
- **Expo**: Development platform for rapid iteration
- **React Hooks**: useState for state management
- **React Native Components**: View, Text, TextInput, TouchableOpacity, FlatList, Alert

## Prerequisites

Before running this app, make sure you have installed:

- Node.js (v14 or newer)
- npm or yarn
- Expo Go app on your mobile device (optional, for testing on physical device)

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
# or
yarn install
```

### 2. Start the Development Server

```bash
npm start
# or
npx expo start
```

### 3. Run the App

After starting the development server, you have several options:

**Option A: Physical Device**
1. Install "Expo Go" from App Store (iOS) or Play Store (Android)
2. Scan the QR code shown in the terminal with your device's camera
3. The app will open in Expo Go

**Option B: iOS Simulator** (Mac only)
- Press `i` in the terminal to open iOS simulator

**Option C: Android Emulator**
- Press `a` in the terminal to open Android emulator
- Make sure you have Android Studio installed with an emulator configured

**Option D: Web Browser**
- Press `w` in the terminal to open in web browser

## Project Structure

```
react-native-task/
├── App.js              # Main application component
├── app.json            # Expo configuration
├── package.json        # Dependencies and scripts
├── README.md           # This file
├── index.js            # Entry point
└── assets/             # Images and other static assets
```

## How to Use the App

1. **Adding a Task**
   - Type your task description in the input field
   - Press the "+" button or hit Enter/Return on your keyboard
   - The task will appear in the list below

2. **Completing a Task**
   - Tap anywhere on the task item
   - The checkbox will be marked and the text will have a strike-through
   - Tap again to mark as incomplete

3. **Deleting a Task**
   - Tap the "×" button on the right side of any task
   - Confirm deletion in the alert dialog
   - The task will be removed from the list

4. **Task Counter**
   - The header shows how many incomplete tasks remain
   - This updates automatically as you complete or add tasks

## Code Quality Features

- **Clean Code**: Well-organized component structure with clear naming
- **Comments**: Key functions are documented
- **State Management**: Efficient use of React hooks (useState)
- **Props & State**: Proper data flow between components
- **User Feedback**: Alert dialogs for confirmations and validation
- **Responsive Design**: Works on various screen sizes
- **Performance**: Optimized FlatList for rendering task lists

## Third-Party Libraries

This project uses only React Native core components and Expo. No additional UI libraries were required, demonstrating proficiency with native components:

- **react-native**: Core framework components
- **expo**: Development platform and build tools

## State Management

The app uses React's built-in `useState` hook for local component state management:

- `tasks`: Array of task objects, each containing:
  - `id`: Unique identifier (timestamp)
  - `description`: Task text
  - `completed`: Boolean completion status
- `taskInput`: Current value of the input field

## Future Enhancements

Potential features for future iterations:
- Task categories or tags
- Due dates and reminders
- Task priority levels
- Persistent storage (AsyncStorage)
- Task editing capability
- Filter/sort options (all, active, completed)
- Dark mode support

## Troubleshooting

**Issue**: App won't start
- Solution: Run `npm install` again and ensure all dependencies are installed

**Issue**: Can't connect to development server
- Solution: Make sure your device and computer are on the same WiFi network

**Issue**: Simulator/Emulator not opening
- Solution: Ensure you have Xcode (iOS) or Android Studio (Android) properly configured

## Contact

For questions or issues, please contact: eng@startchapterone.com

## License

This project was created as a technical screening assignment for Chapter One.

