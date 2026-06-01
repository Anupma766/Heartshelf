import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';

export default function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
      <span className="text-7xl mb-6">📚</span>
      <h1 className="font-display text-5xl font-semibold text-rose-900 mb-3">404</h1>
      <p className="text-xl text-rose-500 mb-2">Page not found</p>
      <p className="text-rose-400 mb-8 max-w-sm">
        Looks like this page got lost in the stacks. Let's get you back to the good stuff.
      </p>
      <div className="flex gap-3">
        <Button onClick={() => navigate('/')}>Go Home</Button>
        <Button variant="outline" onClick={() => navigate('/discover')}>Browse Books</Button>
      </div>
    </div>
  );
}
