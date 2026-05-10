function HeroSection() {
  return (
    <section>
      <div className="container">
        <div className="flex items-center">
          {/* hero left */}
          <div className="w-4/12">
            <div className="flex flex-col items-start">
              <p className="text-center text-secondary_600 body_small_600 mb-1">
                <i className="fa-duotone fa-regular fa-horizontal-rule me-1"></i>
                THE BEST PLACE TO PLAY
              </p>
              <h2 className="display_03 text-grey_900 mb-4">Xbox Consoles</h2>
              <p className="text-grey_700 body_large_400 mb-6">
                Save up to 50% on select Xbox games. Get 3 months of PC Game Pass for $2 USD.
              </p>
              <button className="flex gap-x-2 items-center cursor-pointer px-8 bg-primary_500 text-grey_00 heading_06 border-2 border-primary_500 rounded-sm hover:bg-transparent hover:text-grey_900 transition-colors duration-200">
                SHOP NOW
                <i className="fa-whiteboard fa-semibold fa-arrow-right"></i>
              </button>
            </div>
          </div>
          {/* hero middle */}
          <div>
            <div className="relative me-20 ms-9 shrink-0">
              <img src="/images/home/hero1.png" alt="" />
              <span className="absolute top-0 right-0 bg-secondary_500 text-grey_00 px-6 py-8 text-[22px] font-semibold rounded-full text-center">
                $299
              </span>
            </div>
          </div>
          {/* hero right */}
          <div className="w-4/12">
            <div className="flex flex-col gap-6 py-6">
              {/* hero right top */}
              <div className="flex bg-grey_900">
                <div className="py-11 ps-10 w-1/2">
                  <h4 className="text-warning_500 label_03 mb-1">Summer Sales</h4>
                  <h2 className="heading_03 text-grey_00 mb-4">New Google Pixel 6 Pro</h2>
                  <button className="flex gap-x-2 items-center cursor-pointer px-6 bg-primary_500 text-grey_00 heading_07 border-2 border-primary_500 rounded-sm hover:bg-transparent transition-colors duration-200">
                    SHOP NOW
                    <i className="fa-whiteboard fa-semibold fa-arrow-right"></i>
                  </button>
                </div>
                <div className="relative w-1/2">
                  <span className="absolute right-4 top-11 bg-warning_400 body_medium_600 text-grey_900 py-2 px-4">
                    29% OFF
                  </span>
                  <img className="absolute bottom-0 right-0" src="/images/home/hero2.png" alt="" />
                </div>
              </div>
              {/* hero right bottom */}
              <div className="flex">
                <div className="flex items-center py-10 px-8">
                  <div className="w-1/2">
                    <img src="/images/home/hero3.png" alt="" />
                  </div>
                  <div className="w-1/2">
                    <h2 className="mb-3 heading_03 text-grey_900">Xiaomi FlipBuds Pro</h2>
                    <h4 className="text-secondary_500 body_large_600 mb-5">$299 USD</h4>
                    <button className="flex gap-x-2 items-center cursor-pointer px-6 bg-primary_500 text-grey_00 heading_07 border-2 border-primary_500 rounded-sm hover:bg-transparent hover:text-grey_900 transition-colors duration-200">
                      SHOP NOW
                      <i className="fa-whiteboard fa-semibold fa-arrow-right"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
