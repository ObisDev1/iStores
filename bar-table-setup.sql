-- Create bar_drinks table
CREATE TABLE bar_drinks (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  category TEXT NOT NULL,
  alcohol_content DECIMAL(4,2),
  images TEXT[],
  is_available BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Insert premium drinks data
INSERT INTO bar_drinks (name, description, price, category, alcohol_content, images) VALUES
('Hennessy VSOP', 'Premium cognac with rich amber color and complex flavors', 45000.00, 'Cognac', 40.0, ARRAY['https://example.com/hennessy-vsop.jpg']),
('Dom Pérignon', 'Legendary champagne with exceptional elegance and finesse', 85000.00, 'Champagne', 12.5, ARRAY['https://example.com/dom-perignon.jpg']),
('Macallan 18', 'Single malt Scotch whisky aged for 18 years in sherry oak casks', 120000.00, 'Whisky', 43.0, ARRAY['https://example.com/macallan-18.jpg']),
('Grey Goose', 'Premium French vodka distilled from French wheat', 35000.00, 'Vodka', 40.0, ARRAY['https://example.com/grey-goose.jpg']),
('Rémy Martin XO', 'Exceptional cognac blend of up to 400 eaux-de-vie', 75000.00, 'Cognac', 40.0, ARRAY['https://example.com/remy-martin-xo.jpg']),
('Johnnie Walker Blue', 'Rare and exceptional blended Scotch whisky', 65000.00, 'Whisky', 40.0, ARRAY['https://example.com/johnnie-walker-blue.jpg']),
('Cristal Champagne', 'Prestigious champagne with crystal-clear bottle', 95000.00, 'Champagne', 12.0, ARRAY['https://example.com/cristal-champagne.jpg']),
('Patrón Silver', 'Ultra-premium tequila made from 100% Weber Blue Agave', 40000.00, 'Tequila', 40.0, ARRAY['https://example.com/patron-silver.jpg']),
('Chivas Regal 25', 'Luxury blended Scotch whisky aged for 25 years', 80000.00, 'Whisky', 40.0, ARRAY['https://example.com/chivas-regal-25.jpg']),
('Beluga Gold Line', 'Premium Russian vodka with gold flakes', 55000.00, 'Vodka', 40.0, ARRAY['https://example.com/beluga-gold.jpg']),
('Martell Cordon Bleu', 'Classic cognac with distinctive taste and aroma', 30000.00, 'Cognac', 40.0, ARRAY['https://example.com/martell-cordon-bleu.jpg']),
('Moët & Chandon', 'Iconic champagne house with elegant bubbles', 25000.00, 'Champagne', 12.0, ARRAY['https://example.com/moet-chandon.jpg']),
('Glenfiddich 21', 'Single malt Scotch whisky finished in Caribbean rum casks', 70000.00, 'Whisky', 40.0, ARRAY['https://example.com/glenfiddich-21.jpg']);