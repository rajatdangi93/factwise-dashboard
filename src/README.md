# FactWise Employee Dashboard

A production-ready React dashboard using AG Grid to display and manage employee data.

## Features

✅ **Sorting** - Single and multi-column sorting (Shift+Click)  
✅ **Filtering** - Advanced filters for text, numbers, dates, and sets  
✅ **Pagination** - Configurable page sizes (10/20/50/100 rows)  
✅ **Column Resizing** - Drag column borders to resize  
✅ **Column Reordering** - Drag column headers to reorder  
✅ **Export to CSV** - Download data as CSV file  
✅ **Custom Renderers** - Status badges, performance ratings, skill chips  
✅ **Statistics Dashboard** - Key metrics at a glance  

## Tech Stack

- **React 18** - Modern functional components with hooks
- **AG Grid Community 31.0** - Enterprise-grade data grid
- **Vite** - Fast build tool and dev server
- **Modern CSS** - Clean, responsive styling

## Setup Instructions

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## Performance Optimizations

- **Memoization** - useMemo for column definitions and grid options
- **Callbacks** - useCallback for event handlers to prevent re-renders
- **Virtual Scrolling** - AG Grid renders only visible rows
- **Fixed Row Heights** - Consistent 50px height for optimal rendering
- **Module Registration** - Efficient AG Grid Community module loading

## Project Structure
```
factwise-dashboard/
├── src/
│   ├── components/
│   │   └── Dashboard.jsx     # Main dashboard component
│   ├── App.jsx                # Root component
│   ├── App.css                # Global styles
│   └── main.jsx               # Entry point
├── package.json
└── README.md
```

## Data Schema

The dashboard displays 20 employee records with the following fields:
- Personal: ID, Name, Email, Age
- Employment: Department, Position, Manager, Hire Date
- Performance: Salary, Performance Rating, Projects Completed, Status
- Skills: Array of technical/professional skills

## Browser Compatibility

- Chrome/Edge (recommended)
- Firefox
- Safari
- Modern browsers with ES6+ support

## Development

Built as part of the FactWise Frontend Developer Assessment.

**Developer:** Rajat Dangi  
**Date:** November 2025