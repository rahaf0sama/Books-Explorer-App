# Books Explorer App

A modern, feature-rich mobile application for discovering, searching, and managing your personal book collection. Browse trending books, explore new releases, search for titles, and maintain your favorites and reading list—all with a beautiful dark and light theme support.

---

## Overview

**Books Explorer** is a React Native application built with Expo that leverages the Open Library API to provide users with an extensive catalog of books. The app features a clean, intuitive interface with robust authentication, persistent data storage, and comprehensive book discovery features.

---

##  Features

- **User Authentication**: Secure login/logout with persistent session management
- **Book Discovery**: Browse trending books, new releases, and popular titles
- **Advanced Search**: Full-text search across millions of books with debounce optimization
- **Book Details**: View comprehensive information including cover images, publication year, and subject tags
- **Favorites Management**: Bookmark your favorite books for quick access
- **Reading List**: Track books you want to read or are currently reading
- **Personal Library**: Organize and manage your book collection
- **Theme Support**: Seamless dark and light mode with automatic system preference detection
- **Persistent Storage**: All data persists across app sessions using local storage
- **Responsive Design**: Optimized for both iOS and Android platforms
- **Loading States**: Skeleton loaders and smooth animations for better UX

---

##  Tech Stack

### Frontend
- **React Native**  - Cross-platform mobile framework
- **React** - UI library
- **Expo**  - React Native development platform
- **TypeScript**  - Type-safe JavaScript

### State Management & Storage
- **Zustand** - Lightweight state management
- **AsyncStorage**  - Persistent local storage
- **React Context API** - Theme and global state

### Navigation
- **React Navigation** 
  - Native Stack Navigator
  - Bottom Tab Navigator

### HTTP & API
- **Axios**  - HTTP client with interceptors
- **Open Library API** - Book data source
- **DummyJSON API** - Authentication service

### UI & Styling
- **Expo Vector Icons**  - Icon library
- **React Native Safe Area Context** - Safe area handling
- **Expo Status Bar** - Status bar management

### Development Tools
- **Babel**  - JavaScript compiler
- **ESLint**  - Code linting
- **TypeScript Compiler** - Type checking

---

## 📁 Project Structure

```
books-explorer-app/
├── App.tsx                          # Main app entry point
├── index.js                         # React Native entry
├── app.json                         # Expo configuration
├── package.json                     # Dependencies & scripts
├── tsconfig.json                    # TypeScript configuration
├── babel.config.js                  # Babel configuration
│
├── src/
│   ├── assets/                      # Images, icons, fonts
│   │   ├── icon.png                 # App icon
│   │   ├── splash.png               # Splash screen
│   │   └── adaptive-icon.png        # Android adaptive icon
│   │
│   ├── components/                  # Reusable UI components
│   │   ├── BookCard.tsx             # Book display card
│   │   ├── BookList.tsx             # List of books
│   │   ├── BookListItem.tsx         # Individual book item
│   │   ├── CustomButton.tsx         # Themed button component
│   │   ├── EmptyState.tsx           # Empty state fallback
│   │   ├── SearchBar.tsx            # Search input component
│   │   ├── SectionHeader.tsx        # Section title header
│   │   ├── SkeletonLoader.tsx       # Loading skeleton
│   │   └── ThemedText.tsx           # Theme-aware text
│   │
│   ├── constants/                   # App constants
│   │   ├── api.ts                   # API endpoints & config
│   │   ├── colors.ts                # Color palette definitions
│   │   ├── spacing.ts               # Spacing scale
│   │   └── typography.ts            # Typography styles
│   │
│   ├── context/                     # React context providers
│   │   └── ThemeContext.tsx         # Dark/Light theme provider
│   │
│   ├── hooks/                       # Custom React hooks
│   │   ├── useBooks.ts              # Book fetching logic
│   │   ├── useDebounce.ts           # Debounce utility hook
│   │   └── useTheme.ts              # Theme hook
│   │
│   ├── navigation/                  # Navigation configuration
│   │   ├── RootNavigator.tsx        # Root navigation orchestrator
│   │   ├── AuthNavigator.tsx        # Auth stack
│   │   ├── AppNavigator.tsx         # Main app stack
│   │   ├── BottomTabNavigator.tsx   # Tab navigation
│   │   └── types.ts                 # Navigation type definitions
│   │
│   ├── screens/                     # Screen components
│   │   ├── auth/
│   │   │   ├── LoginScreen.tsx      # User login
│   │   │   └── OnboardingScreen.tsx # Onboarding flow
│   │   ├── details/
│   │   │   └── BookDetailScreen.tsx # Book details view
│   │   ├── favorites/
│   │   │   └── FavoritesScreen.tsx  # Favorite books
│   │   ├── home/
│   │   │   └── HomeScreen.tsx       # Home feed
│   │   ├── library/
│   │   │   └── LibraryScreen.tsx    # Personal library
│   │   ├── reading/
│   │   │   └── ReadingListScreen.tsx# Reading list
│   │   ├── search/
│   │   │   └── SearchScreen.tsx     # Book search
│   │   └── settings/
│   │       └── SettingsScreen.tsx   # App settings
│   │
│   ├── services/                    # API services & business logic
│   │   ├── api.ts                   # Axios instances & interceptors
│   │   ├── authService.ts           # Authentication API calls
│   │   └── bookService.ts           # Book API calls
│   │
│   ├── store/                       # Zustand state stores
│   │   ├── index.ts                 # Store exports
│   │   ├── useAuthStore.ts          # Auth state & logic
│   │   ├── useBookStore.ts          # Book state & logic
│   │   ├── useFavoritesStore.ts     # Favorites state
│   │   └── useReadingStore.ts       # Reading list state
│   │
│   ├── theme/                       # Theme configuration
│   │
│   └── utils/                       # Utility functions
│       ├── helpers.ts               # Helper functions
│       └── storage.ts               # Storage utilities
```

---


##  Acknowledgments

- **Open Library** for providing free book data
- **DummyJSON** for mock authentication API
- **Expo** team for the excellent React Native framework
- **React Navigation** community for navigation libraries
- **Zustand** for state management solution

---

##  Resources

- [React Native Documentation](https://reactnative.dev/)
- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation Docs](https://reactnavigation.org/)
- [Zustand GitHub](https://github.com/pmndrs/zustand)
- [Open Library API](https://openlibrary.org/developers/api)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

**Last Updated**: May 2026  
**Version**: 1.0.0  
**Status**: Active Development
