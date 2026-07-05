import Navbar from "@/components/layout/navbar";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#09090B]">
      <Navbar />

      <main className="flex min-h-screen items-center justify-center px-6">
        <div className="text-center">
          <h1 className="mb-6 text-6xl font-extrabold text-white">
            Lunar Verify
          </h1>

          <p className="mx-auto max-w-2xl text-lg text-zinc-400">
            Secure Roblox Verification built for modern Discord communities.
          </p>
        </div>
      </main>
    </div>
  );
}