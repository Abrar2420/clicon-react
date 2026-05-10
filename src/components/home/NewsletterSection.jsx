const brandLogos = [
  "/images/home/newsletter1.png",
  "/images/home/newsletter2.png",
  "/images/home/newsletter3.png",
  "/images/home/newsletter4.png",
  "/images/home/newsletter5.png",
]

function NewsletterSection() {
  return (
    <section>
      <div className="w-full bg-secondary_700">
        <div className="container">
          <div className="flex flex-col justify-center items-center gap-y-8 py-[4.5rem] px-80">
            <div>
              <h2 className="heading_01 text-grey_00 text-center mb-3">Subscribe to our newsletter</h2>
              <p className="body_medium_400 text-grey_00 text-center mb-8 px-8">
                Praesent fringilla erat a lacinia egestas. Donec vehicula tempor libero et cursus.
                Donec non quam urna. Quisque vitae porta ipsum.
              </p>
              {/* email input */}
              <div className="relative text-center mb-16">
                <input
                  type="email"
                  placeholder="Email address"
                  className="w-full bg-grey_00 placeholder:text-grey_500 placeholder:text-[1rem] placeholder:leading-6 py-6 px-7 outline-none rounded-[3px] focus:border-[2px] focus:border-primary_500"
                />
                <button className="absolute top-1/2 -translate-y-1/2 right-3 flex gap-x-2 items-center cursor-pointer px-6 bg-primary_500 text-grey_00 heading_07 border-2 border-primary_500 rounded-sm hover:bg-transparent hover:text-grey_900 transition-colors duration-200">
                  SUBSCRIBE
                  <i className="fa-whiteboard fa-semibold fa-arrow-right"></i>
                </button>
              </div>
              {/* brand logos */}
              <div className="flex items-center justify-around">
                {brandLogos.map((logo, index) => (
                  <img key={index} className="cursor-pointer hover:brightness-75" src={logo} alt="" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default NewsletterSection
