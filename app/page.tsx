'use client';

import React from "react"

import Navbar from '@/components/navbar';
import TourCard from '@/components/tour-card';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import {
  Anchor,
  MapPin,
  Phone,
  Mail,
  Users,
  Waves,
  Award,
  Star,
} from 'lucide-react';
import { useState } from 'react';

const tours = [
  {
    id: 1,
    title: 'CT 1: Western Vung Tau Scenery',
    duration: '50-60 minutes',
    price: 270000,
    originalPrice: 300000,
    departureDate: 'April 1, 2024',
    highlights: [
      'Explore oil and gas sites',
      'Visit Long Son floating villages',
      'Song Dinh Bay exploration',
    ],
  },
  {
    id: 2,
    title: 'CT 2: Western Vung Tau - Be Village',
    duration: 'Full day experience',
    price: 320000,
    originalPrice: 400000,
    departureDate: 'April 11, 2024',
    highlights: [
      'Floating aquaculture village visit',
      'Lunch at floating village restaurant',
      'Swimming and kayaking included',
    ],
  },
  {
    id: 3,
    title: 'Seaport & Commercial Complex Tour',
    duration: '50-60 minutes',
    price: 380000,
    originalPrice: 450000,
    departureDate: 'April 25, 2024',
    highlights: [
      'Speedboat tour to Go Gang Bridge',
      'See military base with modern ships',
      'Floating river villages visit',
    ],
  },
  {
    id: 4,
    title: 'Go Gang Island Adventure',
    duration: 'Full day',
    price: 350000,
    originalPrice: 420000,
    departureDate: 'May 7, 2024',
    highlights: [
      'Pristine island beach fun',
      'Fresh seafood experience',
      'Free kayaking and water bikes',
    ],
  },
  {
    id: 5,
    title: 'Recreational Fishing Yacht Tour',
    duration: '3 hours',
    price: 4500000,
    originalPrice: 5000000,
    departureDate: 'July 9, 2024',
    highlights: [
      'Professional fishing guidance',
      'Canoe ride included',
      'Lunch on Phu Quoc Island',
    ],
  },
  {
    id: 6,
    title: 'Long Son Floating Village',
    duration: 'Full day',
    price: 500000,
    originalPrice: 560000,
    departureDate: 'July 9, 2024',
    highlights: [
      'Speedboat river tour',
      'Aquaculture village exploration',
      'Cha Va Bridge - longest in SE Asia',
    ],
  },
];

const testimonials = [
  {
    name: 'Nguyen Thu Trang',
    location: 'HCM',
    text: 'MARINATRAVEL\'s trip to Phu Quoc Island brought us many beautiful moments and exciting experiences.',
  },
  {
    name: 'Dang Thi Le Hang',
    location: 'Da Nang',
    text: 'Even if I return when I\'m older, Moc Chau will still be as vibrant and youthful as the first day I saw it on my trip with MARINATRAVEL.',
  },
];

const destinations = [
  { 
    name: 'Go Gang Island', 
    description: 'Pristine island with pristine beaches',
    image: '/images/image.png',
  },
  { 
    name: 'Pearl Island', 
    description: 'Exotic marine life and water activities',
    image: '/images/image.png',
  },
  { 
    name: 'Long Son Floating Village', 
    description: 'Authentic fishing village experience',
    image: '/images/image.png',
  },
  { 
    name: 'The Oil Capital', 
    description: 'Industrial tour with naval vessels',
    image: '/images/image.png',
  },
];

