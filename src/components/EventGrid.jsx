import eventsData from '../data/events.json';
import EventCard from './EventCard';

export default function EventGrid({ onEventClick }) {
  return (
    <section id="discover" className="py-32 px-6 bg-theme-bg relative">
      <div className="max-w-[1400px] mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight text-white">
              Featured Experiences
            </h2>
            <p className="text-lg text-gray-400 font-light leading-relaxed">
              Curated hackathons, cultural fests, and workshops taking place across top-tier universities. Access the most exclusive events of the decade.
            </p>
          </div>
          <div className="shrink-0 pb-2">
            <button className="text-theme-gold font-semibold uppercase tracking-widest text-sm hover:text-white transition-colors flex items-center gap-2">
              View All Archive <span className="opacity-50">→</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 md:gap-12">
          {eventsData.map((event) => (
            <EventCard key={event.id} event={event} onClick={onEventClick} />
          ))}
        </div>
      </div>
    </section>
  );
}
