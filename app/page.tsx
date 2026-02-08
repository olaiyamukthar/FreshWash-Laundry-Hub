'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { CheckCircle2, Droplets, Truck, Zap, MapPin, Phone, Mail, Clock } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      {/* Header/Navigation */}
      <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
              <Droplets className="w-5 h-5 text-primary" />
            </div>
            <span className="text-xl font-bold text-primary">FreshWash</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-sm text-foreground hover:text-primary transition-colors">
              Services
            </a>
            <a href="#why-us" className="text-sm text-foreground hover:text-primary transition-colors">
              Why Us
            </a>
            <a href="#locations" className="text-sm text-foreground hover:text-primary transition-colors">
              Locations
            </a>
            <a href="#contact" className="text-sm text-foreground hover:text-primary transition-colors">
              Contact
            </a>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Button variant="outline" size="sm">
              Sign In
            </Button>
            <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Book Now
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-border p-4 space-y-4">
            <a href="#services" className="block text-sm text-foreground hover:text-primary">
              Services
            </a>
            <a href="#why-us" className="block text-sm text-foreground hover:text-primary">
              Why Us
            </a>
            <a href="#locations" className="block text-sm text-foreground hover:text-primary">
              Locations
            </a>
            <a href="#contact" className="block text-sm text-foreground hover:text-primary">
              Contact
            </a>
            <Button size="sm" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
              Book Now
            </Button>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary to-primary/90 text-white py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent rounded-full mix-blend-multiply filter blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Clean Clothes, <span className="text-accent">Fresh Start</span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
              Professional laundry and dry cleaning services you can trust. Fast, reliable, and affordable solutions for your entire family.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-accent hover:bg-yellow-400 text-primary font-semibold shadow-lg"
              >
                Order Now
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10 bg-transparent"
              >
                Learn More
              </Button>
            </div>
          </div>

          <div className="hidden md:block relative h-96">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-blue-400/20 rounded-2xl"></div>
            <div className="relative h-full flex items-center justify-center">
              <div className="w-64 h-64 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20 flex items-center justify-center">
                <Droplets className="w-32 h-32 text-accent opacity-50" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Our Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive laundry solutions tailored to your lifestyle and budget
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-4">
                  <Droplets className="w-6 h-6 text-accent" />
                </div>
                <CardTitle>Wash & Fold</CardTitle>
                <CardDescription>Professional laundry care</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-foreground mb-4">
                  We handle your everyday laundry with expert care. Standard service with quick turnaround times.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-accent" />
                    <span>Same-day service available</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-accent" />
                    <span>Gentle on fabrics</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-accent" />
                    <span>Eco-friendly detergents</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-accent" />
                </div>
                <CardTitle>Express Dry Clean</CardTitle>
                <CardDescription>Premium garment care</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-foreground mb-4">
                  Professional dry cleaning for your finest clothing and delicate fabrics with expert finishing.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-accent" />
                    <span>Stain removal specialists</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-accent" />
                    <span>Premium finishing</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-accent" />
                    <span>Delicate fabric experts</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-4">
                  <Truck className="w-6 h-6 text-accent" />
                </div>
                <CardTitle>Pickup & Delivery</CardTitle>
                <CardDescription>Convenient at your doorstep</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-foreground mb-4">
                  No time to visit? We pick up from your home or office and deliver your fresh laundry.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-accent" />
                    <span>Free pickup & delivery</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-accent" />
                    <span>Real-time tracking</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-accent" />
                    <span>Flexible scheduling</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="why-us" className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Why Choose FreshWash</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Trusted by thousands of satisfied customers in our community
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-primary mb-2">10+ Years Experience</h3>
                  <p className="text-foreground text-muted-foreground">
                    Serving our community with excellence and dedication since 2015
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-primary mb-2">Eco-Friendly Practices</h3>
                  <p className="text-foreground text-muted-foreground">
                    We use sustainable detergents and energy-efficient equipment to protect the environment
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-primary mb-2">Expert Staff</h3>
                  <p className="text-foreground text-muted-foreground">
                    Trained professionals who treat your clothes with the care they deserve
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-primary mb-2">Affordable Pricing</h3>
                  <p className="text-foreground text-muted-foreground">
                    Competitive rates with no hidden fees. Great value for quality service
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg border border-border">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-accent mb-2">15k+</div>
                  <p className="text-foreground text-sm">Happy Customers</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-accent mb-2">98%</div>
                  <p className="text-foreground text-sm">Satisfaction Rate</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-accent mb-2">4.8★</div>
                  <p className="text-foreground text-sm">Customer Rating</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-accent mb-2">24/7</div>
                  <p className="text-foreground text-sm">Support Available</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Locations Section */}
      <section id="locations" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Our Locations</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Find us near you across the city
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'FreshWash Laundry Hub',
                address: '34 Aina Street',
                city: 'Lagos state, Ikeja',
                hours: 'Mon-Sat: 7am-8pm, Sun: 9am-6pm',
                phone: '(234) 8026108055'
              },
              {
                name: 'FreshWash Laundry Hub',
                address: '34 Tanke Street',
                city: 'Kwara state, Ilorin',
                hours: 'Mon-Sat: 7am-9pm, Sun: 10am-6pm',
                phone: '(234) 8026108055'
              },
              {
                name: 'FreshWash Laundry Hub',
                address: '34 Owode Street',
                city: 'Kwara state, offa',
                hours: 'Mon-Fri: 6am-8pm, Sat-Sun: 8am-7pm',
                phone: '(234) 8026108055'
              }
            ].map((location, idx) => (
              <Card key={idx} className="border-border hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-accent" />
                    {location.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="font-medium text-foreground">{location.address}</p>
                    <p className="text-muted-foreground">{location.city}</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <Clock className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-foreground">{location.hours}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-5 h-5 text-accent" />
                    <p className="text-foreground font-medium">{location.phone}</p>
                  </div>
                  <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground mt-4">
                    Get Directions
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Get in Touch</h2>
          <p className="text-lg text-white/90 mb-8">
            Have questions? Contact us anytime. We're here to help!
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div>
              <div className="inline-flex items-center justify-center w-12 h-12 bg-accent rounded-lg text-primary mb-4">
                <Phone className="w-6 h-6" />
              </div>
              <h3 className="font-semibold mb-2">Phone</h3>
              <p className="text-white/80">(+234) 8026108055</p>
            </div>

            <div>
              <div className="inline-flex items-center justify-center w-12 h-12 bg-accent rounded-lg text-primary mb-4">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="font-semibold mb-2">Email</h3>
              <p className="text-white/80">hello@freshwash.com</p>
            </div>

            <div>
              <div className="inline-flex items-center justify-center w-12 h-12 bg-accent rounded-lg text-primary mb-4">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="font-semibold mb-2">Hours</h3>
              <p className="text-white/80">7am - 9pm Daily</p>
            </div>
          </div>

          <Button size="lg" className="bg-accent hover:bg-yellow-400 text-primary font-semibold shadow-lg">
            Schedule a Pickup
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary/95 text-white/80 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                  <Droplets className="w-5 h-5 text-primary" />
                </div>
                <span className="font-bold text-white">FreshWash</span>
              </div>
              <p className="text-sm text-white/60">Professional laundry services you can trust</p>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Services</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#services" className="hover:text-white transition-colors">Wash & Fold</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Dry Cleaning</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Pickup & Delivery</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#why-us" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#locations" className="hover:text-white transition-colors">Locations</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a href="#" className="hover:text-white transition-colors">Facebook</a>
                <a href="#" className="hover:text-white transition-colors">Instagram</a>
                <a href="#" className="hover:text-white transition-colors">Twitter</a>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 text-center text-sm text-white/60">
            <p>&copy; 2024 FreshWash. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
