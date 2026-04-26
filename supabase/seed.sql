insert into public.packages (name, duration_minutes, price_ugx, data_cap_gb, speed_profile) values
  ('30 Minutes', 30, 500, 1, '10 Mbps burst'),
  ('1 Hour', 60, 1000, 2, '15 Mbps shared'),
  ('3 Hours', 180, 2500, 5, '20 Mbps shared'),
  ('Full Day', 1440, 5000, 20, '25 Mbps shared'),
  ('Weekly', 10080, 20000, null, '30 Mbps shared');
