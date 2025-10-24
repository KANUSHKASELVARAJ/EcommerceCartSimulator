-- ===========================
-- Products Table
-- ===========================
INSERT INTO product (category, description, image_url, mrp, name, price, stock) VALUES
('Electronics','Affordable earbuds with decent sound','https://placehold.co/200x200',999.0,'Budget Earbuds',599.0,100),
('Clothing','Comfort cotton tee','https://placehold.co/200x200',499.0,'Classic T-Shirt',299.0,200),
('Home','Energy efficient smart bulb','https://placehold.co/200x200',599.0,'Smart LED Bulb',349.0,150),
('Home','Keep drinks cool','https://placehold.co/200x200',399.0,'Stainless Water Bottle',199.0,300),
('Electronics','Portable power on a budget','https://placehold.co/200x200',1299.0,'Budget Powerbank 10000mAh',799.0,80),
('Footwear','Lightweight running shoes','https://placehold.co/200x200',1999.0,'Running Shoes',1499.0,50),
('Electronics','Ergonomic wireless mouse','https://placehold.co/200x200',999.0,'Wireless Mouse',699.0,120),
('Home','Ceramic mug for daily use','https://placehold.co/200x200',399.0,'Coffee Mug',249.0,200),
('Clothing','Classic denim jeans','https://placehold.co/200x200',1299.0,'Jeans Pants',799.0,100),
('Electronics','Feature-packed smartwatch','https://placehold.co/200x200',3999.0,'Smart Watch',2999.0,60);

-- ===========================
-- Orders Table
-- ===========================
INSERT INTO orders (address, created_at, status, total_amount, tracking_id) VALUES
('123 Main Street, Chennai','2025-10-10 10:00:00','PLACED',1997.0,'TRK12345'),
('456 Park Avenue, Mumbai','2025-10-10 11:00:00','PLACED',2086.0,'TRK12346'),
('789 Lake Road, Bangalore','2025-10-10 12:00:00','DELIVERED',2496.0,'TRK12347');

-- ===========================
-- Cart_Item Table
-- ===========================
INSERT INTO cart_item (quantity, product_id, order_id) VALUES
(2, 1, 1),
(1, 5, 1),
(3, 2, 2),
(1, 7, 2),
(2, 3, 3),
(4, 8, 3),
(1, 4, 1),   -- Added Stainless Water Bottle
(2, 6, 2),   -- Added Running Shoes
(1, 10, 3);  -- Added Smart Watch
(1,9,1);