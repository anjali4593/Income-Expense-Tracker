# MoneyMate — Income & Expense Tracker

MoneyMate is a clean, responsive personal finance dashboard built with **HTML, CSS, and Vanilla JavaScript**. It helps users record daily income and expenses, track their real-time balance, visualize category-wise spending, and export transaction history—all without external frameworks or a backend server.

---

## Features

- **Dashboard Summary Cards**: Real-time calculation of **Total Balance**, **Total Income**, and **Total Expenses**.
- **Add, Edit & Delete Transactions**: Create entries with description, amount (`₹`), type (`Income` / `Expense`), category, and date; edit existing entries in place or cancel editing.
- **Search & Combined Filters**: Search transactions by description and filter simultaneously by transaction type (`All`, `Income`, `Expense`) and category.
- **Category-wise Expense Chart**: Pure HTML/CSS horizontal bar chart grouping expenses by category with amounts and percentage shares.
- **CSV Export**: Export all recorded transactions to a properly formatted `.csv` file using the browser `Blob` API.
- **Dark / Light Mode**: Theme toggle in the header with smooth transitions and saved preference.
- **Form Validation & Accessibility**: Inline validation messages, accessible labels, and visible keyboard focus states across desktop, tablet, and mobile screens.

---

## Technologies Used

- **HTML5** — Semantic structure and accessible form controls
- **CSS3** — CSS custom properties (variables), Grid/Flexbox layouts, responsive media queries, and dark/light theming
- **Vanilla JavaScript (ES6+)** — DOM manipulation, event handling, filtering, and calculations
- **Browser APIs** — `localStorage` for data persistence and `Blob` / `URL.createObjectURL` for CSV downloads

---

## Project Folder Structure

```text
Income-Expense-Tracker/
├── index.html      # Main HTML layout and dashboard structure
├── style.css       # Styling, responsive breakpoints, and light/dark themes
├── script.js       # Application logic, filtering, chart, CSV export, and LocalStorage
├── README.md       # Project documentation
└── .gitignore      # Git ignore rules
```

---

## How to Run Locally (Using Live Server)

1. Clone or download this repository and open the `Income-Expense-Tracker` folder in **VS Code**.
2. Install the **Live Server** extension (by Ritwick Dey) if you don't already have it.
3. Right-click `index.html` in the VS Code Explorer and select **Open with Live Server** (or click **Go Live** in the bottom status bar).
4. Your browser will open the app at `http://127.0.0.1:5500` (or a similar local port).

---

## How LocalStorage Works in This Project

MoneyMate stores your data directly in your browser's `localStorage`, so your records remain available even after refreshing or closing the tab:

- **`transactions`**: Saved as a JSON string (`JSON.stringify(transactions)`) whenever a transaction is added, edited, or deleted, and parsed back (`JSON.parse(...)`) on page load.
- **`theme`**: Saved as `"light"` or `"dark"` when you click the header theme toggle, and applied automatically when the page reloads.

> **Note:** Data stored in `localStorage` is specific to the browser and device you are using. Clearing browser site data will remove saved transactions.

---

## Screenshots

| Light Mode Dashboard | Dark Mode Dashboard |
| :---: | :---: |
| ![Light Mode Screenshot](https://via.placeholder.com/500x300?text=Light+Mode+Dashboard+Screenshot) | ![Dark Mode Screenshot](https://via.placeholder.com/500x300?text=Dark+Mode+Dashboard+Screenshot) |

| Mobile View | Expense Breakdown Chart |
| :---: | :---: |
| ![Mobile View Screenshot](https://via.placeholder.com/500x300?text=Mobile+Responsive+Screenshot) | ![Expense Chart Screenshot](https://via.placeholder.com/500x300?text=Category+Expense+Chart+Screenshot) |

---

## Links

- **GitHub Repository**: `[Add your GitHub repository URL here]`
- **Live Demo**: `[Add your deployed live demo URL here]`

---

## Future Improvements

- Monthly and date-range filtering
- Custom user-defined categories and monthly budget limits
- Sorting transactions by date or amount
- Import transactions from a CSV file

---

## AI Usage Disclosure

AI tools were used during the development of this project to assist with UI/UX ideas, debugging, accessibility checks, and code improvements. All features and code were reviewed and integrated into the project structure.
