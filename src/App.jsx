import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Categories from './components/Categories'
import Products from './components/Products'
import Reviews from './components/Reviews'
import Brands from './components/Brands'
import OfferBanner from './components/OfferBanner'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-canvas">
      <div id="top" />
      <Navbar />
      <main>
        <Hero />
        <Categories />
        <Products />
        <Reviews />
        <Brands />
        <OfferBanner />
      </main>
      <Footer />
    </div>
  )
}
