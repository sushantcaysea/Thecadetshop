import { useState, useEffect } from 'react';
import { Users, ShoppingCart, TrendingUp, Globe, Monitor, Smartphone } from 'lucide-react';
import { getAnalyticsDashboard, getRealtimeStats } from '@/services/analytics';
import { formatPrice } from '@/utils/helpers';

interface AnalyticsData {
  summary: {
    total_users: number;
    active_users_today: number;
    total_orders: number;
    total_revenue: number;
    orders_today: number;
    revenue_today: number;
    top_countries: Array<{ country: string; count: number }>;
    popular_products: Array<{ name: string; views: number; purchases: number }>;
  };
  recentSessions: Array<{
    id: string;
    login_time: string;
    country: string | null;
    city: string | null;
    device_type: string | null;
    browser: string | null;
    users: { name: string; email: string };
  }>;
  topPages: Array<{ page: string; views: number }>;
}

interface RealtimeStats {
  activeUsers: number;
}

const AnalyticsDashboard = () => {
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [realtimeStats, setRealtimeStats] = useState<RealtimeStats>({ activeUsers: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const data = await getAnalyticsDashboard();
        if (data) {
          setAnalytics(data);
        }
      } catch (error) {
        console.error('Failed to fetch analytics:', error);
      } finally {
        setLoading(false);
      }
    };

    const fetchRealtimeStats = async () => {
      try {
        const stats = await getRealtimeStats();
        setRealtimeStats(stats);
      } catch (error) {
        console.error('Failed to fetch realtime stats:', error);
      }
    };

    fetchAnalytics();
    fetchRealtimeStats();

    // Update realtime stats every 30 seconds
    const interval = setInterval(fetchRealtimeStats, 30000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white p-6 rounded-lg shadow-sm border animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
              <div className="h-8 bg-gray-200 rounded w-3/4"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!analytics) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Failed to load analytics data</p>
      </div>
    );
  }

  const { summary, recentSessions, topPages } = analytics;

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Users</p>
              <p className="text-2xl font-bold text-gray-900">{summary.total_users}</p>
            </div>
            <Users className="h-8 w-8 text-blue-600" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Users Today</p>
              <p className="text-2xl font-bold text-gray-900">{summary.active_users_today}</p>
              <p className="text-xs text-green-600">
                {realtimeStats.activeUsers} online now
              </p>
            </div>
            <div className="relative">
              <Users className="h-8 w-8 text-green-600" />
              <div className="absolute -top-1 -right-1 h-3 w-3 bg-green-500 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Orders</p>
              <p className="text-2xl font-bold text-gray-900">{summary.total_orders}</p>
              <p className="text-xs text-blue-600">
                {summary.orders_today} today
              </p>
            </div>
            <ShoppingCart className="h-8 w-8 text-blue-600" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900">{formatPrice(summary.total_revenue)}</p>
              <p className="text-xs text-green-600">
                {formatPrice(summary.revenue_today)} today
              </p>
            </div>
            <TrendingUp className="h-8 w-8 text-green-600" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Countries */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Globe className="h-5 w-5 mr-2" />
            Top Countries
          </h3>
          <div className="space-y-3">
            {summary.top_countries?.slice(0, 5).map((country, index) => (
              <div key={country.country} className="flex items-center justify-between">
                <div className="flex items-center">
                  <span className="text-sm font-medium text-gray-600 w-6">
                    #{index + 1}
                  </span>
                  <span className="text-sm text-gray-900 ml-2">{country.country}</span>
                </div>
                <span className="text-sm font-semibold text-gray-900">
                  {country.count} users
                </span>
              </div>
            )) || (
              <p className="text-sm text-gray-500">No location data available</p>
            )}
          </div>
        </div>

        {/* Popular Products */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <TrendingUp className="h-5 w-5 mr-2" />
            Popular Products
          </h3>
          <div className="space-y-3">
            {summary.popular_products?.slice(0, 5).map((product, index) => (
              <div key={product.name} className="flex items-center justify-between">
                <div className="flex items-center">
                  <span className="text-sm font-medium text-gray-600 w-6">
                    #{index + 1}
                  </span>
                  <span className="text-sm text-gray-900 ml-2 truncate">
                    {product.name}
                  </span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-gray-900">
                    {product.views} views
                  </div>
                  <div className="text-xs text-gray-500">
                    {product.purchases} purchases
                  </div>
                </div>
              </div>
            )) || (
              <p className="text-sm text-gray-500">No product data available</p>
            )}
          </div>
        </div>

        {/* Top Pages */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Monitor className="h-5 w-5 mr-2" />
            Top Pages (Last 7 Days)
          </h3>
          <div className="space-y-3">
            {topPages.slice(0, 5).map((page, index) => (
              <div key={page.page} className="flex items-center justify-between">
                <div className="flex items-center">
                  <span className="text-sm font-medium text-gray-600 w-6">
                    #{index + 1}
                  </span>
                  <span className="text-sm text-gray-900 ml-2 truncate">
                    {page.page}
                  </span>
                </div>
                <span className="text-sm font-semibold text-gray-900">
                  {page.views} views
                </span>
              </div>
            ))}
            {topPages.length === 0 && (
              <p className="text-sm text-gray-500">No page data available</p>
            )}
          </div>
        </div>

        {/* Recent Sessions */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Smartphone className="h-5 w-5 mr-2" />
            Recent Sessions
          </h3>
          <div className="space-y-3">
            {recentSessions.slice(0, 5).map((session) => (
              <div key={session.id} className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-gray-900">
                    {session.users.name}
                  </div>
                  <div className="text-xs text-gray-500">
                    {session.city && session.country 
                      ? `${session.city}, ${session.country}`
                      : session.country || 'Unknown location'
                    }
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-gray-500">
                    {session.device_type} • {session.browser}
                  </div>
                  <div className="text-xs text-gray-400">
                    {new Date(session.login_time).toLocaleString()}
                  </div>
                </div>
              </div>
            ))}
            {recentSessions.length === 0 && (
              <p className="text-sm text-gray-500">No recent sessions</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;