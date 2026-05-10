const features = [
  {
    icon: "fa-sharp fa-thin fa-box-isometric-tape",
    title: "FASTER DELIVERY",
    subtitle: "Delivery in 24/H",
  },
  {
    icon: "fa-light fa-trophy",
    title: "24 Hours Return",
    subtitle: "100% money-back guarantee",
  },
  {
    icon: "fa-light fa-credit-card",
    title: "Secure Payment",
    subtitle: "Your money is safe",
  },
  {
    icon: "fa-jelly fa-regular fa-headphones",
    title: "Support 24/7",
    subtitle: "Live contact/message",
  },
]

function FeaturesSection() {
  return (
    <section>
      <div className="container">
        <div className="flex items-center justify-between p-4 border-grey_100 border">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center gap-2 px-4 py-4">
              <span className="text-grey_900 text-[2rem]">
                <i className={feature.icon}></i>
              </span>
              <div>
                <h5 className="label_03 text-grey_900">{feature.title}</h5>
                <p className="body_samll_400 text-grey_600">{feature.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturesSection
