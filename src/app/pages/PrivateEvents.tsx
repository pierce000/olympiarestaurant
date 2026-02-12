import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { useOutletContext } from "react-router";

interface OutletContext {
  openReservation: () => void;
}

export function PrivateEvents() {
  const { openReservation } = useOutletContext<OutletContext>();

  const eventSpaces = [
    {
      name: "The Aegean Room",
      capacity: "20–40",
      description: "An intimate sanctuary featuring Calacatta marble, ambient lighting, and floor-to-ceiling windows overlooking the city. Perfect for celebrations and refined gatherings.",
    },
    {
      name: "The Athenian Hall",
      capacity: "60–100",
      description: "Our grand dining hall with soaring ceilings, custom chandeliers, and a dedicated bar. An unforgettable setting for weddings and corporate affairs.",
    },
    {
      name: "Chef's Table",
      capacity: "8–12",
      description: "An exclusive experience within our kitchen, where you witness culinary artistry firsthand while enjoying a personalized tasting menu.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[85vh]">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1751891076198-f1162574c39c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcml2YXRlJTIwZGluaW5nJTIwZXZlbnQlMjBlbGVnYW50fGVufDF8fHx8MTc2OTU1OTI2NXww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Private Dining Event"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/50 to-background"></div>
        </div>
        
        <div className="relative h-full flex items-center justify-center text-center px-6">
          <div className="max-w-4xl">
            <div className="mb-8 h-px w-24 bg-primary mx-auto"></div>
            <h1 
              className="text-6xl md:text-7xl lg:text-8xl text-primary mb-8" 
              style={{ fontFamily: 'var(--font-serif)', fontWeight: 'var(--font-weight-light)' }}
            >
              Private Events
            </h1>
            <p className="text-2xl text-foreground/90 leading-relaxed font-light">
              Exceptional occasions deserve exceptional settings
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="max-w-4xl mx-auto px-6 lg:px-12 py-32">
        <div className="text-center">
          <p className="text-xl text-foreground/80 leading-loose font-light">
            Whether hosting an intimate celebration or a grand affair, Olympia offers 
            versatile event spaces and impeccable service to transform your vision into reality. 
            Our dedicated events team collaborates with you to curate every detail, from 
            personalized menus to refined ambiance.
          </p>
        </div>
      </section>

      {/* Event Spaces */}
      <section className="bg-card py-32 border-y border-primary/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-20">
            <div className="mb-8 h-px w-16 bg-primary/30 mx-auto"></div>
            <h2 
              className="text-5xl md:text-6xl text-primary" 
              style={{ fontFamily: 'var(--font-serif)', fontWeight: 'var(--font-weight-light)' }}
            >
              Our Spaces
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {eventSpaces.map((space, idx) => (
              <div key={idx}>
                <div className="mb-8 flex items-center justify-center w-20 h-20 mx-auto border border-primary/20">
                  <span className="text-4xl text-primary" style={{ fontFamily: 'var(--font-serif)', fontWeight: 'var(--font-weight-light)' }}>
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 
                  className="text-3xl text-primary mb-2 text-center" 
                  style={{ fontFamily: 'var(--font-serif)', fontWeight: 'var(--font-weight-light)' }}
                >
                  {space.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-6 text-center uppercase tracking-[0.2em]">
                  {space.capacity} Guests
                </p>
                <p className="text-foreground/70 leading-loose font-light text-center">
                  {space.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Details & Contact */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          <div>
            <div className="mb-8 h-px w-12 bg-primary/30"></div>
            <h2 
              className="text-5xl text-primary mb-12" 
              style={{ fontFamily: 'var(--font-serif)', fontWeight: 'var(--font-weight-light)' }}
            >
              What We Offer
            </h2>
            <div className="space-y-6">
              {[
                "Bespoke menus tailored to your preferences and dietary requirements",
                "Dedicated event coordinator from planning through execution",
                "Premium wine and cocktail selections curated by our sommelier",
                "State-of-the-art audio-visual capabilities",
                "Flexible arrangements to accommodate your vision",
                "Complimentary valet service for all guests",
              ].map((feature, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <div className="w-1 h-1 bg-primary mt-3 flex-shrink-0"></div>
                  <p className="text-foreground/70 leading-loose font-light">{feature}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-card p-12 border border-primary/10">
            <div className="mb-8 h-px w-12 bg-primary/30"></div>
            <h3 
              className="text-3xl text-primary mb-8" 
              style={{ fontFamily: 'var(--font-serif)', fontWeight: 'var(--font-weight-light)' }}
            >
              Plan Your Event
            </h3>
            <p className="text-foreground/70 mb-12 leading-loose font-light">
              Our events team is ready to bring your vision to life. Contact us to 
              discuss your occasion and receive a customized proposal.
            </p>
            
            <div className="space-y-8 mb-12">
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-2">Email</p>
                <p className="text-foreground font-light">events@olympiarestaurant.com</p>
              </div>
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-2">Phone</p>
                <p className="text-foreground font-light">(212) 555-0123 ext. 2</p>
              </div>
            </div>
            
            <a
              href="mailto:events@olympiarestaurant.com"
              className="block w-full px-8 py-4 text-center bg-primary text-primary-foreground text-xs tracking-[0.2em] uppercase hover:bg-primary/90 transition-all duration-300"
            >
              Contact Events Team
            </a>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="bg-card py-32 border-y border-primary/10">
        <div className="max-w-3xl mx-auto px-6 lg:px-12 text-center">
          <div className="mb-8 h-px w-16 bg-primary/30 mx-auto"></div>
          <blockquote 
            className="text-3xl text-foreground/90 mb-8 leading-relaxed" 
            style={{ fontFamily: 'var(--font-serif)', fontWeight: 'var(--font-weight-light)' }}
          >
            "Olympia transformed our wedding reception into an unforgettable evening. 
            Every detail exceeded our expectations."
          </blockquote>
          <cite className="text-sm text-muted-foreground tracking-wider uppercase not-italic">
            — Elena & Michael P.
          </cite>
        </div>
      </section>
    </div>
  );
}
