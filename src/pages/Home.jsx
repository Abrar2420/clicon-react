import Header from "../components/common/Header/Header"
import Footer from "../components/common/Footer/Footer"
import HeroSection from "../components/home/HeroSection"
import FeaturesSection from "../components/home/FeaturesSection"
import CategorySection from "../components/home/CategorySection"
import FeaturedProductsSection from "../components/home/FeaturedProductsSection"
import BannerSection from "../components/home/BannerSection"
import ProductsSection from "../components/home/ProductsSection"
import NewsletterSection from "../components/home/NewsletterSection"

function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <FeaturesSection />
        <CategorySection />
        <FeaturedProductsSection />
        <BannerSection />
        <ProductsSection />
        <NewsletterSection />
      </main>
      <Footer />
    </>
  )
}

export default Home
