import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-[1240px] flex-col justify-center px-5 pt-24 md:px-10">
      <p className="label">404</p>
      <h1 className="mt-4 font-serif text-5xl">This page does not exist.</h1>
      <Link href="/" className="link mt-8 w-fit font-mono text-sm uppercase tracking-wider text-accent">
        Back to the home page
      </Link>
    </section>
  );
}
