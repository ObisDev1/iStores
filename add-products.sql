-- Insert new products into the products table
INSERT INTO products (name, description, category, retail_price, wholesale_price, stock_quantity, images) VALUES
('Backwood Cigars', 'Premium natural leaf cigars', 'Tobacco', 15.00, 12.00, 25, ARRAY['https://example.com/backwood.jpg']),
('Maltina Malt Drink', 'Non-alcoholic malt beverage 330ml', 'Beverages', 2.50, 2.00, 100, ARRAY['https://example.com/maltina.jpg']),
('Guinness Pack (6 bottles)', 'Premium stout beer 6-pack 330ml each', 'Beverages', 18.00, 15.00, 30, ARRAY['https://example.com/guinness-pack.jpg']),
('Water Bottle Pack (12 bottles)', 'Pure drinking water 500ml 12-pack', 'Beverages', 8.00, 6.50, 50, ARRAY['https://example.com/water-pack.jpg']);