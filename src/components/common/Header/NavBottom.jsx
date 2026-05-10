function NavBottom() {
  return (
    <div className="flex w-full border-grey_300 border-b">
      <div className="container">
        <div className="flex items-center justify-between py-4">
          {/* nav links */}
          <ul className="flex items-center gap-x-6 text-grey_600 body_small_400">
            <li className="hover:text-grey_900 hover:body_small_500 hover:bg-grey_50 rounded-sm cursor-pointer py-3 px-6 text-center">
              <a href="#">All Category</a>
              <i className="fa-regular fa-angle-down"></i>
            </li>
            <li className="hover:text-grey_900 hover:body_small_500 rounded-sm cursor-pointer">
              <i className="fa-sharp fa-light fa-location-dot"></i>
              <a href="#"> Track Order</a>
            </li>
            <li className="hover:text-grey_900 hover:body_small_500 rounded-sm cursor-pointer">
              <i className="fa-light fa-repeat"></i>
              <a href="#"> Compare</a>
            </li>
            <li className="hover:text-grey_900 hover:body_small_500 rounded-sm cursor-pointer">
              <i className="fa-jelly fa-regular fa-headphones"></i>
              <a href="#"> Customer Support</a>
            </li>
            <li className="hover:text-grey_900 hover:body_small_500 rounded-sm cursor-pointer">
              <i className="fa-sharp fa-light fa-circle-info"></i>
              <a href="#"> Need Help</a>
            </li>
          </ul>
          {/* phone */}
          <div className="flex items-center gap-2">
            <span className="text-grey_900 body_large_400 cursor-pointer">
              <i className="fa-light fa-phone-volume"></i>
            </span>
            <span className="text-grey_900 body_large_400 cursor-pointer">+1-202-555-0104</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NavBottom
