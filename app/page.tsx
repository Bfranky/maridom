'use client';

import { useState } from 'react';

import Navbar         from '@/components/Navbar';
import Hero           from '@/components/Hero';
import About          from '@/components/About';
import Services       from '@/components/Service';
import Gallery        from '@/components/Gallery';
import Testimonials   from '@/components/Testimonials';
import Contact        from '@/components/Contact';
import Footer         from '@/components/Footer';
import BookingModal   from '@/components/Bookingmodal';
import WhatsAppButton from '@/components/Whatsappbutton';

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <Navbar       onBook={() => setModalOpen(true)} />
      <Hero         onBook={() => setModalOpen(true)} />
      <About />
      <Services />
      <Gallery />
      <Testimonials />
      <Contact />
      <Footer />
      <WhatsAppButton />
      <BookingModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}