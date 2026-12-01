import Link from "next/link";
import { LogoMark } from "@/components/layout/Logo";

export default function NotFound() {
  return (
    <div className="container-k flex min-h-[60vh] flex-col items-center justify-center gap-4 py-16 text-center">
      <LogoMark className="h-16 w-16" />
      <p className="font-display text-7xl font-semibold">404</p>
      <h1 className="font-display text-3xl">This sparkle seems to be missing</h1>
      <p className="text-sm text-muted">The page you&apos;re looking for has moved or no longer exists.</p>
      <div className="flex gap-3">
        <Link href="/" className="btn-primary">Back to home</Link>
        <Link href="/collections/bestsellers" className="btn-outline">Shop bestsellers</Link>
      </div>
    </div>
  );
}
