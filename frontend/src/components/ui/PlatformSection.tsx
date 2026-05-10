import { Camera, Music2, Play, Sparkles } from 'lucide-react'

const platforms = [
  {
    name: 'Instagram',
    creators: '18,000+ creators',
    bgColor: 'bg-[rgba(253,242,248,0.5)]',
    borderColor: 'border-[#FCE7F3]',
    iconBg: 'bg-gradient-to-br from-pink-500 via-red-500 to-yellow-500',
    Icon: Camera,
  },
  {
    name: 'TikTok',
    creators: '14,000+ creators',
    bgColor: 'bg-[rgba(248,250,252,0.5)]',
    borderColor: 'border-[#E2E8F0]',
    iconBg: 'bg-[#0F172B]',
    Icon: Music2,
  },
  {
    name: 'YouTube',
    creators: '9,000+ creators',
    bgColor: 'bg-[rgba(254,242,242,0.5)]',
    borderColor: 'border-[#FFE2E2]',
    iconBg: 'bg-[#E7000B]',
    Icon: Play,
  },
  {
    name: 'UGC',
    creators: '11,000+ creators',
    bgColor: 'bg-[rgba(250,245,255,0.5)]',
    borderColor: 'border-[#F3E8FF]',
    iconBg: 'bg-[#8B2CF5]',
    Icon: Sparkles,
  },
]

const PlatformSection = () => {
  return (
    <section id="platforms" className="px-6">
      <div className="max-w-[1387px] mx-auto flex flex-col items-center gap-[90px]">
        {/* Heading */}
        <div className="flex flex-col items-center gap-6 max-w-[929px] text-center">
          <h2 className="font-heading font-bold text-[36px] md:text-[44px] lg:text-[52px] text-black">
            Creators across every major{' '}
            <span className="text-purple">platform</span>
          </h2>
          <p className="font-medium text-lg md:text-2xl leading-9 text-text-secondary text-center">
            Browse thousands of verified creators across Instagram, TikTok,
            YouTube, and UGC all with real metrics.
          </p>
        </div>

        {/* Platform Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[27px] w-full">
          {platforms.map((platform, index) => (
            <div
              key={platform.name}
              className={`platform-card flex flex-col items-center py-9 px-9 ${platform.bgColor} border ${platform.borderColor} rounded-[36px] cursor-pointer animate-fade-in-up`}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="flex flex-col items-center pb-[27px]">
                <div className={`w-[72px] h-[72px] rounded-[20px] ${platform.iconBg} flex items-center justify-center shadow-lg`}>
                  <platform.Icon size={32} className="text-white" />
                </div>
              </div>
              <div className="pb-[9px]">
                <span className="font-semibold text-[22.5px] leading-[31.5px] text-text-secondary text-center">
                  {platform.name}
                </span>
              </div>
              <span className="text-[18px] leading-[27px] text-text-secondary text-center">
                {platform.creators}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default PlatformSection
