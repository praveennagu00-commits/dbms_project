# Quick Start Guide

## Step 1: Database Setup

1. Make sure MySQL is running on your system
2. Open MySQL command line or MySQL Workbench
3. Run the schema file:
   ```bash
   mysql -u root -p < backend/database/schema.sql
   ```
   Or copy and paste the contents of `backend/database/schema.sql` into your MySQL client

## Step 2: Backend Setup

1. Navigate to backend folder:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file:
   ```bash
   # Copy the example and update with your MySQL credentials
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=shoe_store
   PORT=5000
   ```

4. Start the backend server:
   ```bash
   npm start
   # Or for development with auto-reload:
   npm run dev
   ```

   You should see: `Server is running on port 5000`

## Step 3: Frontend Setup

1. Open a new terminal and navigate to frontend folder:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. (Optional) Create `.env` file if backend is on different port:
   ```bash
   REACT_APP_API_URL=http://localhost:5000/api
   ```

4. Start the frontend:
   ```bash
   npm start
   ```

   The app will open automatically at `http://localhost:3000`

## Step 4: Using the Application

1. **Dashboard**: View store statistics
2. **Products**: Manage shoe inventory
3. **Customers**: Add and manage customers
4. **Sales**: Create sales transactions
5. **Suppliers**: Manage supplier information
6. **Orders**: Place orders with suppliers
7. **Employees**: Manage employee records

## Troubleshooting

- **Database connection error**: Check your MySQL credentials in `.env` file
- **Port already in use**: Change the PORT in backend `.env` file
- **CORS errors**: Make sure backend is running on port 5000
- **Module not found**: Run `npm install` in both backend and frontend directories

