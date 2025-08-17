-- Add 2 more premium drinks to bar_drinks table
INSERT INTO bar_drinks (name, description, price, category, alcohol_content, images) VALUES
('Louis XIII Cognac', 'Ultra-premium cognac aged up to 100 years in tierçons', 250000.00, 'Cognac', 40.0, ARRAY['https://example.com/louis-xiii.jpg']),
('Armand de Brignac Ace of Spades', 'Luxury champagne with gold bottle finish', 150000.00, 'Champagne', 12.5, ARRAY['https://example.com/armand-de-brignac.jpg']);