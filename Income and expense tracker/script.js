// Get HTML elements
const form = document.getElementById("transactionForm");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");

const transactionList = document.getElementById("transactionList");
const totalIncome = document.getElementById("totalIncome");
const totalExpense = document.getElementById("totalExpense");
const balanceElement = document.getElementById("balance");

const errorMessage = document.getElementById("errorMessage");
const searchInput = document.getElementById("searchInput");
const filterType = document.getElementById("filterType");
const themeToggle = document.getElementById("themeToggle");
const categorySummary = document.getElementById("categorySummary");

// Load saved transactions
let transactions = JSON.parse(
    localStorage.getItem("transactions")
) || [];

// Set today's date
dateInput.value = new Date().toISOString().split("T")[0];

// Save transactions
function saveTransactions() {
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}

// Format currency
function formatMoney(amount) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR"
    }).format(amount);
}

// Add new transaction
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;
    const category = categoryInput.value;
    const date = dateInput.value;

    // Form validation
    if (!description || !date) {
        errorMessage.textContent = "Please fill all fields.";
        return;
    }

    if (!Number.isFinite(amount) || amount <= 0) {
        errorMessage.textContent =
            "Amount must be a positive number.";
        return;
    }

    if (!["income", "expense"].includes(type)) {
        errorMessage.textContent = "Invalid transaction type.";
        return;
    }

    if (!date || date > new Date().toISOString().split("T")[0]) {
        errorMessage.textContent =
            "Please enter a valid date (not in the future).";
        return;
    }

    errorMessage.textContent = "";

    const transaction = {
        id: Date.now() + Math.random(),
        description,
        amount,
        type,
        category,
        date
    };

    transactions.push(transaction);

    saveTransactions();
    renderApp();

    form.reset();
    dateInput.value = new Date().toISOString().split("T")[0];
});

// Calculate summary
function updateSummary() {

    const income = transactions
        .filter(item => item.type === "income")
        .reduce((sum, item) => sum + item.amount, 0);

    const expense = transactions
        .filter(item => item.type === "expense")
        .reduce((sum, item) => sum + item.amount, 0);

    const balance = income - expense;

    totalIncome.textContent = formatMoney(income);
    totalExpense.textContent = formatMoney(expense);
    balanceElement.textContent = formatMoney(balance);
}

// Display transactions
function displayTransactions() {

    const search = searchInput.value.toLowerCase();
    const filter = filterType.value;

    const filtered = transactions
        .filter(item => {
            const matchesSearch =
                item.description.toLowerCase().includes(search) ||
                item.category.toLowerCase().includes(search);

            const matchesType =
                filter === "all" || item.type === filter;

            return matchesSearch && matchesType;
        })
        .sort((a, b) => b.date.localeCompare(a.date));

    transactionList.innerHTML = "";

    if (filtered.length === 0) {
        const message = document.createElement("p");
        message.className = "empty-message";
        message.textContent = transactions.length === 0
            ? "No transactions yet. Add your first transaction!"
            : "No matching transactions found.";

        transactionList.appendChild(message);
        return;
    }

    filtered.forEach(item => {

        const transaction = document.createElement("div");
        transaction.className = "transaction";

        const info = document.createElement("div");
        info.className = "transaction-info";

        const title = document.createElement("h3");
        title.textContent = item.description;

        const details = document.createElement("p");
        details.textContent =
            `${item.category} • ${item.date}`;

        info.append(title, details);

        const right = document.createElement("div");
        right.className = "transaction-right";

        const amount = document.createElement("span");

        amount.className = item.type === "income"
            ? "income-text"
            : "expense-text";

        amount.textContent =
            `${item.type === "income" ? "+" : "-"}${formatMoney(item.amount)}`;

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";
        deleteButton.setAttribute(
            "aria-label",
            `Delete ${item.description}`
        );

        deleteButton.addEventListener("click", () => {
            deleteTransaction(item.id);
        });

        right.append(amount, deleteButton);
        transaction.append(info, right);

        transactionList.appendChild(transaction);
    });
}

// Delete transaction
function deleteTransaction(id) {

    transactions = transactions.filter(
        item => item.id !== id
    );

    saveTransactions();
    renderApp();
}

// Category summary
function displayCategorySummary() {

    const expenses = transactions.filter(
        item => item.type === "expense"
    );

    categorySummary.innerHTML = "";

    if (expenses.length === 0) {
        categorySummary.textContent =
            "No expense data available.";
        return;
    }

    const categoryTotals = expenses.reduce((result, item) => {
        result[item.category] =
            (result[item.category] || 0) + item.amount;

        return result;
    }, {});

    const total = expenses.reduce(
        (sum, item) => sum + item.amount,
        0
    );

    Object.entries(categoryTotals).forEach(
        ([category, amount]) => {

            const percentage = (amount / total) * 100;

            const item = document.createElement("div");
            item.className = "category-item";

            const info = document.createElement("div");
            info.className = "category-info";

            const name = document.createElement("span");
            name.textContent = category;

            const value = document.createElement("span");
            value.textContent =
                `${formatMoney(amount)} (${percentage.toFixed(1)}%)`;

            info.append(name, value);

            const progress = document.createElement("div");
            progress.className = "progress";

            const bar = document.createElement("div");
            bar.className = "progress-bar";
            bar.style.width = `${percentage}%`;

            progress.appendChild(bar);
            item.append(info, progress);

            categorySummary.appendChild(item);
        }
    );
}

// Search transactions
searchInput.addEventListener("input", displayTransactions);

// Filter transactions
filterType.addEventListener("change", displayTransactions);

// Dark mode
themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");

    themeToggle.textContent = isDark
        ? "☀️ Light Mode"
        : "🌙 Dark Mode";

    localStorage.setItem("darkMode", isDark);
});

// Restore theme
if (localStorage.getItem("darkMode") === "true") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️ Light Mode";
}

// Export CSV
document.getElementById("exportBtn").addEventListener(
    "click",
    function() {

        if (transactions.length === 0) {
            alert("No transactions available to export.");
            return;
        }

        const headers = [
            "Description",
            "Amount",
            "Type",
            "Category",
            "Date"
        ];

        const rows = transactions.map(item => [
            item.description,
            item.amount,
            item.type,
            item.category,
            item.date
        ]);

        const escapeCSV = value =>
            `"${String(value).replace(/"/g, '""')}"`;

        const csv = [
            headers,
            ...rows
        ].map(row => row.map(escapeCSV).join(","))
         .join("\n");

        const blob = new Blob(
            ["\uFEFF" + csv],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.download = "transactions.csv";

        document.body.appendChild(link);
        link.click();
        link.remove();

        URL.revokeObjectURL(url);
    }
);

// Render complete application
function renderApp() {
    updateSummary();
    displayTransactions();
    displayCategorySummary();
}

// Initial display
renderApp();