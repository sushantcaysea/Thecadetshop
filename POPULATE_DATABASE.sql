-- Complete Product Population for The Cadet Shop
-- Run this in Supabase SQL Editor to get all products

-- Insert all products for interview demo
INSERT INTO products (name, description, price, compare_at_price, category, subcategory, brand, sizes, colors, material, stock_count, sku, tags, rating, review_count, image_url, images, shipping_notes, care_instructions, featured, is_new, is_best_seller) VALUES 

-- Cadet Uniforms (using your actual images)
('Elite Cadet Dress Uniform', 'Premium dress uniform for formal ceremonies and parades. Includes jacket, trousers, and accessories.', 299.99, 349.99, 'Cadet Uniforms', 'Dress Uniforms', 'MilSpec Pro', ARRAY['XS','S','M','L','XL','XXL'], ARRAY['Navy Blue','Black'], 'Wool Blend', 15, 'CDU-001', ARRAY['dress','formal','ceremony'], 4.8, 127, '/images/Hooded_Canvas_Jacket_Army_new__11453.webp', ARRAY['/images/Hooded_Canvas_Jacket_Army_new__11453.webp'], 'Ships within 2-3 business days', 'Dry clean only', true, false, true),

('Combat Training Uniform', 'Durable combat uniform designed for field training and tactical exercises.', 89.99, 109.99, 'Cadet Uniforms', 'Combat Uniforms', 'TacForce', ARRAY['XS','S','M','L','XL','XXL'], ARRAY['Olive Drab','Woodland Camo','Digital Camo'], 'Cotton/Polyester Ripstop', 45, 'CTU-002', ARRAY['combat','training','tactical'], 4.6, 89, '/images/m26760540095_1.avif', ARRAY['/images/m26760540095_1.avif'], 'Ships within 1-2 business days', 'Machine wash cold, tumble dry low', true, true, false),

('Cadet Service Uniform', 'Standard service uniform for daily wear and training activities.', 159.99, 189.99, 'Cadet Uniforms', 'Service Uniforms', 'CadetGear', ARRAY['XS','S','M','L','XL','XXL'], ARRAY['Army Green','Navy Blue'], 'Cotton/Polyester Blend', 32, 'CSU-003', ARRAY['service','daily','standard'], 4.5, 156, '/images/image.jpg', ARRAY['/images/image.jpg'], 'Ships within 2-3 business days', 'Machine wash warm, iron as needed', false, false, false),

('Military Field Jacket', 'Weather-resistant field jacket with multiple pockets and reinforced shoulders.', 199.99, 229.99, 'Cadet Uniforms', 'Field Jackets', 'MilTech', ARRAY['S','M','L','XL','XXL'], ARRAY['Olive Drab','Black','Coyote Brown'], 'Canvas/Nylon', 22, 'MFJ-004', ARRAY['field','weather','tactical'], 4.6, 134, '/images/Hooded_Canvas_Jacket_Army_new__11453.webp', ARRAY['/images/Hooded_Canvas_Jacket_Army_new__11453.webp'], 'Ships within 2-3 business days', 'Machine wash cold, tumble dry low', false, false, false),

-- Police Uniforms
('Police Patrol Uniform', 'Professional patrol uniform meeting department standards.', 179.99, 199.99, 'Police Uniforms', 'Patrol Uniforms', 'LawPro', ARRAY['XS','S','M','L','XL','XXL','3XL'], ARRAY['Navy Blue','Black','Dark Gray'], 'Polyester Blend', 28, 'PPU-004', ARRAY['police','patrol','professional'], 4.7, 203, '/images/placeholder.svg', ARRAY['/images/placeholder.svg'], 'Ships within 2-3 business days', 'Machine wash cold, hang dry', false, false, true),

('Tactical Police Uniform', 'Heavy-duty tactical uniform for special operations and SWAT teams.', 249.99, 289.99, 'Police Uniforms', 'Tactical Uniforms', 'TacOps', ARRAY['S','M','L','XL','XXL'], ARRAY['Black','Dark Navy','Charcoal'], 'Ripstop Fabric', 18, 'TPU-005', ARRAY['tactical','swat','operations'], 4.9, 78, '/images/placeholder.svg', ARRAY['/images/placeholder.svg'], 'Ships within 3-5 business days', 'Machine wash cold, air dry', true, true, true),

