import React, { useState, useEffect } from 'react';
import './styles.css';

// Dummy JSON data
const initialIncomeData = [
  { id: 1, amount: 50000, category: 'Salary', date: '2024-12-01' },
  { id: 2, amount: 5000, category: 'Freelance', date: '2024-12-05' },
  { id: 3, amount: 3000, category: 'Investment', date: '2024-12-10' },
];

const initialExpenseData = [
  { id: 1, amount: 15000, category: 'Food', date: '2024-12-02' },
  { id: 2, amount: 8000, category: 'Transport', date: '2024-12-03' },
  { id: 3, amount: 12000, category: 'Shopping', date: '2024-12-07' },
  { id: 4, amount: 5000, category: 'Bills', date: '2024-12-08' },
];

const incomeCategories = ['Salary', 'Freelance', 'Investment', 'Business', 'Other'];
const expenseCategories = ['Food', 'Transport', 'Shopping', 'Bills', 'Entertainment', 'Healthcare', 'Other'];

function App() {
  const [activeView, setActiveView] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [incomeData, setIncomeData] = useState(initialIncomeData);
  const [expenseData, setExpenseData] = useState(initialExpenseData);
  const [newIncome, setNewIncome] = useState({ amount: '', category: incomeCategories[0], date: new Date().toISOString().split('T')[0] });
  const [newExpense, setNewExpense] = useState({ amount: '', category: expenseCategories[0], date: new Date().toISOString().split('T')[0] });
  const [animatedValues, setAnimatedValues] = useState({ income: 0, expense: 0, savings: 0 });

  // Calculate totals
  const totalIncome = incomeData.reduce((sum, item) => sum + item.amount, 0);
  const totalExpense = expenseData.reduce((sum, item) => sum + item.amount, 0);
  const savings = totalIncome - totalExpense;

  // Animate counter values
  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const stepTime = duration / steps;

    const animateValue = (start, end, setter) => {
      let current = start;
      const increment = (end - start) / steps;
      const timer = setInterval(() => {
        current += increment;
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
          current = end;
          clearInterval(timer);
        }
        setter(Math.round(current));
      }, stepTime);
    };

    animateValue(0, totalIncome, (val) => setAnimatedValues(prev => ({ ...prev, income: val })));
    animateValue(0, totalExpense, (val) => setAnimatedValues(prev => ({ ...prev, expense: val })));
    animateValue(0, savings, (val) => setAnimatedValues(prev => ({ ...prev, savings: val })));
  }, [totalIncome, totalExpense, savings]);

  // Get recent transactions
  const getRecentTransactions = () => {
    const allTransactions = [
      ...incomeData.map(item => ({ ...item, type: 'income' })),
      ...expenseData.map(item => ({ ...item, type: 'expense' }))
    ];
    return allTransactions.sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);
  };

  // Handle add income
  const handleAddIncome = (e) => {
    e.preventDefault();
    if (newIncome.amount && parseFloat(newIncome.amount) > 0) {
      const newItem = {
        id: Date.now(),
        amount: parseFloat(newIncome.amount),
        category: newIncome.category,
        date: newIncome.date
      };
      setIncomeData([...incomeData, newItem]);
      setNewIncome({ amount: '', category: incomeCategories[0], date: new Date().toISOString().split('T')[0] });
    }
  };

  // Handle add expense
  const handleAddExpense = (e) => {
    e.preventDefault();
    if (newExpense.amount && parseFloat(newExpense.amount) > 0) {
      const newItem = {
        id: Date.now(),
        amount: parseFloat(newExpense.amount),
        category: newExpense.category,
        date: newExpense.date
      };
      setExpenseData([...expenseData, newItem]);
      setNewExpense({ amount: '', category: expenseCategories[0], date: new Date().toISOString().split('T')[0] });
    }
  };

  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  // Get monthly data for chart
  const getMonthlyData = () => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const currentMonth = new Date().getMonth();
    const data = months.map((month, index) => {
      const monthIncome = incomeData
        .filter(item => new Date(item.date).getMonth() === index)
        .reduce((sum, item) => sum + item.amount, 0);
      const monthExpense = expenseData
        .filter(item => new Date(item.date).getMonth() === index)
        .reduce((sum, item) => sum + item.amount, 0);
      return { month, income: monthIncome, expense: monthExpense };
    });
    return data;
  };

  const monthlyData = getMonthlyData();
  const maxValue = Math.max(...monthlyData.map(d => Math.max(d.income, d.expense)), 1);

  return (
    <div className="app-container">
      {/* Navbar */}
      <nav className="navbar-custom">
        <div className="container-fluid">
          <button 
            className="sidebar-toggle d-md-none" 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Toggle sidebar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <span className="navbar-brand">💰 Personal Finance Dashboard</span>
        </div>
      </nav>

      <div className="main-wrapper">
        {/* Sidebar */}
        <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
          <div className="sidebar-content">
            <ul className="sidebar-menu">
              <li>
                <button 
                  className={activeView === 'dashboard' ? 'active' : ''}
                  onClick={() => { setActiveView('dashboard'); setSidebarOpen(false); }}
                >
                  <span className="icon">📊</span> Dashboard
                </button>
              </li>
              <li>
                <button 
                  className={activeView === 'income' ? 'active' : ''}
                  onClick={() => { setActiveView('income'); setSidebarOpen(false); }}
                >
                  <span className="icon">💵</span> Income
                </button>
              </li>
              <li>
                <button 
                  className={activeView === 'expenses' ? 'active' : ''}
                  onClick={() => { setActiveView('expenses'); setSidebarOpen(false); }}
                >
                  <span className="icon">💸</span> Expenses
                </button>
              </li>
              <li>
                <button 
                  className={activeView === 'reports' ? 'active' : ''}
                  onClick={() => { setActiveView('reports'); setSidebarOpen(false); }}
                >
                  <span className="icon">📈</span> Reports
                </button>
              </li>
              <li>
                <button 
                  className={activeView === 'settings' ? 'active' : ''}
                  onClick={() => { setActiveView('settings'); setSidebarOpen(false); }}
                >
                  <span className="icon">⚙️</span> Settings
                </button>
              </li>
            </ul>
          </div>
        </aside>

        {/* Overlay for mobile */}
        {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)}></div>}

        {/* Main Content */}
        <main className="main-content">
          {/* Dashboard View */}
          {activeView === 'dashboard' && (
            <div className="dashboard-view fade-in">
              <h1 className="page-title">Dashboard Overview</h1>
              
              {/* Summary Cards */}
              <div className="row g-4 mb-4">
                <div className="col-md-4">
                  <div className="summary-card income-card">
                    <div className="card-icon">💵</div>
                    <div className="card-content">
                      <h3>Total Income</h3>
                      <p className="card-amount">{formatCurrency(animatedValues.income)}</p>
                    </div>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="summary-card expense-card">
                    <div className="card-icon">💸</div>
                    <div className="card-content">
                      <h3>Total Expenses</h3>
                      <p className="card-amount">{formatCurrency(animatedValues.expense)}</p>
                    </div>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="summary-card savings-card">
                    <div className="card-icon">💰</div>
                    <div className="card-content">
                      <h3>Savings Balance</h3>
                      <p className={`card-amount ${savings < 0 ? 'negative' : ''}`}>
                        {formatCurrency(animatedValues.savings)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Chart Section */}
              <div className="row g-4 mb-4">
                <div className="col-12">
                  <div className="chart-card">
                    <h3 className="chart-title">Monthly Income vs Expenses</h3>
                    <div className="chart-container">
                      {monthlyData.map((data, index) => (
                        <div key={index} className="chart-bar-group">
                          <div className="chart-bars">
                            <div 
                              className="chart-bar income-bar" 
                              style={{ height: `${(data.income / maxValue) * 100}%` }}
                              title={`Income: ${formatCurrency(data.income)}`}
                            ></div>
                            <div 
                              className="chart-bar expense-bar" 
                              style={{ height: `${(data.expense / maxValue) * 100}%` }}
                              title={`Expense: ${formatCurrency(data.expense)}`}
                            ></div>
                          </div>
                          <span className="chart-label">{data.month}</span>
                        </div>
                      ))}
                    </div>
                    <div className="chart-legend">
                      <span className="legend-item"><span className="legend-color income"></span> Income</span>
                      <span className="legend-item"><span className="legend-color expense"></span> Expenses</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Transactions */}
              <div className="row">
                <div className="col-12">
                  <div className="transactions-card">
                    <h3 className="card-header">Recent Transactions</h3>
                    <div className="transactions-list">
                      {getRecentTransactions().length > 0 ? (
                        getRecentTransactions().map((transaction) => (
                          <div key={transaction.id} className="transaction-item">
                            <div className="transaction-icon">
                              {transaction.type === 'income' ? '💵' : '💸'}
                            </div>
                            <div className="transaction-details">
                              <h4>{transaction.category}</h4>
                              <p>{new Date(transaction.date).toLocaleDateString('en-IN')}</p>
                            </div>
                            <div className={`transaction-amount ${transaction.type}`}>
                              {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                            </div>
                          </div>
                        ))
                      ) : (
                        <p className="no-transactions">No transactions yet</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Income View */}
          {activeView === 'income' && (
            <div className="income-view fade-in">
              <h1 className="page-title">Income Management</h1>
              
              <div className="row g-4">
                <div className="col-lg-4">
                  <div className="form-card">
                    <h3 className="card-header">Add Income</h3>
                    <form onSubmit={handleAddIncome}>
                      <div className="mb-3">
                        <label className="form-label">Amount (₹)</label>
                        <input
                          type="number"
                          className="form-control"
                          value={newIncome.amount}
                          onChange={(e) => setNewIncome({ ...newIncome, amount: e.target.value })}
                          placeholder="Enter amount"
                          min="0"
                          step="0.01"
                          required
                        />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Category</label>
                        <select
                          className="form-select"
                          value={newIncome.category}
                          onChange={(e) => setNewIncome({ ...newIncome, category: e.target.value })}
                        >
                          {incomeCategories.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                          ))}
                        </select>
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Date</label>
                        <input
                          type="date"
                          className="form-control"
                          value={newIncome.date}
                          onChange={(e) => setNewIncome({ ...newIncome, date: e.target.value })}
                          required
                        />
                      </div>
                      <button type="submit" className="btn-custom btn-income">
                        Add Income
                      </button>
                    </form>
                  </div>
                </div>
                <div className="col-lg-8">
                  <div className="list-card">
                    <h3 className="card-header">Income History</h3>
                    <div className="transactions-list">
                      {incomeData.length > 0 ? (
                        incomeData.map((item) => (
                          <div key={item.id} className="transaction-item">
                            <div className="transaction-icon">💵</div>
                            <div className="transaction-details">
                              <h4>{item.category}</h4>
                              <p>{new Date(item.date).toLocaleDateString('en-IN')}</p>
                            </div>
                            <div className="transaction-amount income">
                              +{formatCurrency(item.amount)}
                            </div>
                          </div>
                        ))
                      ) : (
                        <p className="no-transactions">No income records yet</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Expenses View */}
          {activeView === 'expenses' && (
            <div className="expenses-view fade-in">
              <h1 className="page-title">Expense Management</h1>
              
              <div className="row g-4">
                <div className="col-lg-4">
                  <div className="form-card">
                    <h3 className="card-header">Add Expense</h3>
                    <form onSubmit={handleAddExpense}>
                      <div className="mb-3">
                        <label className="form-label">Amount (₹)</label>
                        <input
                          type="number"
                          className="form-control"
                          value={newExpense.amount}
                          onChange={(e) => setNewExpense({ ...newExpense, amount: e.target.value })}
                          placeholder="Enter amount"
                          min="0"
                          step="0.01"
                          required
                        />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Category</label>
                        <select
                          className="form-select"
                          value={newExpense.category}
                          onChange={(e) => setNewExpense({ ...newExpense, category: e.target.value })}
                        >
                          {expenseCategories.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                          ))}
                        </select>
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Date</label>
                        <input
                          type="date"
                          className="form-control"
                          value={newExpense.date}
                          onChange={(e) => setNewExpense({ ...newExpense, date: e.target.value })}
                          required
                        />
                      </div>
                      <button type="submit" className="btn-custom btn-expense">
                        Add Expense
                      </button>
                    </form>
                  </div>
                </div>
                <div className="col-lg-8">
                  <div className="list-card">
                    <h3 className="card-header">Expense History</h3>
                    <div className="transactions-list">
                      {expenseData.length > 0 ? (
                        expenseData.map((item) => (
                          <div key={item.id} className="transaction-item">
                            <div className="transaction-icon">💸</div>
                            <div className="transaction-details">
                              <h4>{item.category}</h4>
                              <p>{new Date(item.date).toLocaleDateString('en-IN')}</p>
                            </div>
                            <div className="transaction-amount expense">
                              -{formatCurrency(item.amount)}
                            </div>
                          </div>
                        ))
                      ) : (
                        <p className="no-transactions">No expense records yet</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Reports View */}
          {activeView === 'reports' && (
            <div className="reports-view fade-in">
              <h1 className="page-title">Financial Reports</h1>
              
              <div className="row g-4">
                <div className="col-md-6">
                  <div className="report-card">
                    <h3 className="card-header">Income by Category</h3>
                    <div className="category-list">
                      {incomeCategories.map(category => {
                        const categoryTotal = incomeData
                          .filter(item => item.category === category)
                          .reduce((sum, item) => sum + item.amount, 0);
                        const percentage = totalIncome > 0 ? (categoryTotal / totalIncome) * 100 : 0;
                        return (
                          <div key={category} className="category-item">
                            <div className="category-header">
                              <span>{category}</span>
                              <span>{formatCurrency(categoryTotal)}</span>
                            </div>
                            <div className="progress-bar-container">
                              <div 
                                className="progress-bar-fill" 
                                style={{ width: `${percentage}%` }}
                              ></div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="report-card">
                    <h3 className="card-header">Expenses by Category</h3>
                    <div className="category-list">
                      {expenseCategories.map(category => {
                        const categoryTotal = expenseData
                          .filter(item => item.category === category)
                          .reduce((sum, item) => sum + item.amount, 0);
                        const percentage = totalExpense > 0 ? (categoryTotal / totalExpense) * 100 : 0;
                        return (
                          <div key={category} className="category-item">
                            <div className="category-header">
                              <span>{category}</span>
                              <span>{formatCurrency(categoryTotal)}</span>
                            </div>
                            <div className="progress-bar-container">
                              <div 
                                className="progress-bar-fill expense" 
                                style={{ width: `${percentage}%` }}
                              ></div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Settings View */}
          {activeView === 'settings' && (
            <div className="settings-view fade-in">
              <h1 className="page-title">Settings</h1>
              
              <div className="row g-4">
                <div className="col-md-6">
                  <div className="settings-card">
                    <h3 className="card-header">Application Settings</h3>
                    <div className="settings-list">
                      <div className="setting-item">
                        <label>Currency</label>
                        <select className="form-select">
                          <option value="INR">Indian Rupee (₹)</option>
                          <option value="USD">US Dollar ($)</option>
                          <option value="EUR">Euro (€)</option>
                        </select>
                      </div>
                      <div className="setting-item">
                        <label>Theme</label>
                        <select className="form-select">
                          <option value="dark">Dark Theme</option>
                          <option value="light">Light Theme</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="settings-card">
                    <h3 className="card-header">About</h3>
                    <div className="about-content">
                      <p><strong>Personal Finance Dashboard</strong></p>
                      <p>Version 1.0.0</p>
                      <p>A modern, responsive finance management application built with React.</p>
                      <p className="mt-3">
                        <strong>Features:</strong>
                      </p>
                      <ul>
                        <li>Income & Expense Tracking</li>
                        <li>Visual Reports & Charts</li>
                        <li>Category-wise Analysis</li>
                        <li>Real-time Calculations</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;

