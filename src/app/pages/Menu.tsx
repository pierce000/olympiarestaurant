import { useOutletContext } from "react-router";

interface OutletContext {
  openReservation: () => void;
}

export function Menu() {
  const { openReservation } = useOutletContext<OutletContext>();

  const menuCategories = [
    {
      name: "Mezze & Beginnings",
      items: [
        { name: "Saganaki", description: "Pan-seared Kasseri cheese, lemon, wild oregano", price: "18" },
        { name: "Grilled Octopus", description: "Char-grilled tentacles, Santorini fava purée, capers, citrus", price: "26" },
        { name: "Spanakopita", description: "Wild spinach and feta in handmade phyllo, herb oil", price: "16" },
        { name: "Dolmades", description: "Hand-rolled grape leaves, aromatic rice, avgolomono", price: "15" },
        { name: "Mezze Selection", description: "Trio of house-made dips: tzatziki, melitzanosalata, taramosalata", price: "22" },
      ],
    },
    {
      name: "From the Garden",
      items: [
        { name: "Horiatiki", description: "Heirloom tomatoes, cucumber, Kalamata olives, barrel-aged feta", price: "18" },
        { name: "Dakos Salad", description: "Cretan barley rusk, vine-ripened tomatoes, mizithra, caper berries", price: "19" },
        { name: "Baby Gem Salad", description: "Fresh dill, spring onion, lemon vinaigrette", price: "15" },
      ],
    },
    {
      name: "Main Courses",
      items: [
        { name: "Lamb Kleftiko", description: "Slow-braised lamb shoulder, lemon potatoes, seasonal wild greens", price: "48" },
        { name: "Whole Lavraki", description: "Grilled Mediterranean sea bass, ladolemono, market vegetables", price: "52" },
        { name: "Heritage Moussaka", description: "Layered eggplant, spiced lamb ragù, béchamel, oregano", price: "36" },
        { name: "Paidakia", description: "Wood-grilled lamb chops, charred lemon, roasted vegetables", price: "46" },
        { name: "Kotopoulo Souvlaki", description: "Free-range chicken skewers, warm pita, tzatziki, tomato salad", price: "32" },
        { name: "Fasolada", description: "Traditional bean stew, winter vegetables, sourdough", price: "28" },
      ],
    },
    {
      name: "To Share",
      items: [
        { name: "Patates Lemonates", description: "Lemon-roasted fingerling potatoes", price: "12" },
        { name: "Gigantes Plaki", description: "Giant beans baked in tomato-herb sauce", price: "14" },
        { name: "Horta Vrasta", description: "Seasonal wild greens, extra virgin olive oil, sea salt", price: "13" },
        { name: "Grilled Asparagus", description: "First-pressed olive oil, lemon zest", price: "16" },
      ],
    },
    {
      name: "Sweet Finales",
      items: [
        { name: "Baklava", description: "Layers of phyllo, walnuts, wild thyme honey, crushed pistachios", price: "15" },
        { name: "Galaktoboureko", description: "Semolina custard in crisp phyllo, citrus blossom syrup", price: "14" },
        { name: "Kataifi", description: "Shredded phyllo, toasted almonds, rose water syrup", price: "15" },
        { name: "Greek Yogurt", description: "Thyme honey, seasonal fruit compote, crushed pistachios", price: "13" },
      ],
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-card py-32 border-b border-primary/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <div className="mb-8 h-px w-16 bg-primary/30 mx-auto"></div>
          <h1 
            className="text-6xl md:text-7xl lg:text-8xl text-primary mb-8" 
            style={{ fontFamily: 'var(--font-serif)', fontWeight: 'var(--font-weight-light)' }}
          >
            Our Menu
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-light leading-loose">
            A celebration of Greek culinary heritage, crafted with seasonal ingredients 
            and unwavering respect for tradition.
          </p>
        </div>
      </section>

      {/* Menu Categories */}
      <section className="max-w-4xl mx-auto px-6 lg:px-12 py-24">
        <div className="space-y-24">
          {menuCategories.map((category, idx) => (
            <div key={idx}>
              <div className="mb-12">
                <div className="mb-6 h-px w-12 bg-primary/30"></div>
                <h2 
                  className="text-4xl text-primary" 
                  style={{ fontFamily: 'var(--font-serif)', fontWeight: 'var(--font-weight-light)' }}
                >
                  {category.name}
                </h2>
              </div>
              
              <div className="space-y-10">
                {category.items.map((item, itemIdx) => (
                  <div key={itemIdx} className="grid grid-cols-12 gap-6 pb-10 border-b border-primary/5 last:border-0">
                    <div className="col-span-9">
                      <h3 className="text-xl mb-3 text-foreground" style={{ fontFamily: 'var(--font-serif)' }}>
                        {item.name}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed font-light">
                        {item.description}
                      </p>
                    </div>
                    <div className="col-span-3 text-right">
                      <span className="text-xl text-primary" style={{ fontFamily: 'var(--font-serif)' }}>
                        ${item.price}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Wine Note */}
      <section className="bg-card py-24 border-y border-primary/10">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <div className="mb-6 h-px w-16 bg-primary/30 mx-auto"></div>
          <h3 
            className="text-3xl text-primary mb-6" 
            style={{ fontFamily: 'var(--font-serif)', fontWeight: 'var(--font-weight-light)' }}
          >
            Wine Pairings
          </h3>
          <p className="text-muted-foreground leading-loose font-light max-w-2xl mx-auto">
            Our sommelier has assembled an exceptional collection of wines from Greece's 
            most celebrated regions and beyond. Each selection is chosen to elevate your 
            dining experience. Please inquire with your server for pairing recommendations.
          </p>
        </div>
      </section>

      {/* Call to Action */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-32 text-center">
        <div className="mb-8 h-px w-16 bg-primary/30 mx-auto"></div>
        <h2 
          className="text-5xl md:text-6xl text-primary mb-8" 
          style={{ fontFamily: 'var(--font-serif)', fontWeight: 'var(--font-weight-light)' }}
        >
          Reserve Your Experience
        </h2>
        <p className="text-foreground/70 mb-12 text-lg font-light max-w-2xl mx-auto leading-relaxed">
          Embark on a culinary journey through the flavors of the Mediterranean.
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
