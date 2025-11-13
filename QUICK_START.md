# Quick Start Guide - Shoe Store Database Management System

## Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Git** - [Download here](https://git-scm.com/)
- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **MySQL Server** - [Download here](https://www.mysql.com/downloads/mysql/)

---

## Step 1: Clone the Repository

Choose the appropriate command for your operating system:

### Windows (PowerShell or CMD)
```powershell
git clone https://github.com/praveennagu00-commits/dbms_project.git
cd dbms_project
```

### macOS / Linux (Terminal)
```bash
git clone https://github.com/praveennagu00-commits/dbms_project.git
cd dbms_project
```

---

## Step 2: Verify Prerequisites

### Check Node.js and npm Installation

**Windows (PowerShell or CMD):**
```powershell
node --version
npm --version
```

**macOS / Linux (Terminal):**
```bash
node --version
npm --version
```

### Check MySQL Installation

**Windows (PowerShell or CMD):**
```powershell
mysql --version
```

**macOS / Linux (Terminal):**
```bash
mysql --version
```

---

## Step 3: MySQL Setup

### Step 3a: Ensure MySQL Server is Running

**Windows:**
- MySQL typically runs as a service. Check Services app or restart

**macOS:**
```bash
# Using Homebrew
brew services start mysql

# Or manually
mysql.server start
```

**Linux:**
```bash
sudo systemctl start mysql
# or
sudo service mysql start
```

### Step 3b: Initialize the Database

Navigate to the backend directory and run the initialization script:

**Windows (PowerShell or CMD):**
```powershell
cd backend\database
node init-db.js
cd ..\..
```

**macOS / Linux (Terminal):**
```bash
cd backend/database
node init-db.js
cd ../..
```

You should see:
```
✓ Connected to MySQL
✓ Database schema created successfully!
✓ Tables created: Products, Customers, Employees, Suppliers, Orders, Sales
```

---

## Step 4: Environment Configuration

### Create Backend .env File

Create a file named `.env` in the `backend` folder:

**File: `backend/.env`**
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=shoestore
PORT=5000
```

Replace `your_mysql_password` with your actual MySQL root password (leave empty if no password).

### Create Frontend .env File

Create a file named `.env` in the `frontend` folder:

**File: `frontend/.env`**
```
REACT_APP_API_URL=http://localhost:5000/api
```

---

## Step 5: Install Dependencies

### Install Root Dependencies

**Windows (PowerShell or CMD):**
```powershell
npm install
```

**macOS / Linux (Terminal):**
```bash
npm install
```

### Install Backend Dependencies

**Windows (PowerShell or CMD):**
```powershell
cd backend
npm install
cd ..
```

**macOS / Linux (Terminal):**
```bash
cd backend
npm install
cd ..
```

### Install Frontend Dependencies

**Windows (PowerShell or CMD):**
```powershell
cd frontend
npm install
cd ..
```

**macOS / Linux (Terminal):**
```bash
cd frontend
npm install
cd ..
```

---

## Step 6: Run the Application

### Option A: Run Both Frontend and Backend Together (Recommended)

From the root directory:

**Windows (PowerShell or CMD):**
```powershell
npm start
```

**macOS / Linux (Terminal):**
```bash
npm start
```

You should see:
```
[0] Routes loaded successfully
[0] Server is running on port 5000
[0] ✓ Database connected successfully
[1] Compiled successfully!
[1] Local:            http://localhost:3000
```

### Option B: Run Backend and Frontend Separately

**Terminal 1 - Backend:**

**Windows:**
```powershell
cd backend
npm start
```

**macOS / Linux:**
```bash
cd backend
npm start
```

**Terminal 2 - Frontend (open a new terminal):**

**Windows:**
```powershell
cd frontend
npm start
```

**macOS / Linux:**
```bash
cd frontend
npm start
```

---

## Step 7: Access the Application

Open your web browser and navigate to:
```
http://localhost:3000
```

---

## Application Features

### Dashboard
- View store statistics and key metrics
- See total products, customers, sales, and orders
- View total revenue

### Products
- Browse all shoe inventory
- Add new products
- Update product information
- Delete products

### Customers
- Manage customer database
- Add new customers
- Update customer information

### Sales
- Create and track sales transactions
- View sales history

### Suppliers
- Manage supplier information
- Add new suppliers
- Update supplier details

### Orders
- Place orders with suppliers
- Track order status

### Employees
- Manage employee records
- Add new employees
- Update employee information

---

## Troubleshooting

### Database Connection Error
**Error:** "Access denied for user 'root'@'localhost'"

**Solution:**
1. Check your MySQL password in `backend/.env`
2. Verify MySQL is running
3. Ensure the database user has correct permissions

**Windows:**
```powershell
mysql -u root -p
```

**macOS / Linux:**
```bash
mysql -u root -p
```

### Port Already in Use

**Windows:**
```powershell
Get-Process node | Stop-Process -Force
```

**macOS / Linux:**
```bash
lsof -i :5000
kill -9 <PID>
```

### CORS Errors
**Error:** "Access to XMLHttpRequest blocked by CORS policy"

**Solution:** Ensure backend is running on port 5000 and `frontend/.env` has:
```
REACT_APP_API_URL=http://localhost:5000/api
```

### Module Not Found

**Windows:**
```powershell
cd backend
rm -r node_modules package-lock.json
npm install
cd ..
```

**macOS / Linux:**
```bash
cd backend
rm -rf node_modules package-lock.json
npm install
cd ..
```

### MySQL Issues

**macOS - Permission Denied:**
```bash
sudo mysql -u root -p
```

**Linux - Service not running:**
```bash
sudo systemctl start mysql
```

---

## Production Build

**Windows:**
```powershell
cd frontend
npm run build
```

**macOS / Linux:**
```bash
cd frontend
npm run build
```

---

## Development Mode with Auto-Reload

**Windows:**
```powershell
cd backend
npm run dev
```

**macOS / Linux:**
```bash
cd backend
npm run dev
```

---

## Additional Resources

- [Node.js Documentation](https://nodejs.org/en/docs/)
- [React Documentation](https://react.dev/)
- [Express.js Documentation](https://expressjs.com/)
- [MySQL Documentation](https://dev.mysql.com/doc/)
- [Git Documentation](https://git-scm.com/doc)

