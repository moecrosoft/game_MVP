"use client";

import Image from "next/image";
import Link from "next/link";

export default function GameShell({
  children,
  showExit = true,
}: {
  children: React.ReactNode;
  showExit?: boolean;
}) {
  return (
    <main className="relative min-h-screen text-white">
      <Image
        src="/bg.jpg"
        alt="Background"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/60" />

      <header className="relative z-10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
          <div className="text-lg font-semibold tracking-wide text-white/90">
            Midnight Murders
          </div>

          {showExit && (
            <Link
              href="/"
              className="rounded-full bg-white/10 px-5 py-2 text-sm font-semibold text-white ring-1 ring-white/15 backdrop-blur-md transition hover:bg-white/15"
            >
              Exit Game
            </Link>
          )}
        </div>
      </header>

      <section className="relative z-10">
        <div className="mx-auto max-w-6xl px-6 pb-14">{children}</div>
      </section>
    </main>
  );
}
