# PRITECH Tasks

A small React Native task manager built for the PRITECH React Native technical task.

## Features

- Create personal tasks with title and description.
- Validate required task fields before saving.
- View a task list with empty states.
- Mark tasks as completed or open.
- Edit existing task titles and descriptions.
- Delete tasks with confirmation.
- Show loading and success feedback for task actions.
- Open a task details screen through stack navigation.
- Search tasks by title.
- Filter tasks by all, open, or completed status.
- Store tasks locally on the device with AsyncStorage.
- Fetch task ideas from the public JSONPlaceholder API and add them to the local list.

## Tech Stack

- Expo SDK 56
- React Native 0.85
- TypeScript
- React Navigation
- AsyncStorage
- Lucide React Native icons

## Getting Started

```bash
npm install
npm start
```

After the Expo server starts, open the app with Expo Go, an Android emulator, or an iOS simulator.

This project is mobile-first because it is a React Native app. The web command is included as a convenient preview for screenshots and browser testing, while Expo Go or an emulator is the intended way to evaluate the native mobile experience.

Useful commands:

```bash
npm run android
npm run ios
npm run web
npm run typecheck
```

## Public API

The app fetches remote task suggestions from:

```text
https://jsonplaceholder.typicode.com/todos?_limit=5
```

Fetched ideas are shown in the "Remote ideas" section and can be added as local tasks.

## Project Structure

```text
docs/screenshots/  Visual proof for submission
src/
  components/     Reusable UI pieces
  context/        Task state and actions
  hooks/          Public API fetch hook
  navigation/     Stack navigation types and setup
  screens/        Task list and task details screens
  storage/        AsyncStorage helpers
  types/          Shared TypeScript models
  utils/          Formatting helpers
```

## Implementation Notes

The task list is hydrated from local storage when the app opens. Every create, toggle, and delete action updates state immediately and persists the new list to AsyncStorage. The detail screen reads from the same task context so changes stay in sync across screens.

## Screenshot

![Task list screen](docs/screenshots/task-list-web.png)

![Task list mobile screen](docs/screenshots/task-list-mobile.png)
