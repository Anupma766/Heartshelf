import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/FormElements';
import { getApiError } from '@/utils';

export default function LoginPage() {
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [showPw,   setShowPw]   = useState(false);
  const [loading,  setLoading]  = useState(false);
  const [errors,   setErrors]   = useState<Record<string, string>>({});

  function validate() {
    const e: Record<string, string> = {};
    if (!email)    e.email    = 'Email is required';
    if (!password) e.password = 'Password is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await login({ email, password });
      showToast('Welcome back! 💕', 'success');
      navigate('/');
    } catch (err) {
      showToast(getApiError(err), 'error');
    } finally {
      setLoading(false);
    }
  }

  async function fillDemo() {
    setEmail('demo@heartshelf.com');
    setPassword('Demo@12345');
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-cream-100 to-purple-50
                    flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="bg-white border border-mauve-200 rounded-2xl shadow-card-hover p-8">
          {/* Logo */}
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-2 font-display text-2xl
                                    font-semibold text-rose-600 mb-2">
              <BookOpen size={24} /> HeartShelf
            </Link>
            <h1 className="font-display text-2xl font-semibold text-rose-900">Welcome back</h1>
            <p className="text-sm text-rose-400 mt-1">Sign in to your account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
              leftIcon={<Mail size={16} />}
              autoComplete="email"
            />

            <div className="relative">
              <Input
                label="Password"
                type={showPw ? 'text' : 'password'}
                placeholder="Your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                error={errors.password}
                leftIcon={<Lock size={16} />}
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPw((p) => !p)}
                className="absolute right-3 top-9 text-rose-400 hover:text-rose-700 transition-colors"
              >
                {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            <Button type="submit" fullWidth loading={loading} size="lg">
              Sign In
            </Button>
          </form>

          {/* Demo account */}
          <div className="mt-4">
            <Button
              variant="ghost"
              fullWidth
              size="sm"
              onClick={fillDemo}
              className="text-rose-400 text-xs"
            >
              Fill demo credentials (demo@heartshelf.com / Demo@12345)
            </Button>
          </div>

          <p className="text-center text-sm text-rose-400 mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-rose-600 font-medium hover:text-rose-800 transition-colors">
              Sign up free
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
