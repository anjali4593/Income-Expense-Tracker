
// Get HTML Elements
const form = document.getElementById("transactionForm");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");

const balanceElement = document.getElementById("balance");
const incomeElement = document.getElementById("income");
const expenseElement = document.getElementById("expense");
const transactionList = document.getElementById("transactionList");
const errorMessage = document.getElementById("errorMessage");
const searchInput = document.getElementById("searchInput");
const filterType = document.getElementById("filterType");
const filterCategory = document.getElementById("filterCategory");
const submitBtn = document.getElementById("submitBtn");
const cancelEditBtn = document.getElementById("cancelEditBtn");
const themeToggle = document.getElementById("themeToggle");
const expenseChart = document.getElementById("expenseChart");
const exportCsvBtn = document.getElementById("exportCsvBtn");
const exportMessage = document.getElementById("exportMessage");

// Load saved transactions
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];
let editingId = null;

// Add New Transaction
form.addEventListener("submit", function (event) {

    event.preventDefault();

    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;
    const category = categoryInput.value;
    const date = dateInput.value;

    // Form Validation
    if (!description || !amountInput.value || !type || !category || !date) {
        errorMessage.textContent = "Please fill all the fields.";
        return;
    }

    if (!Number.isFinite(amount) || amount <= 0) {
        errorMessage.textContent = "Amount must be greater than zero.";
        return;
    }

    if (Number.isNaN(Date.parse(date))) {
        errorMessage.textContent = "Please enter a valid date.";
        return;
    }

    errorMessage.textContent = "";

    if (editingId !== null) {
        // Update Existing Transaction
        transactions = transactions.map(item => {
            if (item.id === editingId) {
                return {
                    id: item.id,
                    description: description,
                    amount: amount,
                    type: type,
                    category: category,
                    date: date
                };
            }
            return item;
        });

        resetEditState();
    } else {
        // Create Transaction Object
        const transaction = {
            id: Date.now(),
            description: description,
            amount: amount,
            type: type,
            category: category,
            date: date
        };

        // Add Transaction to Array
        transactions.push(transaction);
    }

    // Save Data
    saveTransactions();

    // Update Dashboard
    updateDashboard();

    // Reset Form
    form.reset();
});

// Restore Form from Edit Mode
function resetEditState() {
    editingId = null;
    submitBtn.textContent = "Add Transaction";
    cancelEditBtn.hidden = true;
}

// Save Transactions in LocalStorage
function saveTransactions() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

// Update Dashboard
function updateDashboard() {

    const totalIncome = transactions
        .filter(item => item.type === "income")
        .reduce((total, item) => total + item.amount, 0);

    const totalExpense = transactions
        .filter(item => item.type === "expense")
        .reduce((total, item) => total + item.amount, 0);

    const balance = totalIncome - totalExpense;

    incomeElement.textContent = `₹${totalIncome.toFixed(2)}`;
    expenseElement.textContent = `₹${totalExpense.toFixed(2)}`;
    balanceElement.textContent = `₹${balance.toFixed(2)}`;
    exportMessage.textContent = "";

    displayExpenseChart();
    displayTransactions();
}

// Display Category-wise Expense Chart
function displayExpenseChart() {

    const expenses = transactions.filter(item => item.type === "expense");

    if (expenses.length === 0) {
        expenseChart.innerHTML = `
            <p class="empty-message">
                No expenses yet. Add an expense to see your category breakdown!
            </p>
        `;
        return;
    }

    const categoryTotals = {};
    let totalExpenses = 0;

    expenses.forEach(item => {
        categoryTotals[item.category] = (categoryTotals[item.category] || 0) + item.amount;
        totalExpenses += item.amount;
    });

    const sortedCategories = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1]);

    expenseChart.innerHTML = "";

    sortedCategories.forEach(([category, amount]) => {
        const percentage = totalExpenses > 0 ? (amount / totalExpenses) * 100 : 0;

        const row = document.createElement("div");
        row.className = "chart-row";

        row.innerHTML = `
            <div class="chart-label-row">
                <span class="chart-category">${escapeHTML(category)}</span>
                <span class="chart-amount">₹${amount.toFixed(2)} (${percentage.toFixed(0)}%)</span>
            </div>
            <div class="chart-bar-track">
                <div class="chart-bar-fill" style="width: ${percentage.toFixed(1)}%;"></div>
            </div>
        `;

        expenseChart.appendChild(row);
    });
}

