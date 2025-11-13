# Personal Finance Tracker

A simple and elegant Personal Finance Tracker built with React that helps you manage your income and expenses.

## Features

- ✅ Add income and expense entries with descriptions and amounts
- ✅ Automatic data persistence using localStorage
- ✅ Real-time balance calculation
- ✅ Display total income and total expenses
- ✅ Interactive chart visualization using Chart.js (Doughnut chart)
- ✅ Beautiful, modern UI with gradient design
- ✅ Delete entries functionality
- ✅ Responsive design

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`)

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Usage

1. **Add an Entry**: Fill in the form with a description and amount, select whether it's income or expense, and click the button to add.

2. **View Statistics**: The app automatically calculates and displays:
   - Current balance (income - expenses)
   - Total income
   - Total expenses

3. **View Chart**: The doughnut chart visualizes the proportion of income vs expenses.

4. **Manage Entries**: View all your entries in the Recent Entries section. You can delete any entry by clicking the Delete button.

5. **Data Persistence**: All your entries are automatically saved to localStorage, so they persist even after closing the browser.

## Technologies Used

- React 18
- Vite
- Chart.js & react-chartjs-2
- CSS3 (with modern styling)

## Project Structure

```
Personal Finance Tracker/
├── src/
│   ├── App.jsx          # Main application component
│   ├── main.jsx         # React entry point
│   └── index.css        # Global styles
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
├── vite.config.js       # Vite configuration
└── README.md           # This file
```

## License

This project is open source and available for personal use.

