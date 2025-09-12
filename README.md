# Word Sorter

A simple React + TypeScript app to enter words and sort them in ascending or descending order.

## Features

- Add words to a list
- Sort words alphabetically (A-Z or Z-A)
- Responsive dark-themed UI

## Getting Started


### Prerequisites

- Node.js (v18+ recommended)
- npm

### Installation

```sh
npm install
```

### Development

Start the development server:

```sh
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

To build for production:

```sh
npm run build
```

### Lint

To run ESLint:

```sh
npm run lint
```

## Project Structure

- `src/components/Sorter.tsx` – Main sorting component
- `src/components/Sorter.css` – Component styles
- `src/App.tsx` – App entry point
- `src/main.tsx` – React root
- `public/` – Static assets

## Example

1. Type a word (e.g., `banana`) in the input box and click **Add**.
2. Add more words (e.g., `apple`, `orange`).
3. Click **Sort Asc** to see:  
   `apple, banana, orange`
4. Click **Sort Desc** to see:  
   `orange, banana,
