function NavMiddle() {
  return (
    <div className="flex w-full bg-secondary_700">
      <div className="container">
        <div className="flex items-center justify-between py-5">
          {/* logo */}
          <div className="flex items-center gap-2">
            <picture>
              <img src="/images/home/logo.png" alt="" />
            </picture>
            <h2 className="heading_01 font-bold text-grey_00">CLICON</h2>
          </div>
          {/* search input */}
          <div className="flex items-center w-6/12 relative">
            <input
              className="py-3.5 px-4 w-full rounded-sm outline-none placeholder-grey_500 body_small_400"
              type="search"
              placeholder="Search for anyting..."
            />
            <span className="absolute top-2/4 transform -translate-y-2/4 right-4 text-[1.5rem] text-grey_900 cursor-pointer">
              <i className="fa-utility fa-semibold fa-magnifying-glass"></i>
            </span>
          </div>
          {/* cart / wishlist / user icons */}
          <div className="flex items-center gap-x-6">
            <span className="text-[2rem] text-grey_00"><i className="fa-whiteboard fa-semibold fa-cart-shopping"></i></span>
            <span className="text-[2rem] text-grey_00"><i className="fa-utility fa-semibold fa-heart"></i></span>
            <span className="text-[2rem] text-grey_00"><i className="fa-whiteboard fa-semibold fa-user"></i></span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NavMiddle
