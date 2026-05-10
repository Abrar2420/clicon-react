import Banner from "./Banner"
import NavTop from "./NavTop"
import NavMiddle from "./NavMiddle"
import NavBottom from "./NavBottom"

function Header() {
  return (
    <header>
      <Banner />
      <nav>
        <NavTop />
        <NavMiddle />
        <NavBottom />
      </nav>
    </header>
  )
}

export default Header
