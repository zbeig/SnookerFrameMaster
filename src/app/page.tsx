import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-4">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-foreground font-headline">
            Snooker FrameMaster
          </h1>
          <p className="mt-2 text-muted-foreground">Choose your game mode</p>
        </div>
        <div className="grid grid-cols-1 gap-4">
          <Link href="/single-frame" passHref>
            <Card className="hover:bg-card/80 transition-colors cursor-pointer">
              <CardHeader>
                <CardTitle>Single Frame</CardTitle>
                <CardDescription>A classic game of snooker between two players.</CardDescription>
              </CardHeader>
            </Card>
          </Link>
          <Link href="/best-of-frames" passHref>
            <Card className="hover:bg-card/80 transition-colors cursor-pointer">
              <CardHeader>
                <CardTitle>Best of Frames</CardTitle>
                <CardDescription>Play a match over multiple frames (e.g., best of 5).</CardDescription>
              </CardHeader>
            </Card>
          </Link>
          <Link href="/round-robin" passHref>
            <Card className="hover:bg-card/80 transition-colors cursor-pointer">
              <CardHeader>
                <CardTitle>Round Robin Tournament</CardTitle>
                <CardDescription>Multiple players compete, playing each other once.</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  );
}
