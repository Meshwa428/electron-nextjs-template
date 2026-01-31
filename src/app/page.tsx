import React from 'react';
import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <div className="flex h-screen w-full flex-col items-center justify-center gap-4">
      <h1 className="text-4xl font-bold">Electron + Next.js Template</h1>
      <p className="text-muted-foreground">
        A clean slate for your next application.
      </p>
      <div className="flex gap-2">
        <Button variant="default">Get Started</Button>
        <Button variant="outline">Documentation</Button>
      </div>
    </div>
  );
}