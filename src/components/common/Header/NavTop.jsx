function NavTop() {
  return (
    <div className="flex w-full bg-secondary_700 border-b border-gray-300">
      <div className="container">
        <div className="flex items-center justify-between py-4">
          {/* navbar top left */}
          <div>
            <p className="body_samll_400 text-grey_00">
              Welcome to Clicon online eCommerce store.
            </p>
          </div>
          {/* navbar top right - social icons */}
          <div className="flex gap-x-3 text-grey_00">
            <p className="body_samll_400 text-grey_00">Follow us:</p>
            <span className="cursor-pointer hover:text-grey_100"><i className="fa-brands fa-twitter"></i></span>
            <span className="cursor-pointer hover:text-grey_100"><i className="fa-brands fa-facebook"></i></span>
            <span className="cursor-pointer hover:text-grey_100"><i className="fa-brands fa-pinterest-p"></i></span>
            <span className="cursor-pointer hover:text-grey_100"><i className="fa-brands fa-reddit"></i></span>
            <span className="cursor-pointer hover:text-grey_100"><i className="fa-brands fa-youtube"></i></span>
            <span className="cursor-pointer hover:text-grey_100"><i className="fa-brands fa-instagram"></i></span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NavTop
