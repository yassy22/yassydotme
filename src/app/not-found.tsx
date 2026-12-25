import Image from "next/image";
import Link from "next/link";
import { geist } from "./fonts/landing";

export default function NotFound() {
  return (
    <main className={`${geist.className} min-h-[100svh] flex flex-col items-center justify-center gap-6 text-center px-6`}>
      <Image src="/mini/walking.svg" width={160} height={176} alt="" />
      <h1 className="text-5xl tracking-tighter">404 — I took a wrong turn.</h1>
      <Link href="/" className="underline underline-offset-4">← Back home</Link>
    </main>
  );
}
