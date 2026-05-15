-- policies.sql

-- Enable RLS on all tables
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_variants ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE stock_movements ENABLE ROW LEVEL SECURITY;
ALTER TABLE discount_codes ENABLE ROW LEVEL SECURITY;
ALTER TABLE email_campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE email_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE shop_settings ENABLE ROW LEVEL SECURITY;

-- PUBLIC READ ACCESS
CREATE POLICY "Allow public read on products" ON products FOR SELECT USING (is_active = true);
CREATE POLICY "Allow public read on categories" ON categories FOR SELECT USING (true);
CREATE POLICY "Allow public read on variants" ON product_variants FOR SELECT USING (true);
CREATE POLICY "Allow public read on images" ON product_images FOR SELECT USING (true);
CREATE POLICY "Allow public read on settings" ON shop_settings FOR SELECT USING (true);

-- ADMIN ACCESS (Using Backend Service Role / Authenticated Admins)
-- Note: In a real scenario, we'd check against admin_users table for authenticated users.
-- For the sake of this architectural demonstration, we assume service role is used by backend.

-- Example for customers to read their own profile
-- CREATE POLICY "Customers can read own profile" ON customers FOR SELECT USING (auth.uid() = id);
