import { supabase } from '@/lib/supabase';

// User Agent Parser for device detection
const parseUserAgent = (userAgent: string) => {
  const isMobile = /Mobile|Android|iPhone|iPad/.test(userAgent);
  const isTablet = /iPad|Tablet/.test(userAgent);
  
  let browser = 'Unknown';
  if (userAgent.includes('Chrome')) browser = 'Chrome';
  else if (userAgent.includes('Firefox')) browser = 'Firefox';
  else if (userAgent.includes('Safari')) browser = 'Safari';
  else if (userAgent.includes('Edge')) browser = 'Edge';
  
  let os = 'Unknown';
  if (userAgent.includes('Windows')) os = 'Windows';
  else if (userAgent.includes('Mac')) os = 'macOS';
  else if (userAgent.includes('Linux')) os = 'Linux';
  else if (userAgent.includes('Android')) os = 'Android';
  else if (userAgent.includes('iOS')) os = 'iOS';
  
  const deviceType = isMobile ? 'Mobile' : isTablet ? 'Tablet' : 'Desktop';
  
  return { browser, os, deviceType };
};

// Get user's location (simplified - in production use a proper IP geolocation service)
const getUserLocation = async (): Promise<{ country: string | null; city: string | null }> => {
  try {
    // Using a free IP geolocation API
    const response = await fetch('https://ipapi.co/json/');
    const data = await response.json();
    return {
      country: data.country_name || null,
      city: data.city || null,
    };
  } catch (error) {
    console.error('Failed to get user location:', error);
    return { country: null, city: null };
  }
};

// Generate session ID
const generateSessionId = (): string => {
  return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

// Analytics Service
export class AnalyticsService {
  private static sessionId: string | null = null;
  private static sessionStartTime: number = Date.now();

  // Initialize analytics session
  static async initSession(userId: string): Promise<string> {
    try {
      const sessionId = generateSessionId();
      const { browser, os, deviceType } = parseUserAgent(navigator.userAgent);
      const { country, city } = await getUserLocation();

      // Create session record
      const { error } = await supabase
        .from('user_sessions')
        .insert({
          user_id: userId,
          session_id: sessionId,
          ip_address: null, // Will be handled by Supabase
          country,
          city,
          device_type: deviceType,
          browser,
          os,
          login_time: new Date().toISOString(),
        });

      if (error) {
        console.error('Failed to create session:', error);
        return sessionId; // Return sessionId even if DB insert fails
      }

      this.sessionId = sessionId;
      this.sessionStartTime = Date.now();

      // Update user's last login
      await supabase
        .from('users')
        .update({ last_login: new Date().toISOString() })
        .eq('id', userId);

      return sessionId;
    } catch (error) {
      console.error('Failed to initialize session:', error);
      return generateSessionId(); // Fallback
    }
  }

  // End session
  static async endSession(): Promise<void> {
    if (!this.sessionId) return;

    try {
      const sessionDuration = Math.floor((Date.now() - this.sessionStartTime) / 1000);

      await supabase
        .from('user_sessions')
        .update({
          logout_time: new Date().toISOString(),
          session_duration: sessionDuration,
        })
        .eq('session_id', this.sessionId);

      this.sessionId = null;
    } catch (error) {
      console.error('Failed to end session:', error);
    }
  }

  // Track page view
  static async trackPageView(userId: string, page: string, timeSpent?: number): Promise<void> {
    if (!this.sessionId) return;

    try {
      await supabase
        .from('user_activities')
        .insert({
          user_id: userId,
          session_id: this.sessionId,
          page_visited: page,
          time_spent: timeSpent,
          action_type: 'view',
        });
    } catch (error) {
      console.error('Failed to track page view:', error);
    }
  }

  // Track user action
  static async trackAction(
    userId: string,
    actionType: 'click' | 'purchase' | 'add_to_cart',
    page: string,
    productId?: string
  ): Promise<void> {
    if (!this.sessionId) return;

    try {
      await supabase
        .from('user_activities')
        .insert({
          user_id: userId,
          session_id: this.sessionId,
          page_visited: page,
          action_type: actionType,
          product_id: productId,
        });
    } catch (error) {
      console.error('Failed to track action:', error);
    }
  }

  // Track product view
  static async trackProductView(userId: string, productId: string): Promise<void> {
    try {
      // Track user activity
      await this.trackAction(userId, 'click', `/product/${productId}`, productId);

      // Increment product view count
      await supabase.rpc('increment_product_views', { product_uuid: productId });
    } catch (error) {
      console.error('Failed to track product view:', error);
    }
  }

  // Get current session ID
  static getSessionId(): string | null {
    return this.sessionId;
  }
}

// Analytics Dashboard Data
export const getAnalyticsDashboard = async () => {
  try {
    // Get summary analytics
    const { data: summary, error: summaryError } = await supabase
      .rpc('get_analytics_summary');

    if (summaryError) {
      console.error('Failed to get analytics summary:', summaryError);
      return null;
    }

    // Get recent sessions
    const { data: recentSessions, error: sessionsError } = await supabase
      .from('user_sessions')
      .select(`
        *,
        users(name, email)
      `)
      .order('login_time', { ascending: false })
      .limit(10);

    if (sessionsError) {
      console.error('Failed to get recent sessions:', sessionsError);
    }

    // Get top pages
    const { data: topPages, error: pagesError } = await supabase
      .from('user_activities')
      .select('page_visited')
      .eq('action_type', 'view')
      .gte('timestamp', new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString());

    if (pagesError) {
      console.error('Failed to get top pages:', pagesError);
    }

    // Process top pages
    const pageViews: Record<string, number> = {};
    topPages?.forEach(activity => {
      pageViews[activity.page_visited] = (pageViews[activity.page_visited] || 0) + 1;
    });

    const topPagesProcessed = Object.entries(pageViews)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 10)
      .map(([page, views]) => ({ page, views }));

    return {
      summary,
      recentSessions: recentSessions || [],
      topPages: topPagesProcessed,
    };
  } catch (error) {
    console.error('Failed to get analytics dashboard:', error);
    return null;
  }
};

// Real-time analytics
export const getRealtimeStats = async () => {
  try {
    // Active users in last 5 minutes
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000).toISOString();
    
    const { data: activeUsers, error } = await supabase
      .from('user_sessions')
      .select('user_id')
      .gte('login_time', fiveMinutesAgo)
      .is('logout_time', null);

    if (error) {
      console.error('Failed to get active users:', error);
      return { activeUsers: 0 };
    }

    return {
      activeUsers: activeUsers?.length || 0,
    };
  } catch (error) {
    console.error('Failed to get realtime stats:', error);
    return { activeUsers: 0 };
  }
};