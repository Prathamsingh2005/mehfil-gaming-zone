import Link from "next/link";
import { ArrowLeft, Gamepad2 } from "lucide-react";

export default function NotFoundPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#050505] px-5 text-white">
      <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-600/20 blur-[150px]" />

      <section className="relative z-10 mx-auto max-w-xl text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[24px] border border-red-500/30 bg-red-500/10 text-red-500">
          <Gamepad2 size={38} />
        </div>

        <p className="mt-8 text-7xl font-black text-red-500 sm:text-8xl">
          404
        </p>

        <h1 className="mt-5 text-3xl font-black sm:text-5xl">
          Game Over!
        </h1>

        <p className="mx-auto mt-5 max-w-md leading-7 text-gray-400">
          Jo page aap open karna chahte hain woh available nahi hai. Mehfil ke
          home page par wapas chalein.
        </p>

        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-red-600 px-7 py-3.5 font-bold text-white transition hover:bg-red-500"
        >
          <ArrowLeft size={19} />
          Back To Home
        </Link>
      </section>
    </main>
  );
}