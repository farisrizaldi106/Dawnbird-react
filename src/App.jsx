import Navbar from './components/Navbar';
import Hero from './components/Hero';
import NewCollections from './components/NewCollections';
import GenderCollections from './components/GenderCollections';
import ProductCarousel from './components/ProductCarousel';
import WinterEssentials from './components/WinterEssentials';
import EditorialSocial from './components/EditorialSocial';
import Footer from './components/Footer';
import { bestSellers } from './data/products';

export default function App() {
  return (
    <div className='min-h-screen flex flex-col'>
      <Navbar />
      <main className='flex-1'>
        <Hero />
        <NewCollections />
        <GenderCollections />

        <ProductCarousel title='BEST SELLERS' products={bestSellers} />
        <WinterEssentials />
        <EditorialSocial />
      </main>
      <Footer />
    </div>
  );
}
