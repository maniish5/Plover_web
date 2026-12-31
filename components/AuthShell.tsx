import Link from "next/link";
import type { ReactNode } from "react";

export default function AuthShell({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <main className="min-h-screen bg-[#eef8f4]">
      <header className="flex h-20 items-center justify-between px-6 bg-white sm:px-10 lg:px-16">
        <Link href="/" className="flex items-center gap-2 text-[#182a25]" aria-label="Plover home">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-[#bfe8d7]">
            <span className="h-4 w-4 rounded-full border-4 border-white" />
          </span>
          <span className="text-2xl font-bold tracking-tight">Plover</span>
        </Link>
        <Link href="/" className="text-sm font-semibold text-[#60736d] sm:text-base">
          Return to Services
        </Link>
      </header>

      <section className="flex min-h-[calc(100vh-80px)] items-center justify-center px-4 py-10">
        <div className="w-full max-w-[520px] rounded-[28px] bg-white px-6 py-8 shadow-[0_14px_40px_rgba(46,78,66,0.12)] sm:px-12 sm:py-10">
          {children}
        </div>
      </section>
    </main>
  );
}
