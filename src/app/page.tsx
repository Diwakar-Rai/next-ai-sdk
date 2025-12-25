"use client";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-center py-32 px-16 bg-white dark:bg-black">
        <h1 className="text-4xl font-black text-center py-10">
          All your queries are solved here!
        </h1>
        <button
          className="bg-slate-200 text-black py-3 px-10 font-bold hover:text-slate-800 cursor-pointer"
          onClick={() => router.push("/ui/completion")}
        >
          Try Now
        </button>
      </main>
    </div>
  );
}
