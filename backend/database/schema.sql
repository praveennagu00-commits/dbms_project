-- Create Database
CREATE DATABASE IF NOT EXISTS shoestore;
USE shoestore;

-- Products Table
CREATE TABLE IF NOT EXISTS Products (
    ProductID INT AUTO_INCREMENT PRIMARY KEY,
    Brand VARCHAR(100) NOT NULL,
    Model VARCHAR(100) NOT NULL,
    Size INT NOT NULL,
    Color VARCHAR(50) NOT NULL,
    Price DECIMAL(10, 2) NOT NULL,
    StockQuantity INT NOT NULL DEFAULT 0,
    CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UpdatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Customers Table
CREATE TABLE IF NOT EXISTS Customers (
    CustomerID INT AUTO_INCREMENT PRIMARY KEY,
    Name VARCHAR(100) NOT NULL,
    ContactNumber VARCHAR(20),
    Email VARCHAR(100),
    Address TEXT,
    LoyaltyPoints INT DEFAULT 0,
    CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Employees Table
CREATE TABLE IF NOT EXISTS Employees (
    EmployeeID INT AUTO_INCREMENT PRIMARY KEY,
    Name VARCHAR(100) NOT NULL,
    Role VARCHAR(50) NOT NULL,
    ContactNumber VARCHAR(20),
    Email VARCHAR(100),
    Schedule VARCHAR(100),
    CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Suppliers Table
CREATE TABLE IF NOT EXISTS Suppliers (
    SupplierID INT AUTO_INCREMENT PRIMARY KEY,
    SupplierName VARCHAR(100) NOT NULL,
    ContactPerson VARCHAR(100),
    Phone VARCHAR(20),
    Email VARCHAR(100),
    Address TEXT,
    CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Sales Table
CREATE TABLE IF NOT EXISTS Sales (
    SaleID INT AUTO_INCREMENT PRIMARY KEY,
    SaleDate DATETIME DEFAULT CURRENT_TIMESTAMP,
    CustomerID INT,
    TotalAmount DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (CustomerID) REFERENCES Customers(CustomerID) ON DELETE SET NULL
);

-- SalesDetails Table
CREATE TABLE IF NOT EXISTS SalesDetails (
    SaleDetailID INT AUTO_INCREMENT PRIMARY KEY,
    SaleID INT NOT NULL,
    ProductID INT NOT NULL,
    Quantity INT NOT NULL,
    Price DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (SaleID) REFERENCES Sales(SaleID) ON DELETE CASCADE,
    FOREIGN KEY (ProductID) REFERENCES Products(ProductID) ON DELETE CASCADE
);

-- Orders Table
CREATE TABLE IF NOT EXISTS Orders (
    OrderID INT AUTO_INCREMENT PRIMARY KEY,
    SupplierID INT NOT NULL,
    OrderDate DATETIME DEFAULT CURRENT_TIMESTAMP,
    TotalAmount DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (SupplierID) REFERENCES Suppliers(SupplierID) ON DELETE CASCADE
);

-- OrderDetails Table
CREATE TABLE IF NOT EXISTS OrderDetails (
    OrderDetailID INT AUTO_INCREMENT PRIMARY KEY,
    OrderID INT NOT NULL,
    ProductID INT NOT NULL,
    Quantity INT NOT NULL,
    Price DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (OrderID) REFERENCES Orders(OrderID) ON DELETE CASCADE,
    FOREIGN KEY (ProductID) REFERENCES Products(ProductID) ON DELETE CASCADE
);

-- Insert Sample Data
INSERT INTO Products (Brand, Model, Size, Color, Price, StockQuantity) VALUES
('Nike', 'Air Max', 42, 'Black', 129.99, 50),
('Adidas', 'Ultraboost', 43, 'White', 149.99, 30),
('Puma', 'RS-X', 41, 'Red', 89.99, 25),
('Nike', 'Air Force 1', 44, 'White', 99.99, 40),
('Adidas', 'Stan Smith', 42, 'Green', 79.99, 35);

INSERT INTO Customers (Name, ContactNumber, Email, Address, LoyaltyPoints) VALUES
('John Doe', '123-456-7890', 'john@example.com', '123 Main St', 100),
('Jane Smith', '234-567-8901', 'jane@example.com', '456 Oak Ave', 50),
('Bob Johnson', '345-678-9012', 'bob@example.com', '789 Pine Rd', 200);

INSERT INTO Employees (Name, Role, ContactNumber, Email, Schedule) VALUES
('Alice Brown', 'Manager', '111-222-3333', 'alice@store.com', 'Mon-Fri 9-5'),
('Charlie Wilson', 'Sales Associate', '222-333-4444', 'charlie@store.com', 'Tue-Sat 10-6');

INSERT INTO Suppliers (SupplierName, ContactPerson, Phone, Email, Address) VALUES
('Shoe Distributors Inc', 'Mike Johnson', '555-111-2222', 'mike@distributors.com', '100 Warehouse Blvd'),
('Footwear Supply Co', 'Sarah Davis', '555-222-3333', 'sarah@footwear.com', '200 Supply St');