-- Tactical Outerwear
('Military Field Jacket', 'Weather-resistant field jacket with multiple pockets and reinforced shoulders.', 199.99, 229.99, 'Tactical Outerwear', 'Field Jackets', 'MilTech', ARRAY['S','M','L','XL','XXL'], ARRAY['Olive Drab','Black','Coyote Brown'], 'Canvas/Nylon', 22, 'MFJ-006', ARRAY['field','weather','tactical'], 4.6, 134, '/images/placeholder.svg', ARRAY['/images/placeholder.svg'], 'Ships within 2-3 business days', 'Machine wash cold, tumble dry low', false, false, false),

('Tactical Vest Carrier', 'Modular vest carrier system compatible with standard armor plates.', 149.99, 179.99, 'Tactical Outerwear', 'Vest Carriers', 'ArmorTech', ARRAY['S','M','L','XL'], ARRAY['Black','Coyote','Multicam'], 'Cordura Nylon', 35, 'TVC-007', ARRAY['vest','armor','modular'], 4.8, 167, '/images/placeholder.svg', ARRAY['/images/placeholder.svg'], 'Ships within 1-2 business days', 'Spot clean only', true, false, true),

-- Boots and Footwear
('Combat Tactical Boots', 'Durable tactical boots with steel toe and slip-resistant sole.', 129.99, 149.99, 'Boots and Footwear', 'Combat Boots', 'BootForce', ARRAY['7','8','9','10','11','12','13'], ARRAY['Black','Coyote Brown'], 'Leather/Nylon', 42, 'CTB-008', ARRAY['combat','tactical','steel toe'], 4.7, 298, '/images/placeholder.svg', ARRAY['/images/placeholder.svg'], 'Ships within 2-3 business days', 'Clean with damp cloth, air dry', true, false, true),

('Military Dress Shoes', 'High-gloss dress shoes for formal ceremonies and inspections.', 89.99, 109.99, 'Boots and Footwear', 'Dress Shoes', 'MilShine', ARRAY['7','8','9','10','11','12','13'], ARRAY['Black','Brown'], 'Genuine Leather', 25, 'MDS-009', ARRAY['dress','formal','ceremony'], 4.5, 89, '/images/placeholder.svg', ARRAY['/images/placeholder.svg'], 'Ships within 2-3 business days', 'Polish regularly, store with shoe trees', false, false, false),

-- Headwear
('Military Beret', 'Authentic military beret with proper shaping and insignia attachment.', 34.99, 39.99, 'Headwear', 'Berets', 'HeadGear Pro', ARRAY['S','M','L','XL'], ARRAY['Black','Maroon','Green'], 'Wool Felt', 67, 'MB-010', ARRAY['beret','military','insignia'], 4.4, 156, '/images/placeholder.svg', ARRAY['/images/placeholder.svg'], 'Ships within 1-2 business days', 'Dry clean recommended', false, false, false),

('Tactical Cap', 'Adjustable tactical cap with velcro patches and moisture-wicking fabric.', 24.99, 29.99, 'Headwear', 'Tactical Caps', 'TacHead', ARRAY['One Size'], ARRAY['Black','Coyote','Multicam','Navy'], 'Cotton/Polyester', 89, 'TC-011', ARRAY['tactical','cap','patches'], 4.3, 234, '/images/placeholder.svg', ARRAY['/images/placeholder.svg'], 'Ships within 1-2 business days', 'Machine wash cold, air dry', false, true, false),

-- Rank Insignia and Patches
('Officer Rank Insignia Set', 'Complete set of officer rank insignia for dress and service uniforms.', 45.99, 54.99, 'Rank Insignia and Patches', 'Officer Insignia', 'RankCraft', ARRAY['One Size'], ARRAY['Gold','Silver'], 'Metal/Enamel', 156, 'ORI-012', ARRAY['officer','rank','insignia'], 4.6, 78, '/images/placeholder.svg', ARRAY['/images/placeholder.svg'], 'Ships within 1-2 business days', 'Clean with soft cloth', false, false, false),

('Unit Patch Collection', 'Authentic unit patches for various military and law enforcement divisions.', 12.99, 15.99, 'Rank Insignia and Patches', 'Unit Patches', 'PatchWorks', ARRAY['One Size'], ARRAY['Various'], 'Embroidered Fabric', 234, 'UPC-013', ARRAY['patch','unit','division'], 4.2, 345, '/images/placeholder.svg', ARRAY['/images/placeholder.svg'], 'Ships within 1-2 business days', 'Iron-on or sew-on application', false, false, false),

