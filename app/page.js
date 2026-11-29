import Image from 'next/image';
import Link from 'next/link';
import { getFeaturedTours, getSettings, DEFAULT_MOSAIC } from '@/lib/publicData';
import './page.css';

// ISR (issue #1): served from cache, regenerated at most hourly; admin edits revalidate.
export const revalidate = 3600;

async function getMosaicPhotos() {
  const mosaic = (await getSettings()).homepage_mosaic;
  return Array.isArray(mosaic) && mosaic.length > 0 ? mosaic : DEFAULT_MOSAIC;
}

export default async function Home() {
  const featuredTours = await getFeaturedTours();
  const mosaicPhotos = await getMosaicPhotos();

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-mosaic">
          {mosaicPhotos.map((url, i) => (
            <div key={url} className={`mosaic-item item-${i + 1}`}>
              <Image src={url} alt={`Greece Landmark ${i + 1}`} fill priority={i < 2} className="object-cover" />
            </div>
          ))}
          <div className="hero-overlay"></div>
        </div>
        <div className="container hero-content text-center">
          <h1 className="hero-title">Experience Greece<br/>Beyond the Guidebook</h1>
          <p className="hero-subtitle">George’s Papatheodorou Taxi Transfer & Tours. Premium private service. No upfront payments.</p>
          <Link href="/book" className="btn btn-primary btn-large">Request a Tour</Link>
        </div>
      </section>

      {/* Trust & Features Section */}
      <section className="features-section editorial-section">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card text-center">
              <h3 className="font-serif">No Deposit Required</h3>
              <p>Book your tour today without paying a dime upfront. We operate on trust and reputation.</p>
            </div>
            <div className="feature-card text-center">
              <h3 className="font-serif">Pay After the Tour</h3>
              <p>Experience the journey first. Pay easily by cash or card (POS) when your tour is completed.</p>
            </div>
            <div className="feature-card text-center">
              <h3 className="font-serif">Private & Personalized</h3>
              <p>Your pace, your interests. All group sizes welcome in premium comfort, exploring at your own rhythm.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Tours Section */}
      <section className="tours-section editorial-section">
        <div className="container">
          <div className="section-header text-center">
            <h2>Hand-Crafted Itineraries</h2>
            <p>Our most popular experiences around Athens and Southern Greece</p>
          </div>
          
          <div className="tours-grid">
            {featuredTours.map(tour => (
              <Link href={`/tours/${tour.slug}`} key={tour.id} className="tour-card">
                <div className="tour-card-image">
                  {tour.photos && tour.photos.length > 0 ? (
                    <Image 
                      src={tour.photos[0].url} 
                      alt={tour.title}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="placeholder-image">No Image</div>
                  )}
                </div>
                <div className="tour-card-content">
                  <h3 className="tour-card-title">{tour.title}</h3>
                  <p className="tour-card-desc">{tour.shortDesc}</p>
                  <div className="tour-card-meta">
                    <span>{tour.duration}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center" style={{ marginTop: 'var(--space-xl)' }}>
            <Link href="/tours" className="btn btn-outline">View All Tours</Link>
          </div>
        </div>
      </section>

      {/* Meet George Section */}
      <section className="about-section editorial-section">
        <div className="container about-grid">
          <div className="about-image-wrapper">
            <div className="george-image">
              <Image 
                src="/photos/george/george.jpg" 
                alt="George - Your Private Driver in Greece"
                fill
                className="object-cover rounded-lg shadow-xl"
              />
            </div>
          </div>
          <div className="about-content">
            <h2>Meet George</h2>
            <p>I'm a professional, licensed taxi driver with years of experience showing travelers the real Greece. My goal is to make you feel like a welcomed guest, not just a tourist.</p>
            <p>From the bustling streets of Athens to the ancient ruins of Delphi and the sunset at Sounio, I provide safe, comfortable, and highly personalized transportation.</p>
            <p>I believe in honest service. That's why I never ask for a deposit. You book, we drive, you enjoy, and you pay at the end.</p>
            <Link href="/book" className="btn btn-primary" style={{ marginTop: 'var(--space-md)' }}>Ride with George</Link>
          </div>
        </div>
      </section>

      {/* Value Proposition CTA */}
      <section className="cta-section editorial-section text-center">
        <div className="container">
          <h2>Ready for an Unforgettable Journey?</h2>
          <p className="cta-subtitle">Let us handle the driving while you take in the views.</p>
          <div className="cta-buttons">
            <Link href="/book" className="btn btn-primary">Request Quote</Link>
            <Link href="/tours" className="btn btn-outline" style={{ color: 'white', borderColor: 'white' }}>Explore Tours</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
