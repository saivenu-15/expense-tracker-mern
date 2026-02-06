// State Management
let transactions = [];
let isLoading = false;
let currentUserId = null;

// DOM Elements
const inputDate = document.getElementById('inputDate');
const inputAmount = document.getElementById('inputAmount');
const inputType = document.getElementById('inputType');
const addButton = document.getElementById('add-button');
const transactionBody = document.getElementById('transactionBody');
const totalIncomeDisplay = document.getElementById('totalIncome');
const expenseDisplay = document.getElementById('expenseDisplay');
const balanceDisplay = document.getElementById('balanceDisplay');

// Initialize Application
async function init() {
    // Check if user is logged in
    currentUserId = localStorage.getItem('userId');
    const username = localStorage.getItem('username');

    if (!currentUserId) {
        alert('Please login first!');
        window.location.href = './Home.html';
        return;
    }

    console.log(`🔄 Initializing app for user: ${username}`);
    await fetchExpenses();
}

// Fetch Expenses from Backend
async function fetchExpenses() {
    try {
        isLoading = true;
        showLoadingMessage();

        console.log('📡 Fetching expenses from backend...');
        const response = await fetch(`${API.expenses}?userId=${currentUserId}`);

        if (!response.ok) {
            throw new Error(`Server error: ${response.status}`);
        }

        transactions = await response.json();
        console.log(`✅ Loaded ${transactions.length} expenses from database`);

        updateUI();
    } catch (error) {
        console.error('❌ Error fetching expenses:', error);
        showError('Failed to load expenses. Please check if the server is running.');
    } finally {
        isLoading = false;
    }
}

// Add Transaction
async function addTransaction() {
    const date = inputDate.value;
    const amount = parseFloat(inputAmount.value);
    const type = inputType.value;

    // Validation
    if (!date || isNaN(amount) || amount <= 0 || !type) {
        alert('Please fill in all fields with valid data.');
        return;
    }

    const transaction = {
        name: type === 'income' ? 'Income Entry' : 'Expense Entry',
        date,
        amount,
        type,
        userId: currentUserId
    };

    try {
        isLoading = true;
        addButton.disabled = true;
        addButton.textContent = '...';

        console.log('📤 Sending new transaction to backend...');
        const response = await fetch(API.expenses, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(transaction)
        });

        if (!response.ok) {
            throw new Error(`Server error: ${response.status}`);
        }

        const newExpense = await response.json();
        console.log('✅ Transaction saved:', newExpense);

        // Refresh the list
        await fetchExpenses();
        clearInputs();
    } catch (error) {
        console.error('❌ Error adding transaction:', error);
        alert('Failed to add transaction. Please check if the server is running.');
    } finally {
        isLoading = false;
        addButton.disabled = false;
        addButton.textContent = '+';
    }
}

// Delete Transaction
async function deleteTransaction(id) {
    if (!confirm('Are you sure you want to delete this transaction?')) {
        return;
    }

    try {
        console.log(`🗑️ Deleting transaction ${id}...`);
        const response = await fetch(`${API.expenses}/${id}?userId=${currentUserId}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error(`Server error: ${response.status}`);
        }

        console.log('✅ Transaction deleted');

        // Refresh the list
        await fetchExpenses();
    } catch (error) {
        console.error('❌ Error deleting transaction:', error);
        alert('Failed to delete transaction. Please check if the server is running.');
    }
}

// Logout Function
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('userId');
        localStorage.removeItem('username');
        window.location.href = './Home.html';
    }
}

// Update UI
function updateUI() {
    // Clear Table
    transactionBody.innerHTML = '';

    if (transactions.length === 0) {
        transactionBody.innerHTML = `
            <tr>
                <td colspan="4" style="text-align: center; padding: 20px; color: #999;">
                    No transactions yet. Add your first one! 📝
                </td>
            </tr>
        `;
        totalIncomeDisplay.textContent = '0';
        expenseDisplay.textContent = '0';
        balanceDisplay.textContent = '0';
        return;
    }

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(t => {
        const row = document.createElement('tr');

        // Format Date (YYYY-MM-DD to DD-MM-YYYY)
        const dateParts = t.date.split('-');
        const formattedDate = `${dateParts[2]}-${dateParts[1]}-${dateParts[0]}`;

        // Use MongoDB's _id
        const transactionId = t._id || t.id;

        row.innerHTML = `
            <td>${t.amount.toLocaleString()}</td>
            <td>${t.type.charAt(0).toUpperCase() + t.type.slice(1)}</td>
            <td>${formattedDate}</td>
            <td>
                <button class="btn btn-sm delete-button" onclick="deleteTransaction('${transactionId}')">
                    <img src="./images/recycle-bin.png" alt="Delete" width="35px">
                </button>
            </td>
        `;

        transactionBody.appendChild(row);

        if (t.type === 'income') {
            totalIncome += t.amount;
        } else {
            totalExpense += t.amount;
        }
    });

    // Update Cards
    totalIncomeDisplay.textContent = totalIncome.toLocaleString();
    expenseDisplay.textContent = totalExpense.toLocaleString();
    balanceDisplay.textContent = (totalIncome - totalExpense).toLocaleString();
}

// Helper: Show Loading Message
function showLoadingMessage() {
    transactionBody.innerHTML = `
        <tr>
            <td colspan="4" style="text-align: center; padding: 20px;">
                <div class="spinner-border text-primary" role="status">
                    <span class="visually-hidden">Loading...</span>
                </div>
                <p style="margin-top: 10px;">Loading expenses...</p>
            </td>
        </tr>
    `;
}

// Helper: Show Error
function showError(message) {
    transactionBody.innerHTML = `
        <tr>
            <td colspan="4" style="text-align: center; padding: 20px; color: #dc3545;">
                ⚠️ ${message}
            </td>
        </tr>
    `;
}

// Clear Inputs
function clearInputs() {
    inputDate.value = '';
    inputAmount.value = '';
    inputType.value = '';
}

// Event Listeners
addButton.addEventListener('click', addTransaction);

// Run Init
init();
