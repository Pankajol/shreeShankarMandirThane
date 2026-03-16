import AartiStreamer from "@/components/AartiStreamer";

export default function LiveAartiPage() {
  return (
    <main className="min-h-screen bg-spiritual py-20">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-black text-orange-950 mb-4 font-serif">
            Live Darshan & Path
          </h1>
          <p className="text-orange-700 font-bold uppercase tracking-[0.3em]">
            Shree Sankar Mandir - Thane
          </p>
        </div>

        {/* Aarti Streamer with Weekly Toggle and Tuesday Logic */}
        <AartiStreamer />
      </div>
    </main>
  );
}