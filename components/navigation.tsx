'use client';

import { Moon, Sun, TrendingUp } from 'lucide-react';
import { useTheme } from './theme-provider';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';

export function Navigation() {
  const [mounted, setMounted] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        {/* Logo and Brand */}
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-accent">
            <TrendingUp className="w-6 h-6 text-accent-foreground" />
          </div>
          <div>
            <div className="font-bold text-base md:text-lg text-foreground">DemandAI</div>
            <div className="text-xs text-muted-foreground hidden sm:block">Supply Chain Intelligence</div>
          </div>
        </div>

        {/* Menu Items */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#" className="text-sm font-medium text-foreground hover:text-accent transition-colors">
            Dashboard
          </a>
          <a href="#" className="text-sm font-medium text-foreground hover:text-accent transition-colors">
            Forecast
          </a>
          <a href="#" className="text-sm font-medium text-foreground hover:text-accent transition-colors">
            Analytics
          </a>
          <a href="#" className="text-sm font-medium text-foreground hover:text-accent transition-colors">
            Inventory
          </a>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-muted">
            <div className="w-2 h-2 rounded-full bg-status"></div>
            <span className="text-xs text-muted-foreground">Model Online</span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="w-9 h-9 rounded-lg"
          >
            {theme === 'light' ? (
              <Moon className="w-5 h-5" />
            ) : (
              <Sun className="w-5 h-5" />
            )}
          </Button>
        </div>
      </div>
    </nav>
  );
}
