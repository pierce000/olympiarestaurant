import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { useOutletContext } from "react-router";

interface OutletContext {
  openReservation: () => void;
}

export function LunchSpecials() {
  const { openReservation } = useOutletContext<OutletContext>();

  const lunchMenu = [
    {
      name: "Express Souvlaki",
      description: "Free-range chicken or heritage pork skewers, warm pita, house tzatziki, Greek salad, lemon potatoes",
      price: "22",
    },
    {
      name: "Heritage Moussaka",
      description: "Traditional layered eggplant and spiced lamb, béchamel crown, mixed greens",
      price: "24",
    },
    {
      name: "Grilled Salmon",
      description: "Mediterranean-spiced Atlantic salmon, horta vrasta, lemon vinaigrette",
      price: "26",
    },
    {
      name: "Vegetarian Plate",
      description: "Handmade spanakopita, gigantes plaki, horiatiki salad, house hummus, warm pita",
      price: "23",
    },
    {
      name: "Lamb Keftedes",
      description: "Traditional spiced meatballs, slow-cooked tomato sauce, orzo, cucumber yogurt",
      price: "25",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[75vh]">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1769481614068-47cfb4d1f125?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlayUyMGx1bmNoJTIwZGlzaCUyMHN1bmxpZ2h0fGVufDF8fHx8MTc2OTU1OTI2NXww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Greek Lunch"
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
              Lunch
            </h1>
            <p className="text-2xl text-foreground/90 leading-relaxed font-light">
              A midday escape to the Mediterranean
            </p>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="max-w-5xl mx-auto px-6 lg:px-12 py-24">
        <div className="text-center bg-card p-16 border border-primary/10">
          <div className="mb-6 h-px w-16 bg-primary/30 mx-auto"></div>
          <h2 
            className="text-3xl text-primary mb-6" 
            style={{ fontFamily: 'var(--font-serif)', fontWeight: 'var(--font-weight-light)' }}
          >
            Tuesday – Friday
          </h2>
          <p className="text-4xl mb-4 font-light tracking-wide">11:30 AM – 2:30 PM</p>
          <p className="text-muted-foreground font-light leading-loose max-w-2xl mx-auto">
            All lunch offerings include freshly baked bread and your choice of 
            Greek coffee or herbal tea from our curated selection
          </p>
        </div>
      </section>

      {/* Menu */}
      <section className="max-w-4xl mx-auto px-6 lg:px-12 py-24">
        <div className="space-y-12">
          {lunchMenu.map((item, idx) => (
            <div key={idx} className="pb-12 border-b border-primary/5 last:border-0">
              <div className="grid grid-cols-12 gap-6">
                <div className="col-span-9">
                  <h3 
                    className="text-3xl mb-4 text-primary" 
                    style={{ fontFamily: 'var(--font-serif)', fontWeight: 'var(--font-weight-light)' }}
                  >
                    {item.name}
                  </h3>
                  <p className="text-foreground/70 leading-loose font-light text-lg">
                    {item.description}
                  </p>
                </div>
                <div className="col-span-3 text-right">
                  <span className="text-3xl text-primary" style={{ fontFamily: 'var(--font-serif)', fontWeight: 'var(--font-weight-light)' }}>
                    ${item.price}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-card py-32 border-y border-primary/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {[
              {
                icon: (
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                title: "Refined Service",
                description: "Attentive yet unobtrusive, perfectly paced for your schedule"
              },
              {
                icon: (
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                ),
                title: "Exceptional Value",
                description: "The same commitment to quality at lunch-friendly pricing"
              },
              {
                icon: (
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                ),
                title: "Tranquil Atmosphere",
                description: "A peaceful respite from the city's rhythm"
              }
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="mb-8 text-primary inline-flex p-6 border border-primary/20">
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
        </div>
      </section>

      {/* Reservation CTA */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-32 text-center">
        <div className="mb-8 h-px w-16 bg-primary/30 mx-auto"></div>
        <h2 
          className="text-5xl md:text-6xl text-primary mb-8" 
          style={{ fontFamily: 'var(--font-serif)', fontWeight: 'var(--font-weight-light)' }}
        >
          Reserve Your Table
        </h2>
        <p className="text-foreground/70 mb-12 text-lg font-light max-w-2xl mx-auto leading-relaxed">
          While walk-ins are welcome, reservations ensure your preferred time and seating.
        </p>
        <button
          onClick={openReservation}
          className="px-14 py-5 bg-primary text-primary-foreground text-xs tracking-[0.2em] uppercase hover:bg-primary/90 transition-all duration-300"
        >
          Book Lunch
        </button>
      </section>
    </div>
  );
}
