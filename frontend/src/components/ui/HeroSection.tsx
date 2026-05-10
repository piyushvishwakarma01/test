import { ArrowUpRight } from 'lucide-react'

const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background Blur Ellipses — Figma Ellipse 6 & 7 */}
      <div className="bg-blur-purple absolute top-[184px] right-[-100px] w-[746px] h-[442px] rounded-full" />
      <div className="bg-blur-purple absolute top-[546px] left-[-238px] w-[696px] h-[497px] rounded-full" />

      <div className="relative z-10 max-w-[1084px] mx-auto px-6 text-center flex flex-col items-center gap-[152px] mt-[100px]">
        {/* Top Content Block — Figma Frame 13 */}
        <div className="flex flex-col items-center gap-[48px]">
          
          {/* Badge & Text Block — Figma Frame 12 */}
          <div className="flex flex-col items-center gap-[16px]">
            {/* Badge — Figma Frame 5 */}
            <div className="inline-flex items-center justify-center gap-2.5 px-[30px] py-2 border-[1.2px] border-purple rounded-[50px] animate-fade-in-up">
              <span className="text-purple font-medium text-[20px]">
                The #1 Creator Marketplace
              </span>
            </div>

            {/* Main Heading — Figma Frame 9 */}
            <div className="flex flex-col gap-[20px] animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="flex flex-col gap-[2px]">
                <h1 className="font-heading font-bold text-[40px] md:text-[52px] lg:text-[64px] text-black text-center leading-tight">
                  Find the Right{' '}
                  <span className="text-purple">Creators</span>
                </h1>
                <h1 className="font-heading font-bold text-[40px] md:text-[52px] lg:text-[64px] text-black text-center leading-tight">
                  Launch Campaigns That Convert.
                </h1>
              </div>
              <p className="text-text-muted font-medium text-xl md:text-[30px] text-center">
                For brands to hire. For creators to get hired.
              </p>
            </div>
          </div>

          {/* CTA Buttons — Figma Frame 10 */}
          <div
            className="flex flex-col sm:flex-row items-center gap-[36px] animate-fade-in-up"
            style={{ animationDelay: '0.4s' }}
          >
            <button className="btn-gradient inline-flex items-center gap-[16px] px-[36px] py-[20px] text-white font-semibold text-[24px] rounded-[40px]">
              Find Creators Now
              <ArrowUpRight size={29} />
            </button>
            <button className="btn-outline-glow inline-flex items-center gap-[16px] px-[36px] py-[20px] border-[1.5px] border-black text-black font-semibold text-[24px] rounded-[40px] bg-transparent hover:border-purple hover:text-purple transition-all">
              Join as Creator
            </button>
          </div>
        </div>

        {/* Social Proof — Figma Frame 11 */}
        <div
          className="flex items-center gap-[39px] animate-fade-in-up"
          style={{ animationDelay: '0.6s' }}
        >
          {/* Overlapping Avatars */}
          <div className="flex items-center -space-x-5">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="w-[66.68px] h-[66.68px] rounded-full border-[0.84px] border-white overflow-hidden bg-gradient-to-br from-purple/30 to-purple-light/30"
              >
                <div className={`w-full h-full rounded-full bg-gradient-to-br ${
                  i === 1 ? 'from-pink-400 to-purple-400' :
                  i === 2 ? 'from-blue-400 to-cyan-400' :
                  i === 3 ? 'from-amber-400 to-orange-400' :
                  i === 4 ? 'from-green-400 to-emerald-400' :
                  'from-red-400 to-pink-400'
                }`} />
              </div>
            ))}
          </div>
          {/* Count */}
          <div className="flex flex-col items-start justify-center h-[34px]">
            <span className="font-semibold text-[28px] text-black leading-none">
              50,000 +
            </span>
            <span className="font-medium text-[25px] text-text-light leading-none">
              creators ready to collaborate
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
