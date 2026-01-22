import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Shield, Eye, EyeOff, Loader2 } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { DEMO_CREDENTIALS } from '@/utils/constants';

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginFormData = z.infer<typeof loginSchema>;

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuthStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    try {
      await login(data.email, data.password);
    } catch (error) {
      // Error is handled by the store and toast
    } finally {
      setIsLoading(false);
    }
  };

  const fillDemoCredentials = (type: 'customer' | 'admin') => {
    const credentials = DEMO_CREDENTIALS[type];
    setValue('email', credentials.email);
    setValue('password', credentials.password);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-military-forest via-military-olive to-military-sand flex items-center justify-center p-4">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-camo-pattern opacity-10"></div>
      
      <div className="relative w-full max-w-md">
        {/* Login Card */}
        <div className="bg-white rounded-lg shadow-2xl p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <Shield className="w-16 h-16 text-military-forest" />
            </div>
            <h1 className="text-2xl font-bold text-military-forest mb-2">
              The Cadet Shop
            </h1>
            <p className="text-gray-600 text-sm">
              Military Excellence Since 1945
            </p>
            <p className="text-military-forest font-medium mt-2">
              Secure Access Portal
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <input
                {...register('email')}
                type="email"
                id="email"
                className="input-field"
                placeholder="Enter your email"
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  {...register('password')}
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  className="input-field pr-10"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full btn-primary flex items-center justify-center"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Authenticating...
                </>
              ) : (
                'Access System'
              )}
            </button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-8 p-4 bg-gray-50 rounded-lg">
            <h3 className="text-sm font-medium text-gray-700 mb-3">Demo Credentials</h3>
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => fillDemoCredentials('customer')}
                className="w-full text-left p-2 text-xs bg-white border border-gray-200 rounded hover:bg-gray-50 transition-colors"
              >
                <div className="font-medium text-military-forest">Customer Account</div>
                <div className="text-gray-600">customer@thecadetshop.com / Cadet1234</div>
              </button>
              <button
                type="button"
                onClick={() => fillDemoCredentials('admin')}
                className="w-full text-left p-2 text-xs bg-white border border-gray-200 rounded hover:bg-gray-50 transition-colors"
              >
                <div className="font-medium text-military-forest">Admin Account</div>
                <div className="text-gray-600">admin@thecadetshop.com / Admin1234</div>
              </button>
            </div>
          </div>

          {/* Security Notice */}
          <div className="mt-6 text-center">
            <p className="text-xs text-gray-500">
              🔒 This is a secure demonstration environment.<br />
              All data is stored locally for testing purposes.
            </p>
          </div>
        </div>

        {/* Brand Story */}
        <div className="mt-8 text-center text-white">
        <h2 className="text-lg font-semibold mb-2">Discipline. Quality. Readiness.</h2>
        <p className="text-sm opacity-90">
          Trusted by military academies, police departments, and security organizations nationwide.
        </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;