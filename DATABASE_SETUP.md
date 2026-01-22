# Database Setup Guide - The Cadet Shop

## 🚀 Quick Setup Instructions

Your Supabase database is ready to be configured! Follow these simple steps:

### Step 1: Access Your Supabase Dashboard
1. Go to [https://supabase.com](https://supabase.com)
2. Sign in to your account
3. Navigate to your project: **jrgsvqcdkkyhtqyfrrqw**

### Step 2: Set Up Database Tables
1. In your Supabase dashboard, click on **"SQL Editor"** in the left sidebar
2. Click **"New Query"**
3. Copy the entire contents of `src/lib/database-setup.sql` file
4. Paste it into the SQL editor
5. Click **"Run"** to execute the script

This will create all the necessary tables:
- `users` - User accounts and analytics
- `user_sessions` - Login tracking with location data
- `user_activities` - User behavior tracking
- `products` - Product catalog
- `orders` - Order management with location analytics
- `daily_stats` - Analytics summaries
- `location_analytics` - Geographic insights
- `device_analytics` - Device and browser insights

### Step 3: Migrate Your Data
1. Open your browser's developer console (F12)
2. Go to your application at `http://localhost:5173`
3. Login with admin credentials:
   - Email: `admin@thecadetshop.com`
   - Password: `Admin1234`
4. In the browser console, run:
   ```javascript
   // Import the migration function
   import { runMigrations } from './src/lib/migrate-data.ts';
   
   // Run migrations
   runMigrations().then(success => {
     console.log('Migration completed:', success);
   });
   ```

Alternatively, you can run the migration from the application code by temporarily adding this to your main component.

### Step 4: Verify Setup
After running the migrations, you should see:
- ✅ Demo users created (customer and admin)
- ✅ All 40+ products migrated to database
- ✅ Any existing orders migrated
- ✅ Analytics tracking active

## 🔍 What's New - User Analytics Features

Your application now tracks comprehensive user analytics:

### Login Analytics
- **Location Tracking**: See where users login from (country/city)
- **Device Information**: Track device type, browser, and OS
- **Session Duration**: Monitor how long users stay active
- **Login Patterns**: Track login times and frequency

### Shopping Behavior
- **Page Views**: Track which pages users visit most
- **Product Views**: See which products get the most attention
- **Add to Cart Events**: Monitor shopping cart interactions
- **Purchase Patterns**: Analyze buying behavior by location

### Admin Dashboard
- **Real-time Stats**: See active users right now
- **Geographic Insights**: Top countries and cities
- **Popular Products**: Most viewed and purchased items
- **Recent Sessions**: Latest user activity
- **Revenue Analytics**: Sales by location and time

## 🛠 Technical Details

### Environment Variables
Your `.env` file is already configured:
```
VITE_SUPABASE_URL=https://jrgsvqcdkkyhtqyfrrqw.supabase.co
VITE_SUPABASE_ANON_KEY=sb_publishable_aYxIBCfvniSNEqNufrTMUg_X9TfHymG
```

### API Integration
- ✅ Authentication switched to Supabase
- ✅ Products API using Supabase
- ✅ Orders API using Supabase
- ✅ Analytics service integrated
- ✅ Real-time tracking active

### Security Features
- Row Level Security (RLS) enabled
- Users can only see their own data
- Admin access properly controlled
- Secure API key usage

## 🎯 Demo Credentials

**Customer Account:**
- Email: `customer@thecadetshop.com`
- Password: `Cadet1234`

**Admin Account:**
- Email: `admin@thecadetshop.com`
- Password: `Admin1234`

## 📊 Analytics Dashboard

Once set up, admins can view:
- Total users and active sessions
- Geographic distribution of customers
- Most popular products and pages
- Recent user sessions with device info
- Revenue analytics by location
- Real-time active user count

## 🔧 Troubleshooting

### If migration fails:
1. Check your internet connection
2. Verify Supabase credentials in `.env`
3. Ensure SQL script ran successfully
4. Check browser console for errors

### If analytics don't appear:
1. Make sure you've logged in after setup
2. Browse a few pages to generate data
3. Wait a few minutes for data to populate
4. Refresh the admin dashboard

### Need help?
- Check the browser console for error messages
- Verify your Supabase project is active
- Ensure all environment variables are correct

## 🎉 You're All Set!

Your ecommerce application now has:
- ✅ Cloud database with Supabase
- ✅ User analytics and tracking
- ✅ Geographic insights
- ✅ Real-time monitoring
- ✅ Professional admin dashboard

Perfect for your interview - you can now demonstrate:
1. **Technical Skills**: Cloud database integration
2. **Analytics Expertise**: User behavior tracking
3. **Business Intelligence**: Geographic and device insights
4. **Real-time Features**: Live user monitoring
5. **Professional UI**: Comprehensive admin dashboard

Good luck with your interview! 🚀