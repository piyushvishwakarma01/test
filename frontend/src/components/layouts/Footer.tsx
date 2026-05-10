import { Link } from 'react-router-dom'

const footerColumns = [
  { title: 'Product', links: ['Find Creators', 'For Brands', 'Pricing', 'How it Works'] },
  { title: 'Company', links: ['About Us', 'Careers', 'Blog', 'Contact'] },
  { title: 'Creators', links: ['Join as Creators', 'Creator Guidelines', 'Payout FAQ', 'Creator Dashboard'] },
  { title: 'Legal', links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy'] },
]

const Footer = () => {
  return (
    <footer id="footer" className="bg-dark pt-[97px] pb-16 px-6 lg:px-[166px]">
      <div className="max-w-[1589px] mx-auto">
        <div className="border-t border-dark-border pt-[83px]">
          <div className="flex flex-col gap-[83px]">
            {/* Top Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 lg:gap-8">
              {/* Brand Column */}
              <div className="lg:col-span-2 flex flex-col gap-[30px]">
                <div className="flex items-center gap-[10px]">
                  <div className="w-[31px] h-[31px] bg-purple-footer rounded-[5px] flex items-center justify-center">
                    <span className="text-white font-bold text-sm">I</span>
                  </div>
                  <span className="font-bold text-[23px] leading-[36px] text-text-footer">Inflioo</span>
                </div>
                <p className="text-[18px] leading-[29px] text-text-gray">
                  Empowering brands to build<br />authentic connections through<br />the power of creators.
                </p>
                {/* Social Icons */}
                <div className="flex gap-5 pt-1">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-[30px] h-[25px] bg-text-gray rounded cursor-pointer hover:bg-text-footer transition-colors" />
                  ))}
                </div>
              </div>

              {/* Link Columns */}
              {footerColumns.map((col) => (
                <div key={col.title} className="flex flex-col gap-[31px]">
                  <h4 className="font-bold text-[21px] leading-[31px] text-text-footer">{col.title}</h4>
                  <div className="flex flex-col gap-[21px]">
                    {col.links.map((link) => (
                      <Link key={link} to="#" className="footer-link text-[18px] leading-[26px] text-text-gray hover:text-text-footer transition-colors">
                        {link}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
