# Shoe Store E-commerce Application

A full-stack e-commerce application for managing a shoe store with React frontend, Node.js backend, and MySQL database.

## Features

- **Products Management**: Add, edit, delete, and view shoe products
- **Customer Management**: Manage customer information and loyalty points
- **Sales Management**: Process sales transactions with multiple items
- **Supplier Management**: Track supplier information
- **Order Management**: Place orders with suppliers and manage inventory
- **Employee Management**: Maintain employee records and schedules
- **Dashboard**: View store statistics and metrics

## Tech Stack

- **Frontend**: React 18, React Router, Axios
- **Backend**: Node.js, Express.js
- **Database**: MySQL
- **Styling**: CSS3 with modern design

## Project Structure

```
DBMS/
├── backend/
│   ├── database/
│   │   ├── db.js          # Database connection
│   │   └── schema.sql     # Database schema
│   ├── routes/
│   │   ├── products.js
│   │   ├── customers.js
│   │   ├── sales.js
│   │   ├── suppliers.js
│   │   ├── orders.js
│   │   └── employees.js
│   ├── server.js          # Express server
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── api/
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── README.md
```

## Database Schema

The application uses the following tables:
- **Products**: Product details (Brand, Model, Size, Color, Price, StockQuantity)
- **Customers**: Customer information with loyalty points
- **Sales**: Sales transactions
- **SalesDetails**: Individual items in each sale
- **Suppliers**: Supplier information
- **Orders**: Orders placed with suppliers
- **OrderDetails**: Items in each order
- **Employees**: Employee records

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MySQL (v8.0 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file (copy from `.env.example`):
```bash
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=shoe_store
PORT=5000
```

4. Create the database and run the schema:
```bash
mysql -u root -p < database/schema.sql
```

5. Start the backend server:
```bash
npm start
# or for development with auto-reload:
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file (optional, defaults to localhost:5000):
```bash
REACT_APP_API_URL=http://localhost:5000/api
```

4. Start the frontend development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create new product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Customers
- `GET /api/customers` - Get all customers
- `GET /api/customers/:id` - Get customer by ID
- `POST /api/customers` - Create new customer
- `PUT /api/customers/:id` - Update customer
- `DELETE /api/customers/:id` - Delete customer

### Sales
- `GET /api/sales` - Get all sales
- `GET /api/sales/:id` - Get sale by ID with details
- `POST /api/sales` - Create new sale
- `DELETE /api/sales/:id` - Delete sale

### Suppliers
- `GET /api/suppliers` - Get all suppliers
- `GET /api/suppliers/:id` - Get supplier by ID
- `POST /api/suppliers` - Create new supplier
- `PUT /api/suppliers/:id` - Update supplier
- `DELETE /api/suppliers/:id` - Delete supplier

### Orders
- `GET /api/orders` - Get all orders
- `GET /api/orders/:id` - Get order by ID with details
- `POST /api/orders` - Create new order
- `DELETE /api/orders/:id` - Delete order

### Employees
- `GET /api/employees` - Get all employees
- `GET /api/employees/:id` - Get employee by ID
- `POST /api/employees` - Create new employee
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee

## Features

- **Inventory Management**: Automatic stock updates when sales are made or orders are received
- **Loyalty Points**: Customers earn loyalty points based on purchase amounts
- **Transaction Management**: Complete sales and order processing with multiple items
- **Responsive Design**: Modern UI that works on desktop and mobile devices

## License

ISC

