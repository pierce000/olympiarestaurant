import { Link, Outlet, useLocation } from "react-router";
import { useState } from "react";
import { ReservationModal } from "@/app/components/ReservationModal";

export function Root() {
  const location = useLocation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/menu", label: "Menu" },
    { path: "/private-events", label: "Private Events" },
    { path: "/lunch-specials", label: "Lunch Specials" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 bg-background/80 backdrop-blur-lg border-b border-primary/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-24">
            {/* Logo */}
            <Link to="/" className="text-3xl text-primary" style={{ fontFamily: 'var(--font-serif)', fontWeight: 'var(--font-weight-light)', letterSpacing: '0.05em' }}>
              Olympia
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-10">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-xs tracking-[0.2em] uppercase transition-all duration-300 ${
                    location.pathname === link.path
                      ? "text-primary"
                      : "text-foreground/60 hover:text-primary"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <button
                onClick={() => setIsModalOpen(true)}
                className="px-8 py-3 bg-primary text-primary-foreground text-xs tracking-[0.2em] uppercase hover:bg-primary/90 transition-all duration-300"
              >
                Reserve
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button className="md:hidden text-foreground">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-24">
        <Outlet context={{ openReservation: () => setIsModalOpen(true) }} />
      </main>

      {/* Footer */}
      <footer className="bg-card border-t border-primary/10 mt-40">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-16">
            <div>
              <h3 className="text-3xl text-primary mb-6" style={{ fontFamily: 'var(--font-serif)', fontWeight: 'var(--font-weight-light)' }}>
                Olympia
              </h3>
              <p className="text-muted-foreground text-sm leading-loose">
                A contemporary expression of timeless Greek tradition. 
                We invite you to experience the art of Mediterranean dining.
              </p>
            </div>
            
            <div>
              <h4 className="text-xs tracking-[0.2em] uppercase text-primary mb-6">Hours</h4>
              <div className="space-y-3 text-sm text-muted-foreground font-light">
                <p>Monday – Thursday: 5:00 PM – 10:00 PM</p>
                <p>Friday – Saturday: 5:00 PM – 11:00 PM</p>
                <p>Sunday: 4:00 PM – 9:00 PM</p>
                <p className="mt-6 pt-6 border-t border-primary/10">Lunch: Tuesday – Friday</p>
                <p>11:30 AM – 2:30 PM</p>
              </div>
            </div>
            
            <div>
              <h4 className="text-xs tracking-[0.2em] uppercase text-primary mb-6">Contact</h4>
              <div className="space-y-3 text-sm text-muted-foreground font-light">
                <p>123 Mediterranean Avenue</p>
                <p>New York, NY 10001</p>
                <p className="mt-6 pt-6 border-t border-primary/10">(212) 555-0123</p>
                <p>reservations@olympiarestaurant.com</p>
              </div>
            </div>
          </div>
          
          <div className="pt-12 border-t border-primary/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-muted-foreground tracking-wider">
              &copy; {new Date().getFullYear()} Olympia. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors tracking-wider">
                Instagram
              </a>
              <a href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors tracking-wider">
                Facebook
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Reservation Modal */}
      <ReservationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
