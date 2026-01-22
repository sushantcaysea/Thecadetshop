import { useState } from 'react';
import { Database, CheckCircle, AlertCircle, Loader } from 'lucide-react';
import { runMigrations } from '@/lib/migrate-data';
import Button from '@/components/ui/Button';

const MigrationRunner = () => {
  const [status, setStatus] = useState<'idle' | 'running' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleRunMigration = async () => {
    setStatus('running');
    setMessage('Running database migrations...');

    try {
      const success = await runMigrations();
      
      if (success) {
        setStatus('success');
        setMessage('✅ All migrations completed successfully! Your database is ready.');
      } else {
        setStatus('error');
        setMessage('⚠️ Some migrations failed. Check the console for details.');
      }
    } catch (error) {
      setStatus('error');
      setMessage(`❌ Migration failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-500">
      <div className="flex items-center mb-4">
        <Database className="h-6 w-6 text-blue-600 mr-2" />
        <h3 className="text-lg font-semibold text-gray-900">Database Migration</h3>
      </div>
      
      <p className="text-gray-600 mb-4">
        Run this once to migrate your existing data to Supabase and set up demo users.
      </p>

      <div className="flex items-center space-x-4">
        <Button
          onClick={handleRunMigration}
          disabled={status === 'running'}
          className="flex items-center"
        >
          {status === 'running' ? (
            <Loader className="h-4 w-4 mr-2 animate-spin" />
          ) : (
            <Database className="h-4 w-4 mr-2" />
          )}
          {status === 'running' ? 'Running Migration...' : 'Run Migration'}
        </Button>

        {status === 'success' && (
          <div className="flex items-center text-green-600">
            <CheckCircle className="h-5 w-5 mr-1" />
            <span className="text-sm font-medium">Complete</span>
          </div>
        )}

        {status === 'error' && (
          <div className="flex items-center text-red-600">
            <AlertCircle className="h-5 w-5 mr-1" />
            <span className="text-sm font-medium">Failed</span>
          </div>
        )}
      </div>

      {message && (
        <div className={`mt-4 p-3 rounded-md text-sm ${
          status === 'success' 
            ? 'bg-green-50 text-green-800 border border-green-200'
            : status === 'error'
            ? 'bg-red-50 text-red-800 border border-red-200'
            : 'bg-blue-50 text-blue-800 border border-blue-200'
        }`}>
          {message}
        </div>
      )}

      {status === 'idle' && (
        <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-md">
          <p className="text-sm text-yellow-800">
            <strong>Before running:</strong> Make sure you've executed the SQL setup script in your Supabase dashboard first!
          </p>
        </div>
      )}
    </div>
  );
};

export default MigrationRunner;