# User Directory Dashboard

A high-performance React application that fetches user data from a REST API and provides an interactive, searchable, and sortable interface.

## Features

- **Dynamic User Table**: Displays Name, Email, Phone, and Company in a clean, structured layout.
- **Real-Time Search**: Filter users by Name or Email instantly (client-side).
- **Text Highlighting**: Matches are visually highlighted using a custom Regex-based marking system for superior UX.
- **Advanced Sorting**: 
  - Toggle sorting for **Name** and **Company** columns.
  - Supports both Ascending and Descending orders.
  - Uses Unicode sort indicators (`\u25B4` / `\u25BE`) for a professional UI.
- **Responsive Design**: Built with pure CSS to demonstrate strong layout fundamentals without external dependencies.

## Tech Stack

- **React 18** (Functional Components & Hooks)
- **CSS3** (Flexbox & Custom Transitions)
- **JSONPlaceholder API** (Data Source)

## Installation & Setup

Install dependencies:
    npm install

Run the application:
    npm start

The app will typically be available at http://localhost:3000.

Project Structure
Plaintext
src/
├── App.jsx           # Main Application component
├── App.css           # Custom styling (Standard CSS)
├── components
├    ├──index.js
├    └──index.css      # Core logic (Fetching, Search, Sort, Highlight)
└── main.jsx          # Entry point

Technical Highlights:

Derived State Pattern: Instead of storing filtered lists in multiple state variables, the UI calculates the filtered/sorted view during render. This prevents "state-sync" bugs and improves performance.

Custom Highlighting Logic: Implemented a robust helper function that splits text strings via Regular Expressions to wrap search matches in <mark> tags.

Nested Data Handling: Correctly handles sorting for nested JSON objects (e.g., user.company.name).
