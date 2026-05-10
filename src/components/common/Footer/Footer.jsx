const topCategories = [
  "Computer & Laptop", "SmartPhone", "Headphone",
  "Accessories", "Camera & Photo", "TV & Homes",
]

const quickLinks = [
  "Shop Product", "Shoping Cart", "Wishlist",
  "Compare", "Track Order", "Customer Help", "About Us",
]

const popularTags = [
  "Game", "iphone", "TV", "Asus Laptops", "Macbook", "SSD",
  "Graphics Card", "Power Bank", "Smart TV", "Speaker", "Tablet",
  "Microwave", "Samsung",
]

function FooterListItem({ label }) {
  return (
    <li className="group flex items-center">
      <span className="opacity-0 hidden group-hover:inline-block text-warning_500 me-2 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200">
        <i className="fa-duotone fa-regular fa-horizontal-rule me-1"></i>
      </span>
      <a href="#" className="body_small_500 text-grey_400 transition-colors duration-200 group-hover:text-grey_00">
        {label}
      </a>
    </li>
  )
}

function Footer() {
  return (
    <footer>
      <div className="bg-grey_900 w-full border-b border-grey_800">
        <div className="container">
          <div className="grid grid-cols-12 gap-6 py-[4.5rem]">
            {/* contacts */}
            <div className="col-span-3">
              <div>
                <div className="flex gap-2 items-center mb-6">
                  <picture>
                    <img src="/images/home/orange_logo.png" alt="" />
                  </picture>
                  <h2 className="text-grey_00 heading_01 font-bold">CLICON</h2>
                </div>
                <p className="body_small_400 text-grey_500 mb-1">Customer Supports:</p>
                <p className="body_large_500 text-grey_00 mb-3">(629) 555-0129</p>
                <p className="body_medium_400 text-grey_300 pe-12 mb-3">
                  4517 Washington Ave. Manchester, Kentucky 39495
                </p>
                <p className="body_medium_500 text-grey_00 cursor-pointer">info@kinbo.com</p>
              </div>
            </div>
            {/* top categories */}
            <div className="col-span-2">
              <div>
                <h4 className="label_02 text-grey_00 mb-3">Top Category</h4>
                <ul className="flex flex-col gap-3">
                  {topCategories.map((cat) => (
                    <FooterListItem key={cat} label={cat} />
                  ))}
                  <li>
                    <a className="body_small_500 hover:text-warning_500 text-grey_00 pe-2" href="#">
                      Browse All Product <i className="fa-whiteboard fa-semibold fa-arrow-right"></i>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            {/* quick links */}
            <div className="col-span-2">
              <div>
                <h4 className="label_02 text-grey_00 mb-3">Quick links</h4>
                <ul className="flex flex-col gap-3">
                  {quickLinks.map((link) => (
                    <FooterListItem key={link} label={link} />
                  ))}
                </ul>
              </div>
            </div>
            {/* downloads */}
            <div className="col-span-2">
              <div>
                <h4 className="label_02 text-grey_00 mb-4">Download App</h4>
                <div className="flex gap-4 items-center justify-center py-5 px-4 bg-grey_800 mb-3 cursor-pointer">
                  <div className="text-[2rem] text-grey_00">
                    <i className="fa-brands fa-google-play"></i>
                  </div>
                  <div>
                    <h3 className="body_xs_400 text-grey_00">Get it now</h3>
                    <h3 className="body_medium_600 text-grey_00">Google Play</h3>
                  </div>
                </div>
                <div className="flex gap-4 items-center justify-center py-5 px-4 bg-grey_800 mb-3 cursor-pointer">
                  <div className="text-[2rem] text-grey_00">
                    <i className="fa-brands fa-apple"></i>
                  </div>
                  <div>
                    <h3 className="body_xs_400 text-grey_00">Get it now</h3>
                    <h3 className="body_medium_600 text-grey_00">App Store</h3>
                  </div>
                </div>
              </div>
            </div>
            {/* popular tags */}
            <div className="col-span-3">
              <div>
                <h4 className="label_02 text-grey_00 mb-4">Popular Tag</h4>
                <div className="flex flex-wrap gap-2">
                  {popularTags.map((tag) => (
                    <div key={tag} className="py-2 px-3 rounded-sm border border-grey_800 cursor-pointer hover:border-grey_00 hover:bg-grey_800">
                      <span className="body_small_500 text-grey_00">{tag}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* copyright */}
      <div className="bg-grey_900 w-full">
        <div className="container">
          <div className="flex items-center justify-center py-6">
            <h3 className="body_small_400 text-grey_300">
              Kinbo - eCommerce Template © 2025. Design by Templatecookie modify by Syed Abrar
            </h3>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
