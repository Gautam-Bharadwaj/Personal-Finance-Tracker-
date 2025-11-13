import { useState, useEffect } from 'react'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'
import { Doughnut } from 'react-chartjs-2'

ChartJS.register(ArcElement, Tooltip, Legend)

function App() {
  const [entries, setEntries] = useState([])

  // Load entries from localStorage on mount
  useEffect(() => {
    const savedEntries = localStorage.getItem('financeEntries')
    if (savedEntries) {
      setEntries(JSON.parse(savedEntries))
    }
  }, [])

  // Save entries to localStorage whenever entries change
  useEffect(() => {
    localStorage.setItem('financeEntries', JSON.stringify(entries))
  }, [entries])

  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    type: 'income'
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.description.trim() || !formData.amount || parseFloat(formData.amount) <= 0) {
      alert('Please enter a valid description and amount')
      return
    }

    const newEntry = {
      id: Date.now(),
      description: formData.description.trim(),
      amount: parseFloat(formData.amount),
      type: formData.type,
      date: new Date().toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    }

    setEntries(prev => [...prev, newEntry])
    setFormData({
      description: '',
      amount: '',
      type: 'income'
    })
  }

  const handleDelete = (id) => {
    setEntries(prev => prev.filter(entry => entry.id !== id))
  }

  // Calculate totals
  const totalIncome = entries
    .filter(entry => entry.type === 'income')
    .reduce((sum, entry) => sum + entry.amount, 0)

  const totalExpenses = entries
    .filter(entry => entry.type === 'expense')
    .reduce((sum, entry) => sum + entry.amount, 0)

  const balance = totalIncome - totalExpenses

  // Chart data
  const chartData = {
    labels: ['Income', 'Expenses'],
    datasets: [
      {
        label: 'Amount',
        data: [totalIncome, totalExpenses],
        backgroundColor: [
          'rgba(40, 167, 69, 0.8)',
          'rgba(220, 53, 69, 0.8)',
        ],
        borderColor: [
          'rgba(40, 167, 69, 1)',
          'rgba(220, 53, 69, 1)',
        ],
        borderWidth: 2,
      },
    ],
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 24,
          font: {
            size: 14,
            weight: '600',
            family: 'Inter, sans-serif'
          },
          usePointStyle: true,
          pointStyle: 'circle'
        }
      },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.98)',
        padding: 12,
        titleFont: {
          size: 14,
          weight: '600',
          family: 'Inter, sans-serif',
          color: '#f8fafc'
        },
        bodyFont: {
          size: 14,
          weight: '500',
          family: 'Inter, sans-serif',
          color: '#cbd5e1'
        },
        borderColor: 'rgba(6, 182, 212, 0.3)',
        borderWidth: 1,
        cornerRadius: 8,
        displayColors: true,
        boxPadding: 6,
        callbacks: {
          label: function(context) {
            const label = context.label || ''
            const value = context.parsed || 0
            const total = context.dataset.data.reduce((a, b) => a + b, 0)
            const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : 0
            return `${label}: ₹${value.toFixed(2)} (${percentage}%)`
          }
        }
      }
    },
    cutout: '65%'
  }

  return (
    <div className="app">
      <h1>Personal Finance Tracker</h1>

      {/* Balance Section */}
      <div className="balance-section">
        <h2>Current Balance</h2>
        <div className="balance-amount">
          {balance >= 0 ? '+' : ''}₹{balance.toFixed(2)}
        </div>
        <div style={{ fontSize: '0.875rem', opacity: 0.9, marginTop: '8px' }}>
          {balance >= 0 ? 'Positive balance' : 'Negative balance'}
        </div>
      </div>

      {/* Statistics Grid */}
      <div className="stats-grid">
        <div className="stat-card income">
          <h3>Total Income</h3>
          <div className="stat-value">₹{totalIncome.toFixed(2)}</div>
        </div>
        <div className="stat-card expense">
          <h3>Total Expenses</h3>
          <div className="stat-value">₹{totalExpenses.toFixed(2)}</div>
        </div>
      </div>

      {/* Chart Section */}
      <div className="chart-section">
        <h2>Income vs Expenses</h2>
        <div className="chart-container">
          {totalIncome > 0 || totalExpenses > 0 ? (
            <Doughnut data={chartData} options={chartOptions} />
          ) : (
            <div className="empty-state">
              <p>No data to display. Add some entries to see the chart!</p>
            </div>
          )}
        </div>
      </div>

      {/* Form Section */}
      <div className="form-section">
        <h2>Add New Entry</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="type">Type</label>
            <select
              id="type"
              name="type"
              value={formData.type}
              onChange={handleInputChange}
            >
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <input
              type="text"
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="e.g., Salary, Groceries, Rent..."
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="amount">Amount (₹)</label>
            <input
              type="number"
              id="amount"
              name="amount"
              value={formData.amount}
              onChange={handleInputChange}
              placeholder="0.00"
              step="0.01"
              min="0.01"
              required
            />
          </div>

          <div className="button-group">
            <button
              type="submit"
              className={`btn ${formData.type === 'income' ? 'btn-income' : 'btn-expense'}`}
            >
              Add {formData.type === 'income' ? 'Income' : 'Expense'}
            </button>
          </div>
        </form>
      </div>

      {/* Entries List */}
      <div className="entries-section">
        <h2>Recent Entries</h2>
        {entries.length === 0 ? (
          <div className="empty-state">
            <p>No entries yet. Start by adding an income or expense!</p>
          </div>
        ) : (
          <div className="entries-list">
            {entries.slice().reverse().map(entry => (
              <div key={entry.id} className={`entry-item ${entry.type}`}>
                <div className="entry-details">
                  <div className="entry-description">{entry.description}</div>
                  <div className="entry-date">{entry.date}</div>
                </div>
                <div className="entry-amount">
                  {entry.type === 'income' ? '+' : '-'}₹{entry.amount.toFixed(2)}
                </div>
                <button
                  className="btn-delete"
                  onClick={() => handleDelete(entry.id)}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default App