export default function Home() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setFormData({ firstName: '', lastName: '', email: '', phone: '', message: '' });
    alert('Thank you for your inquiry! We will contact you shortly.');
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-[600px] flex items-center justify-center overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage: 'url(/images/image.png)',
          backgroundAttachment: 'fixed',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/80 to-accent/80"></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-40 h-40 rounded-full border-2 border-primary-foreground/30" />
          <div className="absolute bottom-20 left-20 w-60 h-60 rounded-full border-2 border-primary-foreground/20" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
            Discover Paradise in Vung Tau
          </h1>
          <p className="text-lg sm:text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Experience unforgettable sea tours, island adventures, and authentic
            coastal experiences with Marina Travel
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#tours"
              className="bg-accent text-primary font-bold py-3 px-8 rounded-lg hover:bg-accent/90 transition-colors inline-block"
            >
              Explore Tours
            </a>
            <a
              href="#contact"
              className="bg-primary-foreground text-primary font-bold py-3 px-8 rounded-lg hover:bg-primary-foreground/90 transition-colors inline-block"
            >
              Get Consultation
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 sm:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              About Marina Travel
            </h2>
            <p className="text-lg text-muted-foreground">
              Your trusted partner for authentic Vung Tau experiences
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="p-8 text-center hover:shadow-lg transition-shadow">
              <Anchor className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-2">
                Professional Tours
              </h3>
              <p className="text-muted-foreground">
                Expert-guided tours with experienced captains and modern boats
              </p>
            </Card>

            <Card className="p-8 text-center hover:shadow-lg transition-shadow">
              <Award className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-2">
                Safety First
              </h3>
              <p className="text-muted-foreground">
                All tours equipped with safety gear and professional crew
              </p>
            </Card>

            <Card className="p-8 text-center hover:shadow-lg transition-shadow">
              <Waves className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-2">
                Authentic Experience
              </h3>
              <p className="text-muted-foreground">
                Genuine local experiences and cultural immersion
              </p>
            </Card>
          </div>

          <div className="bg-secondary p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-primary mb-4">Why Choose Us?</h3>
            <ul className="grid sm:grid-cols-2 gap-4 text-foreground">
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>Competitive pricing with special discounts</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>Flexible departure times</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>Professional and experienced guides</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>Small group and private boat options</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>Free activities: kayaking, fishing, swimming</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>Delicious local cuisine experiences</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 sm:py-24 bg-muted/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Our Services
            </h2>
            <p className="text-lg text-muted-foreground">
              Variety of experiences to suit all travelers
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold text-primary mb-3">
                Island & Beach Tours
              </h3>
              <p className="text-muted-foreground mb-4">
                Explore pristine beaches, swim, kayak, and enjoy water sports at
                scenic islands
              </p>
              <ul className="space-y-2 text-sm text-foreground">
                <li>• Go Gang Island tours</li>
                <li>• Pearl Island exploration</li>
                <li>• Beach relaxation packages</li>
              </ul>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold text-primary mb-3">
                Experience Tours
              </h3>
              <p className="text-muted-foreground mb-4">
                Immerse yourself in local culture and authentic lifestyle
              </p>
              <ul className="space-y-2 text-sm text-foreground">
                <li>• Floating village visits</li>
                <li>• Fishing village tours</li>
                <li>• Local cuisine experiences</li>
              </ul>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold text-primary mb-3">
                Adventure Activities
              </h3>
              <p className="text-muted-foreground mb-4">
                Thrilling water sports and recreational activities
              </p>
              <ul className="space-y-2 text-sm text-foreground">
                <li>• Recreational fishing</li>
                <li>• Kayaking expeditions</li>
                <li>• Speedboat tours</li>
              </ul>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold text-primary mb-3">
                Group & Private Tours
              </h3>
              <p className="text-muted-foreground mb-4">
                Customized tours for families, groups, and private events
              </p>
              <ul className="space-y-2 text-sm text-foreground">
                <li>• Flexible scheduling</li>
                <li>• Private boat charters</li>
                <li>• Customized itineraries</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Tours Section */}
      <section id="tours" className="py-16 sm:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Featured Tours
            </h2>
            <p className="text-lg text-muted-foreground">
              Check out our most popular tour packages
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tours.map((tour) => (
              <TourCard key={tour.id} {...tour} />
            ))}
          </div>

          <div className="mt-12 bg-primary text-primary-foreground p-8 rounded-lg text-center">
            <h3 className="text-2xl font-bold mb-2">Special Offers</h3>
            <p className="mb-4">
              All prices exclude 8% VAT. Please notify 30 minutes before
              departure. 50% deposit required for private boat bookings.
            </p>
            <p className="text-sm opacity-90">
              Child Policy: Over 1.5m full price, 1-1.5m half price, under 1m
              free
            </p>
          </div>
        </div>
      </section>

      {/* Destinations Section */}
      <section className="py-16 sm:py-24 bg-muted/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Destinations
            </h2>
            <p className="text-lg text-muted-foreground">
              Explore these amazing coastal destinations
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {destinations.map((dest, idx) => (
              <Card
                key={idx}
                className="overflow-hidden hover:shadow-lg transition-shadow"
              >
                {dest.image && (
                  <div className="w-full h-48 overflow-hidden bg-gray-200">
                    <img 
                      src={dest.image || "/placeholder.svg"} 
                      alt={dest.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="p-8 flex items-start gap-4">
                  <MapPin className="w-10 h-10 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      {dest.name}
                    </h3>
                    <p className="text-muted-foreground">{dest.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              What Our Customers Say
            </h2>
            <p className="text-lg text-muted-foreground">
              Real experiences from satisfied travelers
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, idx) => (
              <Card key={idx} className="p-8 bg-secondary border-0">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className="fill-primary text-primary"
                    />
                  ))}
                </div>
                <p className="text-foreground mb-4 italic">
                  {`"${testimonial.text}"`}
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-foreground">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.location}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 sm:py-24 bg-muted/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Get In Touch
            </h2>
            <p className="text-lg text-muted-foreground">
              Have questions? We&apos;d love to hear from you
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {/* Contact Info */}
            <div className="space-y-6">
              <Card className="p-6">
                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-foreground">Phone</p>
                    <a
                      href="tel:0933368485"
                      className="text-primary hover:underline"
                    >
                      0933.368.485
                    </a>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-start gap-4">
                  <Mail className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-foreground">Email</p>
                    <a
                      href="mailto:sales@marinatravel.com.vn"
                      className="text-primary hover:underline break-all"
                    >
                      sales@marinatravel.com.vn
                    </a>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-foreground">Address</p>
                    <p className="text-muted-foreground text-sm">
                      115B Tran Phu Street, Ward 5, Vung Tau City
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-primary text-primary-foreground">
                <div className="flex items-start gap-4">
                  <Users className="w-6 h-6 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold">Manager</p>
                    <p className="text-sm">Vo Xuan Linh</p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="p-8">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-foreground">
                        First Name
                      </label>
                      <Input
                        type="text"
                        placeholder="John"
                        value={formData.firstName}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            firstName: e.target.value,
                          })
                        }
                        required
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground">
                        Last Name
                      </label>
                      <Input
                        type="text"
                        placeholder="Doe"
                        value={formData.lastName}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            lastName: e.target.value,
                          })
                        }
                        required
                        className="mt-1"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-foreground">
                        Email
                      </label>
                      <Input
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        required
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground">
                        Phone
                      </label>
                      <Input
                        type="tel"
                        placeholder="0933.123.456"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="mt-1"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-foreground">
                      Message
                    </label>
                    <Textarea
                      placeholder="Tell us about your interests or ask a question..."
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      required
                      className="mt-1 resize-none"
                      rows={4}
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-2"
                  >
                    Send Inquiry
                  </Button>
                </form>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <img 
                src="https://marinatravel.com.vn/wp-content/uploads/2024/04/logo1.png" 
                alt="Marina Travel Logo" 
                className="h-16 w-auto mb-4"
              />
              <p className="text-sm opacity-80">
                Your trusted partner for unforgettable Vung Tau experiences
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#home" className="hover:text-accent transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#tours" className="hover:text-accent transition-colors">
                    Tours
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-accent transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact Info</h4>
              <ul className="space-y-2 text-sm">
                <li>Phone: 0933.368.485</li>
                <li>Email: sales@marinatravel.com.vn</li>
                <li>Vung Tau City, Vietnam</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Hours</h4>
              <ul className="space-y-2 text-sm">
                <li>Mon - Fri: 7:00 AM - 6:00 PM</li>
                <li>Sat - Sun: 6:00 AM - 5:00 PM</li>
                <li>Departures before 4:30 PM</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm opacity-80">
            <p>
              &copy; 2024 Marina Travel Co., Ltd. All rights reserved.
            </p>
            <p className="mt-2">
              115B Tran Phu Street, Ward 5, Vung Tau City
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
