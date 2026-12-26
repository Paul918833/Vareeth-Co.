-- Run once in Supabase > SQL Editor. Stops one payment being saved twice.
create unique index if not exists orders_payment_id_unique on orders (razorpay_payment_id);