// Display Transactions
function displayTransactions() {

    transactionList.innerHTML = "";

    if (transactions.length === 0) {
        transactionList.innerHTML = `
            <p class="empty-message">
                No transactions yet. Add your first transaction!
            </p>
        `;
        return;
    }

    const searchText = searchInput.value.trim().toLowerCase();
    const selectedType = filterType.value;
    const selectedCategory = filterCategory.value;

    const filteredTransactions = transactions.filter(transaction => {
        const matchesSearch = transaction.description.toLowerCase().includes(searchText);
        const matchesType = selectedType === "all" || transaction.type === selectedType;
        const matchesCategory = selectedCategory === "all" || transaction.category === selectedCategory;

        return matchesSearch && matchesType && matchesCategory;
    });

    if (filteredTransactions.length === 0) {
        transactionList.innerHTML = `
            <p class="empty-message">
                No matching transactions found. Try adjusting your search or filters.
            </p>
        `;
        return;
    }

    filteredTransactions.forEach(transaction => {

        const item = document.createElement("div");
        item.className = "transaction-item";

        const amountClass = transaction.type === "income"
            ? "income-text"
            : "expense-text";

        const sign = transaction.type === "income" ? "+" : "-";

        item.innerHTML = `
            <div class="transaction-info">
                <h3>${escapeHTML(transaction.description)}</h3>
                <p>${escapeHTML(transaction.category)} | ${escapeHTML(transaction.date)}</p>
            </div>

            <div class="transaction-right">
                <span class="transaction-amount ${amountClass}">
                    ${sign} ₹${transaction.amount.toFixed(2)}
                </span>

                <button type="button" class="edit-btn" data-id="${transaction.id}" aria-label="Edit ${escapeHTML(transaction.description)}">
                    Edit
                </button>

                <button type="button" class="delete-btn" data-id="${transaction.id}" aria-label="Delete ${escapeHTML(transaction.description)}">
                    Delete
                </button>
            </div>
        `;

        transactionList.appendChild(item);
    });
}

// Safely display user-entered text
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

// Edit and Delete Transactions
transactionList.addEventListener("click", function (event) {

    if (event.target.classList.contains("edit-btn")) {
        const id = Number(event.target.dataset.id);
        const transaction = transactions.find(item => item.id === id);

        if (!transaction) {
            return;
        }

        descriptionInput.value = transaction.description;
        amountInput.value = transaction.amount;
        typeInput.value = transaction.type;
        categoryInput.value = transaction.category;
        dateInput.value = transaction.date;

        editingId = id;
        submitBtn.textContent = "Update Transaction";
        cancelEditBtn.hidden = false;
        errorMessage.textContent = "";

        form.scrollIntoView({ behavior: "smooth", block: "nearest" });
        descriptionInput.focus();
    }

    if (event.target.classList.contains("delete-btn")) {

        const id = Number(event.target.dataset.id);

        transactions = transactions.filter(item => item.id !== id);

        if (editingId === id) {
            resetEditState();
            form.reset();
        }

        saveTransactions();
        updateDashboard();
    }
});

// Cancel Editing
cancelEditBtn.addEventListener("click", function () {
    resetEditState();
    form.reset();
    errorMessage.textContent = "";
});

// Filter Transactions
searchInput.addEventListener("input", displayTransactions);
filterType.addEventListener("change", displayTransactions);
filterCategory.addEventListener("change", displayTransactions);

// Apply Saved Theme
function applyTheme(theme) {
    if (theme === "dark") {
        document.body.classList.add("dark-mode");
        themeToggle.textContent = "☀️ Light";
        themeToggle.setAttribute("aria-label", "Switch to light mode");
    } else {
        document.body.classList.remove("dark-mode");
        themeToggle.textContent = "🌙 Dark";
        themeToggle.setAttribute("aria-label", "Switch to dark mode");
    }
}

const savedTheme = localStorage.getItem("theme") || "light";
applyTheme(savedTheme);

themeToggle.addEventListener("click", function () {
    const isDark = document.body.classList.contains("dark-mode");
    const nextTheme = isDark ? "light" : "dark";
    applyTheme(nextTheme);
    localStorage.setItem("theme", nextTheme);
});

// Escape CSV Values
function escapeCSV(value) {
    const text = String(value);

    if (text.includes(",") || text.includes('"') || text.includes("\n") || text.includes("\r")) {
        return `"${text.replace(/"/g, '""')}"`;
    }

    return text;
}

// Export Transactions to CSV
exportCsvBtn.addEventListener("click", function () {

    if (transactions.length === 0) {
        exportMessage.textContent = "No transactions available to export. Add a transaction first!";
        return;
    }

    exportMessage.textContent = "";

    const headers = ["Description", "Amount", "Type", "Category", "Date"];
    const rows = transactions.map(item => [
        escapeCSV(item.description),
        escapeCSV(item.amount.toFixed(2)),
        escapeCSV(item.type),
        escapeCSV(item.category),
        escapeCSV(item.date)
    ].join(","));

    const csvContent = [headers.join(","), ...rows].join("\r\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const downloadLink = document.createElement("a");
    downloadLink.href = url;
    downloadLink.download = "moneymate-transactions.csv";
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);

    URL.revokeObjectURL(url);
});

// Initial Dashboard Load
updateDashboard();
