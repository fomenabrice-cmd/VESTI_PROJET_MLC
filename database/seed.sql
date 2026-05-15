-- seed.sql

-- Categories
INSERT INTO categories (name, slug, description) VALUES
('Vêtements', 'vetements', 'Toute notre collection de vêtements premium.'),
('Accessoires', 'accessoires', 'Des accessoires pour parfaire votre style.'),
('Layette', 'layette', 'Tout pour les nouveau-nés.'),
('Nouveautés', 'nouveautes', 'Découvrez nos dernières pièces.'),
('Soldes', 'soldes', 'Nos pièces à prix réduits.');

-- Products & Variants (simplified)
DO $$
DECLARE
    cat_vet UUID;
    cat_acc UUID;
    prod_id UUID;
BEGIN
    SELECT id INTO cat_vet FROM categories WHERE slug = 'vetements';
    SELECT id INTO cat_acc FROM categories WHERE slug = 'accessoires';

    -- Product 1
    INSERT INTO products (category_id, name, slug, description, price, base_image)
    VALUES (cat_vet, 'Robe en Soie Élégante', 'robe-soie-elegante', 'Une robe en soie fluide pour vos soirées.', 120, 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&q=80')
    RETURNING id INTO prod_id;

    INSERT INTO product_variants (product_id, size, color, sku, stock_quantity)
    VALUES (prod_id, 'M', 'Noir', 'ROBE-SOIE-M-NOIR', 15);

    -- Product 2
    INSERT INTO products (category_id, name, slug, description, price, base_image)
    VALUES (cat_acc, 'Sac à Main Cuir', 'sac-a-main-cuir', 'Sac en cuir de buffle tanné végétal.', 250, 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&q=80')
    RETURNING id INTO prod_id;

    INSERT INTO product_variants (product_id, size, color, sku, stock_quantity)
    VALUES (prod_id, 'Unique', 'Marron', 'SAC-CUIR-UNIQUE-MARRON', 5);
END $$;

-- Admin Users
INSERT INTO admin_users (email, role) VALUES
('fomenabrice@gmail.com', 'superadmin');

-- Discount Codes
INSERT INTO discount_codes (code, type, value, min_order_amount, is_active) VALUES
('BIENVENUE10', 'percent', 10, 50, true),
('SOLDE50', 'fixed', 50, 200, true);

-- Settings
INSERT INTO shop_settings (key, value) VALUES
('appearance', '{"storeName": "L''ATELIER CHIC", "primaryColor": "#C5A056", "accentColor": "#1a1a1a", "fontFamily": "Inter"}'),
('shipping', '{"standard": 10, "express": 25, "freeThreshold": 150}');
