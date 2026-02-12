import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { useOutletContext } from "react-router";

interface OutletContext {
  openReservation: () => void;
}

export function Home() {
  const { openReservation } = useOutletContext<OutletContext>();

  return (
    <div className="min-h-screen">
      {/* Hero Section - Cinematic Full Height */}
      <section className="relative h-screen">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1768697358705-c1b60333da35?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZXN0YXVyYW50JTIwaW50ZXJpb3IlMjB3YXJtJTIwbGlnaHRpbmd8ZW58MXx8fHwxNzY5NTU5OTczfDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Olympia Restaurant Interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/30 to-background"></div>
        </div>
        
        <div className="relative h-full flex items-center justify-center text-center px-6">
          <div className="max-w-5xl">
            <div className="mb-8 h-px w-24 bg-primary mx-auto"></div>
            <h1 
              className="text-6xl md:text-8xl lg:text-9xl text-primary mb-10" 
              style={{ fontFamily: 'var(--font-serif)', fontWeight: 'var(--font-weight-light)', letterSpacing: '0.02em' }}
            >
              Olympia
            </h1>
            <p className="text-xl md:text-2xl lg:text-3xl text-foreground/90 mb-12 leading-relaxed font-light tracking-wide">
              Where Heritage Meets Artistry
            </p>
            <button
              onClick={openReservation}
              className="px-12 py-4 bg-primary text-primary-foreground text-xs tracking-[0.2em] uppercase hover:bg-primary/90 transition-all duration-300"
            >
              Reserve Your Table
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
          <span className="text-xs text-muted-foreground tracking-widest uppercase">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-primary/50 to-transparent"></div>
        </div>
      </section>

      {/* Editorial Story Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <div className="mb-6 h-px w-16 bg-primary/30"></div>
            <h2 
              className="text-5xl md:text-6xl lg:text-7xl text-primary mb-10 leading-[1.1]" 
              style={{ fontFamily: 'var(--font-serif)', fontWeight: 'var(--font-weight-light)' }}
            >
              A Culinary
              <br />
              Philosophy
            </h2>
          </div>
          
          <div className="lg:col-span-7 space-y-12">
            <div className="space-y-6 text-foreground/80 leading-loose text-lg font-light">
              <p>
                At Olympia, we believe that dining is more than sustenance—it is an experience 
                that engages all the senses, a moment suspended in time where tradition and innovation 
                dance in perfect harmony.
              </p>
              <p>
                Our chef honors the ancient recipes of the Aegean while embracing contemporary techniques, 
                creating dishes that tell stories of sun-drenched coastlines, ancient olive groves, 
                and the enduring spirit of Greek hospitality.
              </p>
              <p>
                Every ingredient is thoughtfully sourced, every plate meticulously composed. 
                We invite you to embark on a journey through the flavors that have defined 
                Mediterranean cuisine for millennia.
              </p>
            </div>

            {/* Quote */}
            <blockquote className="border-l-2 border-primary/30 pl-8 py-4">
              <p className="text-2xl text-foreground/90 mb-4 leading-relaxed font-light" style={{ fontFamily: 'var(--font-serif)' }}>
                "To cook is to reveal the soul of a culture."
              </p>
              <cite className="text-sm text-muted-foreground tracking-wider uppercase not-italic">
                — Chef Andreas Konstantinos
              </cite>
            </blockquote>
          </div>
        </div>
      </section>

      {/* Full-Width Image Divider */}
      <section className="relative h-[70vh] my-32">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1761095596709-b513fc23b3f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5lJTIwZGluaW5nJTIwcGxhdGVkJTIwZGlzaCUyMGFydGlzdGljfGVufDF8fHx8MTc2OTU1OTk3M3ww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Exquisite Plating"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-transparent to-background/20"></div>
        </div>
      </section>

      {/* The Experience - Grid Layout */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-32">
        <div className="text-center mb-20">
          <div className="mb-6 h-px w-16 bg-primary/30 mx-auto"></div>
          <h2 
            className="text-5xl md:text-6xl text-primary mb-6" 
            style={{ fontFamily: 'var(--font-serif)', fontWeight: 'var(--font-weight-light)' }}
          >
            The Olympia Experience
          </h2>
          <p className="text-muted-foreground text-lg font-light max-w-2xl mx-auto">
            Every detail is considered, every moment crafted to perfection
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-12">
          {[
            {
              icon: (
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              ),
              title: "Heritage Recipes",
              description: "Time-honored techniques passed through generations, prepared with reverence and precision."
            },
            {
              icon: (
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
                </svg>
              ),
              title: "Live Fire Cooking",
              description: "Our custom wood-fired hearth imparts unparalleled depth and character to every dish."
            },
            {
              icon: (
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              ),
              title: "Curated Wines",
              description: "An extensive collection from Greece's finest vineyards and beyond, each selection thoughtfully paired."
            },
          ].map((item, idx) => (
            <div key={idx} className="text-center group">
              <div className="mb-8 text-primary inline-flex p-6 border border-primary/20 group-hover:border-primary/40 transition-all duration-500">
                {item.icon}
              </div>
              <h3 className="text-2xl mb-4" style={{ fontFamily: 'var(--font-serif)' }}>
                {item.title}
              </h3>
              <p className="text-muted-foreground leading-loose font-light">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Chef's Image Section */}
      <section className="relative h-[80vh] my-32">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1737324086960-0c7395e357cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwY2hlZiUyMGNvb2tpbmclMjBmaXJlfGVufDF8fHx8MTc2OTU1OTk3M3ww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Chef at Work"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent"></div>
        </div>
        
        <div className="relative h-full flex items-end pb-16 px-6">
          <div className="max-w-7xl mx-auto w-full">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.2em] uppercase text-primary mb-4">
                Our Kitchen
              </p>
              <h3 className="text-4xl md:text-5xl text-foreground mb-6" style={{ fontFamily: 'var(--font-serif)', fontWeight: 'var(--font-weight-light)' }}>
                Passion transformed into poetry on every plate
              </h3>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-4xl mx-auto px-6 lg:px-12 py-32 text-center">
        <div className="mb-8 h-px w-24 bg-primary/30 mx-auto"></div>
        <h2 
          className="text-5xl md:text-6xl text-primary mb-8" 
          style={{ fontFamily: 'var(--font-serif)', fontWeight: 'var(--font-weight-light)' }}
        >
          Begin Your Journey
        </h2>
        <p className="text-xl text-foreground/80 mb-12 font-light leading-relaxed max-w-2xl mx-auto">
          Reserve your table and discover why Olympia has become a destination 
          for those who appreciate the finest in Mediterranean dining.
        </p>
        <button
          onClick={openReservation}
          className="px-14 py-5 bg-primary text-primary-foreground text-xs tracking-[0.2em] uppercase hover:bg-primary/90 transition-all duration-300"
        >
          Make a Reservation
        </button>
      </section>
    </div>
  );
}
