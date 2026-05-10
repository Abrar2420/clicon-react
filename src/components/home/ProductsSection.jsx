const productColumns = [
  {
    heading: "FLASH SALE TODAY",
    products: [
      { image: "/images/home/products_1_1.png", name: "Bose Sport Earbuds - Wireless Earphones - Bluetooth In Ear...", price: "$1,500" },
      { image: "/images/home/products_1_2.png", name: "Simple Mobile 4G LTE Prepaid Smartphone", price: "$1,500" },
      { image: "/images/home/products_1_3.png", name: "4K UHD LED Smart TV with Chromecast Built-in", price: "$1,500" },
    ],
  },
  {
    heading: "BEST SELLERS",
    products: [
      { image: "/images/home/products_2_1.png", name: "Samsung Electronics Samsung Galexy S21 5G", price: "$1,500" },
      { image: "/images/home/products_2_2.png", name: "Simple Mobile 5G LTE Galexy 12 Mini 512GB Gaming Phone", price: "$1,500" },
      { image: "/images/home/products_2_3.png", name: "Sony DSCHX8 High Zoom Point & Shoot Camera", price: "$1,500" },
    ],
  },
  {
    heading: "TOP RATED",
    products: [
      { image: "/images/home/products_3_!.png", name: "Portable Wshing Machine, 11lbs capacity Model 18NMF...", price: "$1,500" },
      { image: "/images/home/products_3_2.png", name: "Sony DSCHX8 High Zoom Point & Shoot Camera", price: "$1,500" },
      { image: "/images/home/products_3_3.png", name: "Dell Optiplex 7000x7480 All-in-One Computer Monitor", price: "$1,500" },
    ],
  },
  {
    heading: "NEW ARRIVAL",
    products: [
      { image: "/images/home/products_4_1.png", name: "TOZO T6 True Wireless Earbuds Bluetooth Headpho...", price: "$1,500" },
      { image: "/images/home/products_4_2.png", name: "JBL FLIP 4 - Waterproof Portable Bluetooth Speaker...", price: "$1,500" },
      { image: "/images/home/products_4_3.png", name: "Wyze Cam Pan v2 1080p Pan/Tilt/Zoom Wi-Fi Indoor Smar...", price: "$1,500" },
    ],
  },
]

function ProductsSection() {
  return (
    <section>
      <div className="container">
        <div className="flex gap-6 justify-between mb-[4.5rem]">
          {productColumns.map((col, colIndex) => (
            <div key={colIndex} className="flex flex-col gap-y-4">
              <h2 className="text-grey_900 body_medium_600">{col.heading}</h2>
              {col.products.map((product, productIndex) => (
                <div key={productIndex} className="flex items-center p-3 gap-x-3 border border-grey_100">
                  <picture>
                    <img src={product.image} alt="" />
                  </picture>
                  <div>
                    <h4 className="body_small_400 text-grey_900">{product.name}</h4>
                    <p className="body_small_600 text-secondary_500">{product.price}</p>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProductsSection
