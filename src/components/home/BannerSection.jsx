function BannerSection() {
  return (
    <section>
      <div className="container">
        <div className="flex gap-x-6 mb-18">
          {/* banner left */}
          <div className="bg-grey_50">
            <div className="flex gap-10 my-11 mx-10">
              <div className="flex flex-col justify-start items-start">
                <h3 className="bg-secondary_500 text-grey_00 body_small_600 mb-2 py-1.5 px-3">
                  INTRODUCING
                </h3>
                <h2 className="heading_01 text-grey_900 mb-3">
                  New Apple Homepod Mini
                </h2>
                <p className="body_medium_400 text-grey_700 mb-5">
                  Jam-packed with innovation, HomePod mini delivers
                  unexpectedly.
                </p>
                <button className="flex gap-x-2 items-center cursor-pointer px-6 bg-primary_500 text-grey_00 heading_07 border-2 border-primary_500 rounded-sm hover:bg-transparent hover:text-grey_900 transition-colors duration-200 mb-5">
                  SHOP NOW
                  <i className="fa-whiteboard fa-semibold fa-arrow-right"></i>
                </button>
              </div>
              <div className="shrink-0">
                <picture>
                  <img src="/images/home/banner_left.png" alt="" />
                </picture>
              </div>
            </div>
          </div>
          {/* banner right */}
          <div className="bg-grey_900">
            <div className="flex ms-11 mt-11">
              <div className="flex flex-col justify-start items-start">
                <h3 className="py-1.5 px-3 bg-warning_400 text-grey_900 body_small_600 mb-2">
                  INTRODUCING
                </h3>
                <h2 className="heading_01 text-grey_00 mb-3">
                  Xiaomi Mi 11 Ultra 12GB+256GB
                </h2>
                <p className="body_medium_400 text-grey_300 mb-5">
                  *Data provided by internal laboratories. Industry measurment.
                </p>
                <button className="flex gap-x-2 items-center cursor-pointer px-6 bg-primary_500 text-grey_00 heading_07 border-2 border-primary_500 rounded-sm hover:bg-transparent hover:text-primary_500 transition-colors duration-200">
                  SHOP NOW
                  <i className="fa-whiteboard fa-semibold fa-arrow-right"></i>
                </button>
              </div>
              <div className="shrink-0">
                <picture>
                  <img src="/images/home/banner_rihgt.png" alt="" />
                </picture>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BannerSection;
