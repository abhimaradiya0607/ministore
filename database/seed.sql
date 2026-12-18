CREATE TABLE products (
    id          SERIAL PRIMARY KEY,
    name        TEXT NOT NULL,
    category    TEXT NOT NULL,
    price       DECIMAL(10, 2) NOT NULL,
    created_at  TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO products (name, category, price) VALUES
    ('Wireless Bluetooth Mouse', 'Electronics', 799.00),
    ('Mechanical Keyboard', 'Electronics', 3499.00),
    ('USB-C Fast Charger 25W', 'Electronics', 1299.50),
    ('Cotton Crew-Neck T-Shirt', 'Clothing', 599.00),
    ('Slim Fit Denim Jeans', 'Clothing', 1499.00),
    ('Running Shoes', 'Footwear', 2499.00),
    ('Ergonomic Office Chair', 'Furniture', 8999.00),
    ('LED Desk Lamp', 'Home & Kitchen', 1199.00),
    ('Stainless Steel Water Bottle', 'Home & Kitchen', 649.00),
    ('Atomic Habits (Paperback)', 'Books', 399.00),
    ('Clean Code (Paperback)', 'Books', 899.00),
    ('Non-Slip Yoga Mat', 'Sports & Fitness', 1299.00);