# 💰 Personal Finance Dashboard

A modern, animated, and fully responsive Personal Finance Dashboard built with React JS, featuring a beautiful dark theme with glassmorphism effects.

## ✨ Features

- 📊 **Dashboard Overview** - Real-time summary of income, expenses, and savings
- 💵 **Income Management** - Add and track income with categories
- 💸 **Expense Management** - Add and track expenses with categories
- 📈 **Visual Reports** - Monthly charts and category-wise analysis
- 🎨 **Modern UI** - Dark theme with glassmorphism and smooth animations
- 📱 **Fully Responsive** - Works perfectly on desktop, tablet, and mobile
- ⚡ **Animated Counters** - Smooth number animations for totals
- 🎯 **No Backend Required** - Pure frontend application with local state

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

### Installation Steps

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Open in Browser**
   - The app will be available at `http://localhost:5173` (or the port shown in terminal)
   - Open this URL in your browser

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
finance-project/
├── index.html          # HTML entry point
├── package.json        # Dependencies and scripts
├── vite.config.js      # Vite configuration
├── README.md          # This file
└── src/
    ├── main.jsx       # React entry point
    ├── App.jsx        # Main application component
    └── styles.css     # All styles and animations
```

## 🎨 Design Features

- **Dark Theme**: Beautiful gradient background with dark color scheme
- **Glassmorphism**: Frosted glass effect on cards with backdrop blur
- **Smooth Animations**: 
  - Page load animations
  - Card hover effects
  - Button ripple effects
  - Animated counters
- **Responsive Design**: Mobile-first approach with collapsible sidebar
- **Modern Typography**: Poppins font from Google Fonts

## 💻 Technology Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Bootstrap 5** - Grid system and utilities
- **CSS3** - Custom styling and animations
- **HTML5** - Semantic markup

## 📱 Responsive Breakpoints

- **Desktop**: Full sidebar and multi-column layout
- **Tablet**: Collapsible sidebar, optimized card layout
- **Mobile**: Stacked cards, hamburger menu

## 🎯 Usage

1. **Dashboard**: View summary cards, monthly chart, and recent transactions
2. **Income**: Add new income entries with amount, category, and date
3. **Expenses**: Add new expense entries with amount, category, and date
4. **Reports**: View category-wise breakdown of income and expenses
5. **Settings**: Configure application preferences

## 💡 Key Features Explained

### Animated Counters
The total income, expenses, and savings values animate from 0 to their actual values on page load.

### Monthly Chart
Visual representation of income vs expenses for each month using CSS-based bar charts.

### Recent Transactions
Automatically sorted list showing the 5 most recent transactions (income or expense).

### Category Analysis
Progress bars showing the percentage distribution of income and expenses by category.

## 🔧 Customization

### Change Currency
Edit the `formatCurrency` function in `App.jsx` to change the currency format.

### Modify Categories
Update the `incomeCategories` and `expenseCategories` arrays in `App.jsx`.

### Change Theme Colors
Modify CSS variables in `styles.css` under `:root` selector.

## 📝 Notes

- All data is stored in React state (no persistence)
- Data resets on page refresh
- This is a frontend-only application
- Perfect for portfolio projects and learning React

## 🎓 Learning Points

This project demonstrates:
- React Hooks (useState, useEffect)
- Functional components
- Conditional rendering
- Form handling
- Array methods (map, filter, reduce)
- CSS animations and transitions
- Responsive design principles
- Modern UI/UX patterns

## 📄 License

This project is open source and available for educational purposes.

## 👨‍💻 Developer

Built as a portfolio project showcasing modern React development skills.

---

**Enjoy managing your finances! 💰**

