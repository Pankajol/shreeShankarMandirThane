import AartiSchedule from '@/components/AartiSchedule';
import GlassCard from '@/components/ui/GlassCard';

export default function AartiPage() {
  return (
    <main className="min-h-screen bg-spiritual pt-32 pb-20">
      <div className="container mx-auto px-6">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-primary font-bold tracking-[0.5em] uppercase text-sm block mb-4">Daily Rituals</span>
          <h1 className="text-5xl md:text-7xl font-black text-orange-950 mb-6 font-serif">Aarti Schedule</h1>
          <p className="text-lg text-orange-800/60 leading-relaxed">
            Join us in our daily prayers. When the time matches, the "LIVE" indicator will appear 
            highlighting the current ongoing ceremony.
          </p>
        </div>

        {/* Dynamic Aarti Grid */}
        <AartiSchedule />

        {/* Additional Info Box */}
        <div className="mt-20">
          <GlassCard className="p-10 bg-orange-950 !text-white border-none text-center">
            <h2 className="text-3xl font-bold mb-4 text-primary">Special Puja Requests</h2>
            <p className="max-w-2xl mx-auto opacity-80 mb-8">
              Want to perform a special Puja or Archana in the name of your loved ones? 
              Contact our temple administration or book online through the Seva section.
            </p>
            <button className="bg-primary text-white px-10 py-4 rounded-full font-bold hover:bg-orange-600 transition-all">
              Book Special Seva
            </button>
          </GlassCard>
        </div>

      </div>
    </main>
  );
}