const niches = [
  'Beauty', 'Fashion', 'Tech', 'Gaming', 'Fitness', 'Food', 'Travel',
  'Finance', 'Home Decor', 'Parenting', 'Pets', 'Automotive', 'Music',
  'Comedy', 'Education',
]

const BrowseByNiche = () => {
  return (
    <section id="niches" className="px-6 lg:px-[190px]">
      <div className="max-w-[1564px] mx-auto flex flex-col items-stretch gap-[40px]">
        {/* Heading — Figma Heading 4 */}
        <div className="flex justify-center">
          <h3 className="font-bold text-xl leading-5 tracking-[0.15em] uppercase text-text-secondary text-center">
            BROWSE BY NICHE
          </h3>
        </div>

        {/* Tags Container — Figma Container */}
        <div className="flex flex-wrap justify-center gap-4">
          {niches.map((niche, index) => (
            <button
              key={niche}
              className="niche-tag px-9 py-[18px] bg-white border-[1.75px] border-bg-tag rounded-full font-semibold text-2xl leading-[35px] text-text-secondary hover:border-purple hover:text-purple transition-all duration-200 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              {niche}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export default BrowseByNiche
