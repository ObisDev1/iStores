-- Update existing products to use Naira pricing (multiply by 500 for conversion)
UPDATE products SET 
  retail_price = retail_price * 500,
  wholesale_price = wholesale_price * 500;

-- Insert new products with Naira pricing
INSERT INTO products (name, description, category, retail_price, wholesale_price, stock_quantity, images) VALUES
('Backwood Cigars', 'Premium natural leaf cigars', 'Tobacco', 7500.00, 6000.00, 25, ARRAY['https://example.com/backwood.jpg']),
('Maltina Malt Drink', 'Non-alcoholic malt beverage 330ml', 'Beverages', 1250.00, 1000.00, 100, ARRAY['https://example.com/maltina.jpg']),
('Guinness Pack (6 bottles)', 'Premium stout beer 6-pack 330ml each', 'Beverages', 9000.00, 7500.00, 30, ARRAY['https://example.com/guinness-pack.jpg']),
('Water Bottle Pack (12 bottles)', 'Pure drinking water 500ml 12-pack', 'Beverages', 4000.00, 3250.00, 50, ARRAY['https://example.com/water-pack.jpg']);