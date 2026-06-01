import { Link } from 'react-router-dom';
import { BookOpen, Github, Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-rose-900 text-rose-100 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 font-display text-xl font-semibold text-white mb-3">
              <BookOpen size={20} />
              HeartShelf
            </div>
            <p className="text-sm text-rose-300 leading-relaxed">
              Discover romance books through tropes and moods — not just genres.
              Your reading companion for every feeling.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">
              Discover
            </h3>
            <div className="flex flex-col gap-2">
              {[
                { to: '/discover', label: 'Browse Books' },
                { to: '/discover?trope=SLOW_BURN', label: 'Slow Burns' },
                { to: '/discover?mood=COZY', label: 'Cozy Reads' },
                { to: '/discover?trope=ENEMIES_TO_LOVERS', label: 'Enemies to Lovers' },
              ].map(({ to, label }) => (
                <Link
                  key={to}
                  to={to}
                  className="text-sm text-rose-300 hover:text-white transition-colors"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>

          {/* Account */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">
              Account
            </h3>
            <div className="flex flex-col gap-2">
              {[
                { to: '/register', label: 'Create Account' },
                { to: '/login',    label: 'Sign In'        },
                { to: '/shelf',    label: 'My Shelf'       },
                { to: '/stats',    label: 'Reading Stats'  },
              ].map(({ to, label }) => (
                <Link
                  key={to}
                  to={to}
                  className="text-sm text-rose-300 hover:text-white transition-colors"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-rose-800 flex flex-col sm:flex-row
                        items-center justify-between gap-3 text-sm text-rose-400">
          <p>© {new Date().getFullYear()} HeartShelf. Built with <Heart size={12} className="inline text-rose-500" /> for readers.</p>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Github size={15} /> GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
