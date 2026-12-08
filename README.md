# Student Management App

A small React app for adding students with a score (0-100) and removing them. The list is saved in the browser's `localStorage`, so it survives a page refresh.

**Live demo:** [https://adisasportas.github.io/react-student-manager](https://adisasportas.github.io/react-student-manager/)

![Student Management App](docs/screenshot.png)

## Features

- Add a student with name and score, with input validation
- Remove a student
- State shared through React Context (`StudentProvider`)
- Persistence in `localStorage`

## Getting started

```bash
npm install
npm start
```

The app opens at http://localhost:3000.
