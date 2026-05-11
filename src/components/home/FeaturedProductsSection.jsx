import { useQuery } from "@tanstack/react-query";
import { api } from "../../api/api";

// const featuredProducts = [
//   {
//     image: "/images/home/featured1.png",
//     name: "TOZO T6 True Wireless Earbuds Bluetooth Headphon...",
//     price: "$2,300",
//     rating: 5,
//     reviews: 738,
//   },
//   {
//     image: "/images/home/featured2.png",
//     name: "Samsung Electronics Samsung Galexy S21 5G",
//     price: "$2,300",
//     rating: 5,
//     reviews: 536,
//   },
//   {
//     image: "/images/home/featured3.png",
//     name: "Amazon Basics High-Speed HDMI Cable (18 Gbps, 4K/6...",
//     price: "$360",
//     rating: 5,
//     reviews: 423,
//   },
//   {
//     image: "/images/home/featured4.png",
//     name: "Portable Wshing Machine, 11lbs capacity Model 18NMF...",
//     price: "$80",
//     rating: 4,
//     reviews: 816,
//   },
//   {
//     image: "/images/home/featured5.png",
//     name: "Wired Over-Ear Gaming Headphones with USB",
//     price: "$1,500",
//     rating: 5,
//     reviews: 647,
//   },
//   {
//     image: "/images/home/featured6.png",
//     name: "Polaroid 57-Inch Photo/Video Tripod with Deluxe Tripod Ca...",
//     price: "$1,200",
//     rating: 4,
//     reviews: 877,
//   },
//   {
//     image: "/images/home/featured7.png",
//     name: "Dell Optiplex 7000x7480 All-in-One Computer Monitor",
//     price: "$250",
//     rating: 5,
//     reviews: 426,
//   },
//   {
//     image: "/images/home/featured8.png",
//     name: "4K UHD LED Smart TV with Chromecast Built-in",
//     price: "$230",
//     rating: 5,
//     reviews: 583,
//   },
// ];

const menuItems = ["All Products", "Smart Phone", "Laptop", "Headphone", "TV"];

async function getProducts() {
  const res = await api.get("/products");
  console.log(res);
  return res.data;
}

function StarRating({ rating }) {
  return (
    <span className="text-primary_500 text-xs">
      {[1, 2, 3, 4, 5].map((star) => (
        <i
          key={star}
          className={star <= rating ? "fa-solid fa-star" : "fa-thin fa-star"}
        ></i>
      ))}
    </span>
  );
}

function ProductCard({ product }) {
  return (
    <div className="flex flex-col p-4 border border-grey_100 cursor-pointer hover:border-grey_200 rounded-sm hover:shadow-lg">
      {/* card image with hover overlay */}
      <div className="mb-6 relative overflow-hidden group">
        <img src={product.thumbnail} alt="" />
        <div className="opacity-0 group-hover:opacity-100 transition-all duration-200 absolute flex items-center justify-center inset-0 bg-black/30 top-0">
          <div className="flex gap-2">
            <span className="p-3 bg-grey_00 hover:text-grey_00 hover:bg-primary_500 text-[1rem] rounded-full">
              <i className="fa-light fa-heart"></i>
            </span>
            <span className="p-3 bg-grey_00 hover:text-grey_00 hover:bg-primary_500 text-[1rem] rounded-full">
              <i className="fa-sharp fa-thin fa-cart-plus"></i>
            </span>
            <span className="p-3 bg-grey_00 hover:text-grey_00 hover:bg-primary_500 text-[1rem] rounded-full">
              <i className="fa-slab-press fa-regular fa-eye"></i>
            </span>
          </div>
        </div>
      </div>
      {/* card details */}
      <div className="mb-2">
        <StarRating rating={product.rating} />
        <span className="text-grey_500 body_tiny_400">
          {" "}
          ({product.reviews.length})
        </span>
      </div>
      <p className="body_small_400 text-grey_900 mb-2">{product.title}</p>
      <p className="body_small_600 text-secondary_500">{product.price}</p>
    </div>
  );
}

function FeaturedProductsSection() {
  const { isPending, isError, data, error } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  if (isPending) {
    return <span>Loading...</span>;
  }

  if (isError) {
    return <span>Error: {error.message}</span>;
  }

  return (
    <section>
      <div className="container">
        <div className="flex gap-6 mb-18">
          {/* left side banner */}
          <div className="bg-warning_300 h-fit">
            <div className="flex flex-col px-4.5 pt-8 pb-4 items-center">
              <h4 className="body_small_600 text-danger_600 mb-2">
                COMPUTER & ACCESSORIES
              </h4>
              <h3 className="heading_01 text-grey_900 mb-3">32% Discount</h3>
              <p className="body_medium_400 text-grey_700 mb-4">
                For all ellectronics products
              </p>
              <div className="flex gap-2 items-center mb-8">
                <p className="body_small_500 text-grey_900">Offers ends in:</p>
                <p className="body_small_600 text-grey_900 py-3 px-1.5 bg-grey_00">
                  ENDS OF CHRISTMAS
                </p>
              </div>
              <button className="flex gap-x-2 items-center cursor-pointer px-8 bg-primary_500 text-grey_00 heading_06 border-2 border-primary_500 rounded-sm hover:text-grey_900 hover:bg-transparent hover:border-grey_900 transition-colors duration-200">
                SHOP NOW
                <i className="fa-whiteboard fa-semibold fa-arrow-right"></i>
              </button>
            </div>
            <div>
              <picture>
                <img src="/images/home/featured_banner.jpg" alt="" />
              </picture>
            </div>
          </div>
          {/* ------------------ right side products ------------- */}
          <div className="flex-1">
            {/* heading + menu */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="heading_03 text-grey_900">Featured Products</h2>
              </div>
              <div>
                <ul className="flex items-center">
                  {menuItems.map((item) => (
                    <li
                      key={item}
                      className="p-2 border-b hover:border-primary_500 hover:text-grey_900 text-grey_400 body_small_400"
                    >
                      <a href="#">{item}</a>
                    </li>
                  ))}
                  <li className="ps-4">
                    <a
                      className="body_small_600 hover:text-primary_500 text-grey_900 pe-2"
                      href="#"
                    >
                      Browse All Product{" "}
                      <i className="fa-whiteboard fa-semibold fa-arrow-right"></i>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            {/* ---------------- product cards grid ---------------- */}
            <div className="grid grid-cols-4 gap-4">
              {data.products.slice(0, 8).map((product) => (
                <ProductCard key={product.id} product={product} /> //product={products} as props
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturedProductsSection;
