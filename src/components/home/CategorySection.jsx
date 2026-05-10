const categories = [
  { image: "/images/home/category1.png", name: "Computer & Laptop" },
  { image: "/images/home/category2.png", name: "SmartPhone" },
  { image: "/images/home/category3.png", name: "Headphones" },
  { image: "/images/home/category4.png", name: "Accessories" },
  { image: "/images/home/category5.png", name: "Camera & Photo" },
  { image: "/images/home/category6.png", name: "TV & Homes" },
];

function CategorySection() {
  return (
    <section>
      <div className="container">
        <div className="mb-18">
          {/* heading */}
          <div className="flex items-center justify-center">
            <h2 className="heading_01 text-grey_900 mb-10">
              Shop with Categorys
            </h2>
          </div>
          {/* category slider */}
          <div className="flex items-center justify-between relative">
            {categories.map((cat, index) => (
              <div key={index} className="text-center py-6 px-7">
                <img src={cat.image} alt="" />
                <h3 className="body_medium_500 text-grey_900 pt-4">
                  {cat.name}
                </h3>
              </div>
            ))}
            <button className="absolute top-1/2 -left-5 -translate-y-2/4 bg-primary_500 text-grey_00 flex items-center justify-center w-12 h-12 rounded-full">
              <i className="fa-light fa-arrow-left"></i>
            </button>
            <button className="absolute top-1/2 -right-5 -translate-y-2/4 bg-primary_500 text-grey_00 flex items-center justify-center w-12 h-12 rounded-full">
              <i className="fa-light fa-arrow-right"></i>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CategorySection;
