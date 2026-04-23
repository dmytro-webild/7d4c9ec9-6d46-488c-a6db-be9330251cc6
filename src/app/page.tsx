"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardNine from '@/components/sections/feature/FeatureCardNine';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroOverlayTestimonial from '@/components/sections/hero/HeroOverlayTestimonial';
import MediaAbout from '@/components/sections/about/MediaAbout';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import PricingCardNine from '@/components/sections/pricing/PricingCardNine';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="smallMedium"
        sizing="large"
        background="none"
        cardStyle="solid"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="layered"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "features",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Sagheer Barbers Shop"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlayTestimonial
      title="Trusted Local Barbers in Birmingham"
      description="Quality haircuts, fair prices, and friendly service. 20+ years of professional grooming expertise."
      testimonials={[
        {
          name: "Alex J.",
          handle: "@alex",
          testimonial: "Very professional and polite… A+ service every time.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/stylish-man-sitting-barbershop_1157-24961.jpg?_wi=1",
          imageAlt: "professional barber shop interior",
        },
        {
          name: "Mark D.",
          handle: "@mark",
          testimonial: "Always helpful and polite – been going for 20 years.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-barber-shop-concept_23-2148506366.jpg?_wi=1",
          imageAlt: "professional barber shop interior",
        },
        {
          name: "Sarah P.",
          handle: "@sarah",
          testimonial: "Great service and staff, always the best cut in Birmingham.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-vector/hand-drawn-kids-hairdressing-logos_23-2147541577.jpg?_wi=1",
          imageAlt: "professional barber shop interior",
        },
        {
          name: "James B.",
          handle: "@james",
          testimonial: "Consistent, clean, and always on schedule.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-vector/barber-hand-drawn-icons-set-infographics-mobile-uxui-kit-print-design-include-barber-face-mirror-barber-beauty-chair-haircut-barber-icon-set-vector_1057-11433.jpg?_wi=1",
          imageAlt: "professional barber shop interior",
        },
        {
          name: "Liam T.",
          handle: "@liam",
          testimonial: "The best fade in Birmingham, no question.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/professional-bearded-barber-man-apron-holding-hair-cutting-machine-making-stop-sign-with-open-hand-with-serious-face-standing-purple-wall_141793-48454.jpg?_wi=1",
          imageAlt: "professional barber shop interior",
        },
      ]}
      buttons={[
        {
          text: "Call Now",
          href: "tel:07960129370",
        },
        {
          text: "Book Appointment",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/stylish-man-sitting-barbershop_1157-24961.jpg?_wi=2"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/coffee-break_1098-14791.jpg",
          alt: "Customer 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/excited-joyful-beautiful-woman-gesturing-with-hand_74855-2753.jpg",
          alt: "Customer 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/people-technology-leisure-concept_273609-6599.jpg",
          alt: "Customer 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-smiling-girl-shows-okay-ok-signs-look-satisfied-recommend-good-company-perfect-quality-praise-good-job-well-done-standing-pleased-against-white-background_176420-54380.jpg",
          alt: "Customer 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/old-man-smiling_1149-1117.jpg",
          alt: "Customer 5",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={true}
      title="20 Years of Tradition"
      description="Located in the heart of Birmingham, we provide reliable, expert grooming services. Our barbers combine tradition with modern techniques to ensure you look your best every time."
      imageSrc="http://img.b2bpic.net/free-photo/front-view-barber-shop-concept_23-2148506366.jpg?_wi=2"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardNine
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Precision Haircuts",
          description: "Classic and modern styles for all hair types.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-vector/hand-drawn-kids-hairdressing-logos_23-2147541577.jpg?_wi=2",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/top-view-male-self-care-setting-still-life_23-2150326541.jpg",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/stylish-man-sitting-barbershop_1157-24961.jpg?_wi=3",
          imageAlt: "haircutting icon outline",
        },
        {
          title: "Beard Trimming",
          description: "Expert shaping and grooming for a perfect beard.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-vector/barber-hand-drawn-icons-set-infographics-mobile-uxui-kit-print-design-include-barber-face-mirror-barber-beauty-chair-haircut-barber-icon-set-vector_1057-11433.jpg?_wi=2",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/man-cutting-his-beard-close-up_23-2148696629.jpg",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-barber-shop-concept_23-2148506366.jpg?_wi=3",
          imageAlt: "haircutting icon outline",
        },
        {
          title: "Kids Cuts",
          description: "Patient and friendly service for our younger clients.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/professional-bearded-barber-man-apron-holding-hair-cutting-machine-making-stop-sign-with-open-hand-with-serious-face-standing-purple-wall_141793-48454.jpg?_wi=2",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/non-binary-children-playing-beauty-salon-game_23-2148779577.jpg",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/child-getting-their-hair-washed-salon_23-2150462452.jpg?_wi=1",
          imageAlt: "haircutting icon outline",
        },
      ]}
      showStepNumbers={false}
      title="Our Services"
      description="Professional grooming and hair styling for the whole family."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardNine
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      plans={[
        {
          id: "p1",
          title: "Adult Haircut",
          price: "£15",
          period: "session",
          features: [
            "Precision cut",
            "Style & Finish",
          ],
          button: {
            text: "Book Now",
            href: "#contact",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-details-hairdresser-salon_23-2149205855.jpg",
          imageAlt: "Close up details of hairdresser salon",
        },
        {
          id: "p2",
          title: "Beard Trim",
          price: "£8",
          period: "session",
          features: [
            "Trimming",
            "Edging",
          ],
          button: {
            text: "Book Now",
            href: "#contact",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/stylish-man-sitting-barbershop_1157-24961.jpg?_wi=4",
          imageAlt: "Close up details of hairdresser salon",
        },
        {
          id: "p3",
          title: "Kids Cut",
          price: "£10",
          period: "session",
          features: [
            "Gentle approach",
            "Fast service",
          ],
          button: {
            text: "Book Now",
            href: "#contact",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-barber-shop-concept_23-2148506366.jpg?_wi=4",
          imageAlt: "Close up details of hairdresser salon",
        },
      ]}
      title="Fair Pricing"
      description="Transparent pricing for all grooming services."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFifteen
      useInvertedBackground={false}
      testimonial="Been a customer for years. The attention to detail and friendly atmosphere makes it the best spot in Birmingham. Highly recommend!"
      rating={5}
      author="David L."
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/beautiful-young-female-with-hair-bun-having-joyful-look-smiling-cheerfully-happy-with-some-positive-news_273609-9042.jpg",
          alt: "Client 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/handsome-stylish-old-hipster-man-senior-with-white-beard-tattoos-looking-aside-advertisement-with-pleased-face-smiling-happy-reading-promotional-text-standing-studio-background_176420-53164.jpg",
          alt: "Client 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/adult-barber-uniform-laughing-hair-salon_23-2148181964.jpg",
          alt: "Client 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-shopaholic-woman_1098-2415.jpg",
          alt: "Client 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/latino-hair-salon-owner-preparing-clients_23-2150286016.jpg",
          alt: "Client 5",
        },
      ]}
      ratingAnimation="blur-reveal"
      avatarsAnimation="blur-reveal"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "f1",
          title: "Do you accept walk-ins?",
          content: "Yes, we always welcome walk-ins! Booking an appointment is recommended to ensure your preferred time.",
        },
        {
          id: "f2",
          title: "Where are you located?",
          content: "We are located at 209 Bordesley Green E, Birmingham, B9 5SP.",
        },
        {
          id: "f3",
          title: "How long have you been in business?",
          content: "We have been proudly serving the Birmingham community for over 20 years.",
        },
      ]}
      mediaAnimation="slide-up"
      title="Frequently Asked Questions"
      description="Got questions about our services or shop location?"
      faqsAnimation="slide-up"
      imageSrc="http://img.b2bpic.net/free-photo/child-getting-their-hair-washed-salon_23-2150462452.jpg?_wi=2"
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "20+",
          title: "Years Experience",
          description: "Long-term grooming excellence.",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-view-various-barber-tools-row_23-2147839820.jpg",
        },
        {
          id: "m2",
          value: "60+",
          title: "Google Reviews",
          description: "High community ratings.",
          imageSrc: "http://img.b2bpic.net/free-photo/man-bathrobe-holding-razor_23-2148389916.jpg",
        },
        {
          id: "m3",
          value: "4.2★",
          title: "Rating",
          description: "Consistently praised service.",
          imageSrc: "http://img.b2bpic.net/free-photo/mom-helping-her-child-styling-afro-hair_23-2149625712.jpg",
        },
      ]}
      title="Why Choose Sagheer Barbers"
      description="Consistent quality and trust built over two decades."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={true}
      background={{
        variant: "gradient-bars",
      }}
      text="Visit us at 209 Bordesley Green E or call us to book your spot today. Walk-ins are always welcome."
      buttons={[
        {
          text: "Call 07960 129370",
          href: "tel:07960129370",
        },
        {
          text: "Book Now",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="Sagheer Barbers Shop"
      columns={[
        {
          title: "Quick Links",
          items: [
            {
              label: "Home",
              href: "#hero",
            },
            {
              label: "Services",
              href: "#features",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          title: "Socials",
          items: [
            {
              label: "Instagram",
              href: "https://www.instagram.com/sagheerbarber/",
            },
          ],
        },
      ]}
      copyrightText="© 2025 Sagheer Barbers Shop. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
