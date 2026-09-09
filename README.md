# Sudoku Web Application

An interactive Sudoku web application built with **React** and **Vite**. The application retrieves Sudoku puzzles from an external API and allows users to complete, check, reset, and generate new puzzles through a responsive browser interface.

## Live Demo

[Play the Sudoku game](https://sodoku-eight.vercel.app/)

## Features

* Fetches Sudoku puzzles dynamically from an external API
* Interactive 9 × 9 Sudoku grid
* Allows users to enter numbers from 1–9 into editable cells
* Preserves the original puzzle values so they cannot be changed
* Checks the completed board against the correct solution
* Displays feedback when a solution is correct or incorrect
* Includes a visual completion animation for a correctly solved puzzle
* Reset button restores the current puzzle to its original state
* New Puzzle button retrieves a completely new Sudoku board
* Handles API errors and loading states

## Tech Stack

* **React** – component-based user interface and state management
* **JavaScript (ES6+)** – application logic and event handling
* **HTML/CSS** – structure and styling
* **Vite** – development server and build tooling
* **Dosuku API** – dynamic Sudoku puzzle generation
* **Vercel** – application deployment

## How It Works

When the application loads, it sends a request to the Sudoku API to retrieve both a puzzle and its corresponding solution.

Empty cells from the returned puzzle are converted into editable values while the original numbers remain fixed.

React state is used to manage:

* the current board
* the original puzzle
* the solution
* the currently selected cell
* validation messages
* completion effects

When **Check** is selected, the application compares every value in the current board with the corresponding value in the solution.

If every cell matches, the puzzle is marked as correct and the completion animation is triggered. Otherwise, the user is encouraged to continue solving the puzzle.

## Project Structure

```text
sodoku/
├── public/
├── src/
│   ├── components/
│   │   ├── ...
│   ├── App.jsx
│   ├── App.css
│   ├── fetch-puzzle.js
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

`App.jsx` manages the main application state and game logic, while the components directory separates the Sudoku grid and controls into reusable React components.

`fetch-puzzle.js` is responsible for requesting puzzles from the external Sudoku API and updating the application state with the puzzle and solution.

## Running Locally

### Prerequisites

Make sure you have **Node.js** and **npm** installed.

### Installation

Clone the repository:

```bash
git clone https://github.com/beatrukzz/sodoku_.git
```

Navigate into the React application:

```bash
cd sodoku_/sodoku
```

Install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local address displayed by Vite in your browser.

## Available Scripts

```bash
npm run dev
```

Starts the Vite development server.

```bash
npm run build
```

Creates a production build of the application.

```bash
npm run preview
```

Previews the production build locally.

```bash
npm run lint
```

Runs ESLint across the project.

## What I Learned

This project helped me develop my understanding of building interactive applications with React, particularly:

* managing application state with React hooks
* passing data and functions between components using props
* handling asynchronous API requests
* separating application logic into reusable components
* validating user input
* updating interfaces in response to user actions
* working with nested arrays to represent a two-dimensional game board
* handling loading and error states
* deploying a React application to the web

## Future Improvements

Potential extensions to the project include:

* selectable difficulty levels
* a game timer
* mistake tracking
* keyboard navigation
* candidate/pencil marks
* automatic conflict highlighting
* personal best times
* improved mobile responsiveness
* locally generated Sudoku puzzles rather than relying entirely on an external API

## Author

**Beatriz Orsi Del Águila**

GitHub: [@beatrukzz](https://github.com/beatrukzz)
