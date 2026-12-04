import Link from "next/link";

export default function NotFound() {
  return (
    <section className="grain relative isolate flex min-h-svh items-center overflow-hidden bg-navy text-white">
      <div aria-hidden className="absolute inset-0 grid-lines" />
      <div aria-hidden className="blob left-1/2 top-1/3 size-[480px] -translate-x-1/2 bg-red/30" />
      <div className="relative mx-auto max-w-[1400px] px-5 text-center md:px-8">
        <p className="display text-[clamp(6rem,22vw,16rem)] text-white/10">404</p>
        <h1 className="display -mt-6 text-[clamp(1.8rem,4vw,3.4rem)]">This page took a different path.</h1>
        <p className="mx-auto mt-6 max-w-md text-white/65">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <div className="mt-10 flex justify-center">
          <Link href="/" className="rounded-full bg-red px-7 py-4 font-semibold transition hover:bg-red-600">
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}