-- Belts and Holsters
('Tactical Duty Belt', 'Heavy-duty tactical belt with quick-release buckle and MOLLE compatibility.', 79.99, 94.99, 'Belts and Holsters', 'Duty Belts', 'BeltTech', ARRAY['S','M','L','XL','XXL'], ARRAY['Black','Coyote Brown'], 'Nylon Webbing', 45, 'TDB-014', ARRAY['tactical','duty','molle'], 4.7, 167, '/images/placeholder.svg', ARRAY['/images/placeholder.svg'], 'Ships within 2-3 business days', 'Spot clean as needed', false, false, true),

('Leather Service Holster', 'Premium leather holster for service pistols with retention system.', 119.99, 139.99, 'Belts and Holsters', 'Service Holsters', 'HolsterCraft', ARRAY['Right Hand','Left Hand'], ARRAY['Black','Brown'], 'Top Grain Leather', 28, 'LSH-015', ARRAY['holster','leather','retention'], 4.8, 89, '/images/placeholder.svg', ARRAY['/images/placeholder.svg'], 'Ships within 3-5 business days', 'Condition leather regularly', true, false, false),

-- Training Accessories
('Tactical Gloves', 'Cut-resistant tactical gloves with touchscreen compatibility.', 39.99, 49.99, 'Training Accessories', 'Tactical Gloves', 'GripTech', ARRAY['S','M','L','XL'], ARRAY['Black','Coyote','Olive'], 'Synthetic Leather', 78, 'TG-016', ARRAY['gloves','tactical','touchscreen'], 4.5, 234, '/images/placeholder.svg', ARRAY['/images/placeholder.svg'], 'Ships within 1-2 business days', 'Machine wash cold, air dry', false, true, false),

('Training Dummy Target', 'Life-size training dummy for combat and arrest techniques practice.', 299.99, 349.99, 'Training Accessories', 'Training Equipment', 'TrainPro', ARRAY['One Size'], ARRAY['Tan'], 'Vinyl/Foam', 12, 'TDT-017', ARRAY['training','dummy','combat'], 4.9, 45, '/images/placeholder.svg', ARRAY['/images/placeholder.svg'], 'Ships within 5-7 business days', 'Clean with disinfectant wipes', true, true, false),

-- Formal Dress Items
('Dress Uniform Accessories Kit', 'Complete accessories kit including buttons, ribbons, and ceremonial items.', 89.99, 109.99, 'Formal Dress Uniform Items', 'Accessories', 'CeremonialGear', ARRAY['One Size'], ARRAY['Gold','Silver'], 'Metal/Fabric', 34, 'DUA-018', ARRAY['dress','accessories','ceremonial'], 4.6, 67, '/images/placeholder.svg', ARRAY['/images/placeholder.svg'], 'Ships within 2-3 business days', 'Store in protective case', false, false, false),

('White Dress Gloves', 'Formal white gloves for ceremonial occasions and honor guard duties.', 19.99, 24.99, 'Formal Dress Uniform Items', 'Ceremonial Gloves', 'WhiteGlove Co', ARRAY['S','M','L','XL'], ARRAY['White'], 'Cotton', 89, 'WDG-019', ARRAY['white','dress','ceremonial'], 4.3, 123, '/images/placeholder.svg', ARRAY['/images/placeholder.svg'], 'Ships within 1-2 business days', 'Hand wash cold, air dry', false, false, false),

-- Clearance Items
('Surplus Field Pack', 'Military surplus field pack in excellent condition. Limited quantity.', 49.99, 89.99, 'Clearance', 'Surplus Gear', 'MilSurplus', ARRAY['One Size'], ARRAY['Olive Drab','Woodland'], 'Canvas/Nylon', 8, 'SFP-020', ARRAY['surplus','pack','field'], 4.1, 34, '/images/placeholder.svg', ARRAY['/images/placeholder.svg'], 'Ships within 1-2 business days', 'Spot clean only', false, false, false);

-- Update some products to have better analytics data
UPDATE products SET view_count = FLOOR(RANDOM() * 500 + 50), purchase_count = FLOOR(RANDOM() * 50 + 5) WHERE id IN (SELECT id FROM products LIMIT 10);