import mayaChen from '../../assets/maya_chen-5d8802.png'
import zoeRivera from '../../assets/zoe_rivera-5d8802.png'
import alexKim from '../../assets/alex_kim-416d0d.png'
import sofiaTorres from '../../assets/sofia_torres-5d8802.png'

const creators = [
  {
    id: 1,
    name: 'Maya Chen',
    category: 'Beauty & Lifestyle',
    followers: '2.4M',
    price: 'from $850',
    image: mayaChen,
  },
  {
    id: 2,
    name: 'Zoe Rivera',
    category: 'Fashion & Style',
    followers: '1.8M',
    price: 'from $650',
    image: zoeRivera,
  },
  {
    id: 3,
    name: 'Alen Kim',
    category: 'Tech Reviews',
    followers: '950K',
    price: 'from $1,200',
    image: alexKim,
  },
  {
    id: 4,
    name: 'Sofia Torres',
    category: 'UGC Creator',
    followers: '1.5M',
    price: 'from $450',
    image: sofiaTorres,
  },
]

const CreatorCards = () => {
  return (
    <section id="creator-cards" className="px-6 lg:px-[160px]">
      <div className="max-w-[1600px] mx-auto flex flex-col gap-[36px]">

        {/* Section Header */}
        <div className="flex justify-end">
          <a
            href="#"
            className="font-semibold text-xl text-black hover:opacity-70 transition-opacity"
          >
            See All
          </a>
        </div>

        {/* Cards Grid — horizontal flow, 30px gap (Figma Frame 24) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[30px]">
          {creators.map((creator, index) => (
            <div
              key={creator.id}
              className="relative overflow-hidden cursor-pointer group"
              style={{
                // Card: 377.5 × 503.33px ratio, radius 40px
                borderRadius: '40px',
                aspectRatio: '377.5 / 503.33',
                width: '100%',
                // Figma: #FFFFFF at 0.2% — very subtle white tint on the card surface
                backgroundColor: 'rgba(255,255,255,0.002)',
                // Figma shadow: X 0, Y 31.25, Blur 62.5, Spread -15, #000 25%
                boxShadow: '0px 31.25px 62.5px -15px rgba(0,0,0,0.25)',
                animationDelay: `${index * 0.15}s`,
              }}
            >
              {/* Background Image — fills card, zooms on hover */}
              <img
                src={creator.image}
                alt={creator.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Gradient overlay — dark at bottom, clear at top */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(0deg, rgba(0,0,0,0.80) 0%, rgba(0,0,0,0.20) 50%, rgba(0,0,0,0.00) 100%)',
                }}
              />

              {/* Bottom content — Figma Frame 23
                  Width: 325px, top: 369.58px, left: 26px, gap: 18px
                  We use absolute bottom positioning with left/right padding */}
              <div
                className="absolute left-0 right-0 flex flex-col"
                style={{
                  bottom: 0,
                  padding: '0 26px 26px 26px',
                  gap: '18px',
                }}
              >
                {/* Name & Category */}
                <div className="flex flex-col gap-0">
                  <h3
                    className="font-semibold text-white"
                    style={{ fontSize: '22px', lineHeight: '35px' }}
                  >
                    {creator.name}
                  </h3>
                  <p
                    className="text-white"
                    style={{
                      fontSize: '15px',
                      lineHeight: '20px',
                      opacity: 0.8,
                    }}
                  >
                    {creator.category}
                  </p>
                </div>

                {/* Followers & Price row */}
                <div className="flex items-center justify-between">
                  {/* Follower count */}
                  <span
                    className="font-semibold text-white"
                    style={{ fontSize: '16px', lineHeight: '20px' }}
                  >
                    {creator.followers}
                  </span>

                  {/* Price pill — frosted glass (Figma glass-overlay) */}
                  <div
                    style={{
                      borderRadius: '9999px',
                      padding: '5px 15px',
                      // Frosted glass: dark semi-transparent background + subtle blur
                      backgroundColor: 'rgba(255,255,255,0.15)',
                      backdropFilter: 'blur(10px)',
                      WebkitBackdropFilter: 'blur(10px)',
                      border: '0.5px solid rgba(255,255,255,0.2)',
                    }}
                  >
                    <span
                      className="text-white"
                      style={{ fontSize: '15px', lineHeight: '18.75px' }}
                    >
                      {creator.price}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default CreatorCards