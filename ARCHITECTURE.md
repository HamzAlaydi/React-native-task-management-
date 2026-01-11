# Architecture Documentation

## Overview

This application follows enterprise-grade design patterns and principles to ensure maintainability, scalability, and testability.

## Design Principles

### 1. Single Responsibility Principle (SRP)
Each module, component, and function has a single, well-defined responsibility:
- **Models**: Represent data structures only
- **Services**: Handle data persistence and external communication
- **Hooks**: Manage business logic and state
- **Components**: Handle presentation only
- **Utils**: Contain pure functions with no side effects

### 2. Separation of Concerns
Clear separation between:
- **Data Layer**: Models and Services
- **Business Logic Layer**: Custom Hooks
- **Presentation Layer**: Components
- **Configuration**: Constants

### 3. Loose Coupling
- Components receive data via props (no direct dependencies)
- Services abstract implementation details
- Hooks provide clean interfaces
- Constants centralize configuration

### 4. High Cohesion
Related functionality is grouped together:
- Components in `src/components/`
- Business logic in `src/hooks/`
- Data access in `src/services/`
- Utilities in `src/utils/`

## Project Structure

```
src/
├── components/          # UI Components (Presentation Layer)
│   ├── Header/
│   ├── TaskInput/
│   ├── TaskItem/
│   ├── TaskList/
│   ├── EmptyState/
│   └── ParticleBackground/
├── hooks/              # Custom Hooks (Business Logic Layer)
│   ├── useTasks.js
│   └── useTaskInput.js
├── models/             # Data Models (Data Layer)
│   └── Task.js
├── services/           # Services (Data Access Layer)
│   └── StorageService.js
├── utils/              # Utility Functions
│   └── taskUtils.js
└── constants/          # Configuration Constants
    ├── config.js
    └── storageKeys.js
```

## Design Patterns Used

### 1. Repository Pattern
**StorageService** abstracts data persistence:
- Provides clean interface for data operations
- Hides implementation details (AsyncStorage)
- Easy to swap storage implementations

### 2. Model Pattern
**Task Model** encapsulates task data and behavior:
- Immutable operations (returns new instances)
- Factory methods (`create`, `fromJSON`)
- Business logic methods (`toggleCompletion`)

### 3. Custom Hooks Pattern
Business logic encapsulated in reusable hooks:
- **useTasks**: Task management logic
- **useTaskInput**: Input field state management
- Separation of state and presentation

### 4. Container/Presenter Pattern
- **App.js**: Container component (orchestration)
- **Components**: Presenter components (presentation only)

### 5. Component Composition
Small, focused components composed together:
- Each component has single responsibility
- Easy to test and maintain
- Reusable across application

## Data Flow

```
User Input
    ↓
TaskInput Component
    ↓
useTaskInput Hook
    ↓
useTasks Hook (addTask)
    ↓
Task Model (create)
    ↓
StorageService (save)
    ↓
AsyncStorage
```

## Key Benefits

1. **Testability**: Each layer can be tested independently
2. **Maintainability**: Clear structure makes changes easy
3. **Scalability**: Easy to add new features
4. **Reusability**: Components and hooks are reusable
5. **Type Safety**: Clear interfaces (can be extended with TypeScript)
6. **Performance**: Optimized with React best practices

## Extension Points

To add new features:
1. **New Model**: Add to `src/models/`
2. **New Service**: Add to `src/services/`
3. **New Hook**: Add to `src/hooks/`
4. **New Component**: Add to `src/components/`
5. **New Constant**: Add to `src/constants/`

## Best Practices

1. **Always use hooks for business logic**
2. **Keep components pure (props in, UI out)**
3. **Use services for data access**
4. **Centralize constants**
5. **Follow single responsibility principle**
6. **Write self-documenting code with comments**
7. **Use meaningful names**

