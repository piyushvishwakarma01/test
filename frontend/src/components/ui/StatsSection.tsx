import { Users, TrendingUp, Star } from 'lucide-react'

const stats = [
  { value: '50K+', label: 'ACTIVE CREATORS', icon: Users, },
  { value: '8.4x', label: 'AVG. CAMPAIGN ROI', icon: TrendingUp, },
  { value: '4.9', label: 'BRAND REVIEWS', icon: Star, },
]

const StatsSection = () => {
  return (
    <section id="stats" className="px-6 py-10">
      <div className="max-w-[1310px] mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-center gap-12 lg:gap-24">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="flex items-center gap-3"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Small icon box — matches screenshot exactly */}
              <div
                style={{
                  width: '42px',
                  height: '42px',
                  background: '#f5f3ff',
                  borderRadius: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <stat.icon size={18} color="#9B5CF6" strokeWidth={1.6} />
              </div>

              {/* Number + Label stacked */}
              <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
                <span
                  style={{
                    fontWeight: 800,
                    fontSize: '26px',
                    color: '#0f0f0f',
                    lineHeight: 1.1,
                  }}
                >
                  {stat.value}
                </span>
                <span
                  style={{
                    fontSize: '10px',
                    color: '#aaa',
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                    marginTop: '4px',
                    textTransform: 'uppercase',
                  }}
                >
                  {stat.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default StatsSection