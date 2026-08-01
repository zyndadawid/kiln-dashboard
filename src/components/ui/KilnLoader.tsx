export default function KilnLoader() {
  return (
    <main className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center gap-4">
      <div className="relative">
        <div className="h-15 w-15 animate-spin rounded-full border-4 border-zinc-700 border-t-orange-500" />

        <span className="absolute inset-0 flex items-center justify-center text-lg">
          🔥
        </span>
      </div>

      <p className="text-zinc-400">
        Connecting to kiln...
      </p>
    </main>
  );
}