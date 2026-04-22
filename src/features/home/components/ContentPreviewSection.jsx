import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SectionOverline from './shared/SectionOverline';
import { useFeaturedGames } from '@/services/mutators/useGames';

export default function ContentPreviewSection() {
  const { data: games = [], isLoading } = useFeaturedGames();
  return (
    <section className="section-white">
      <div className="section-container space-y-16">
        {/* Trending Games */}
        <div>
          <div className="flex items-end justify-between mb-6">
            <div>
              <SectionOverline color="#0EA5E9">Trending Games</SectionOverline>
              <h3 className="text-2xl font-bold text-[#0F172A]">Most played this week</h3>
            </div>
            <Link to="/games" className="text-sm font-semibold text-[#0EA5E9] hover:underline">View All Games →</Link>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
            {isLoading ? Array(4).fill(0).map((_, i) => <div key={i} className="w-48 h-64 rounded-2xl bg-[#F1F5F9] animate-pulse flex-shrink-0" />) :
              games.slice(0, 6).map(g => (
                <Link key={g.id} to={`/games/${g.slug}`} className="flex-shrink-0 w-48 rounded-2xl overflow-hidden border border-[#E2E8F0] hover:-translate-y-1 transition-transform duration-200">
                  <img src={g.banner_url || 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400'} className="w-full h-32 object-cover" alt={g.title} />
                  <div className="p-3">
                    <p className="text-xs font-semibold text-[#0EA5E9] mb-1">{g.genres?.[0] || 'Game'}</p>
                    <p className="text-sm font-bold text-[#0F172A] line-clamp-2">{g.title}</p>
                  </div>
                </Link>
              ))
            }
          </div>
        </div>
        {/* Active Tournaments */}
        <div>
          <div className="flex items-end justify-between mb-6">
            <div>
              <SectionOverline color="#16A34A">Active Tournaments</SectionOverline>
              <h3 className="text-2xl font-bold text-[#0F172A]">Compete right now</h3>
            </div>
            <Link to="/tournaments" className="text-sm font-semibold text-[#16A34A] hover:underline">Browse All Tournaments →</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[1,2,3].map(i => (
              <div key={i} className="gzs-card">
                <div className="h-28 rounded-xl bg-[#F0FDF4] mb-3 flex items-center justify-center">
                  <span className="text-2xl">🏆</span>
                </div>
                <span className="inline-block text-xs font-bold px-2 py-0.5 rounded bg-green-100 text-green-700 mb-2">Open</span>
                <p className="text-sm font-bold text-[#0F172A]">Tournament Slot {i}</p>
                <p className="text-xs text-[#64748B] mt-1">Registration open</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
