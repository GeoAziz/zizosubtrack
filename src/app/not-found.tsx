import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Starfield from '@/components/starfield';
import { Satellite } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center p-4 overflow-hidden relative">
      <Starfield />
      <div className="relative z-10 flex flex-col items-center">
        <div className="animate-pulse mb-8">
          <Satellite className="h-32 w-32 text-primary/70" />
        </div>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4 relative glitch font-headline" data-text="SIGNAL LOST">
          SIGNAL LOST
        </h1>
        <p className="text-lg md:text-xl text-foreground/80 max-w-2xl mb-8">
          The page you are looking for has drifted out of orbit.
        </p>
        <Button asChild size="lg" className="btn-glow">
          <Link href="/">Return to Home Base</Link>
        </Button>
      </div>
    </div>
  )
}
