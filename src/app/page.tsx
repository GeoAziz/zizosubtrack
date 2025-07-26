import Link from 'next/link';
import Starfield from '@/components/starfield';
import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen text-center p-4 overflow-hidden relative">
      <Starfield />
      <div className="relative z-10 flex flex-col items-center">
        <h1
          className="text-5xl md:text-7xl font-bold tracking-tighter mb-4 relative glitch font-headline"
          data-text="Zizo_SubTrack"
        >
          Zizo_SubTrack
        </h1>
        <p className="text-lg md:text-xl text-foreground/80 max-w-2xl mb-8">
          Decode your subscriptions before they decode your wallet.
        </p>
        <Button asChild size="lg" className="btn-glow text-lg px-8 py-6 rounded-full font-bold">
          <Link href="/dashboard">Launch Dashboard</Link>
        </Button>
      </div>
    </main>
  );
}
