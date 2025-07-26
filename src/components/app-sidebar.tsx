"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, List, PlusCircle, BarChart2, Settings, Bell, Rocket } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

const navItems = [
  { href: '/dashboard', icon: Home, label: 'Dashboard' },
  { href: '/subscriptions', icon: List, label: 'Subscriptions' },
  { href: '/add', icon: PlusCircle, label: 'Add Subscription' },
  { href: '/summary', icon: BarChart2, label: 'Monthly Summary' },
  { href: '/notifications', icon: Bell, label: 'Notifications' },
  { href: '/settings', icon: Settings, label: 'Settings' },
];

export default function AppSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-16 md:w-64 bg-card/50 flex-shrink-0 flex flex-col transition-all duration-300 border-r border-border/50">
      <div className="flex items-center justify-center h-20 border-b border-border/50">
        <Link href="/dashboard" className="flex items-center gap-2">
          <Rocket className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold hidden md:block font-headline">Zizo</span>
        </Link>
      </div>
      <nav className="flex-1 px-2 md:px-4 py-4 space-y-2">
        <TooltipProvider delayDuration={0}>
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));
            return (
              <Tooltip key={item.label}>
                <TooltipTrigger asChild>
                  <Button
                    asChild
                    variant={isActive ? 'secondary' : 'ghost'}
                    className={cn(
                      'w-full flex justify-center md:justify-start',
                      isActive && 'shadow-[inset_0_2px_4px_0_rgba(0,0,0,0.05),0_1px_2px_0_hsl(var(--primary)/0.5)]'
                    )}
                  >
                    <Link href={item.href}>
                      <item.icon className="h-5 w-5" />
                      <span className="hidden md:inline-block ml-4">{item.label}</span>
                    </Link>
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="right" className="md:hidden bg-card text-card-foreground border-border">
                  <p>{item.label}</p>
                </TooltipContent>
              </Tooltip>
            );
          })}
        </TooltipProvider>
      </nav>
    </aside>
  );
}
