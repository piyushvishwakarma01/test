const CampaignCTA = () => {
  return (
    <section id="campaign-cta" className="px-6">
      <div className="max-w-[1073px] mx-auto flex flex-col items-center gap-[58px]">
        {/* Text Block — Figma Frame 28 */}
        <div className="flex flex-col items-center gap-[18px] text-center">
          <h2 className="font-heading font-bold text-[36px] md:text-[44px] lg:text-[52px] text-black text-center">
            Everything you need to run{' '}
            <br className="hidden md:block" />
            <span className="text-purple">world-class campaigns</span>
          </h2>
          <p className="max-w-[837px] font-medium text-lg md:text-2xl leading-[39px] text-text-secondary text-center">
            From discovery to payment, Inflioo handles every step of the
            influencer workflow so your team can focus on strategy, not
            logistics.
          </p>
        </div>

        {/* CTA Button — Figma Frame 6 */}
        <button className="btn-gradient inline-flex items-center gap-4 px-9 py-5 text-white font-semibold text-2xl rounded-[40px]">
          Start your Campaign
        </button>
      </div>
    </section>
  )
}

export default CampaignCTA
