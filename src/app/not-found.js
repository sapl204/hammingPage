import Link from "next/link";
import { AcmeLogo } from "@/components/AcmeLogo";

export const metadata = {
  title: "Page not found | Hamming",
};

export default function NotFound(){
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black px-6 text-center">
      <AcmeLogo/>
      <h1 className="mt-4 font-mono text-[clamp(6rem,28vw,14rem)] leading-none">404</h1>
      <h2 className="mt-4 text-2xl font-bold sm:text-4xl">This page doesn't exist</h2>
      <p className="mt-3 max-w-md text-lg text-white/70">
        Hamming can fix one wrong bit, but not a wrong address.
      </p>
      <Link href="/" className="mt-10 rounded-full border border-white px-10 py-3 text-lg font-bold transition-colors hover:bg-white hover:text-black">
        Back to home
      </Link>
    </main>
  );
}
