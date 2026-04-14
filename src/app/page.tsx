"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="mediumLarge"
        sizing="medium"
        background="aurora"
        cardStyle="soft-shadow"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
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
          name: "Menu",
          id: "products",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Brew Haven"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboard
      background={{
        variant: "radial-gradient",
      }}
      title="Artisanal Coffee, Roasted to Perfection."
      description="Experience the warmth of our small-batch beans, ethically sourced and roasted in-house to bring out the deepest, richest flavors in every cup."
      buttons={[
        {
          text: "Browse Menu",
          href: "#products",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/sackcloth-dried-raw-beans-placed-wooden-board_114579-88699.jpg"
      imageAlt="cozy coffee shop atmosphere warm lighting"
      mediaAnimation="blur-reveal"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/coffee-beans-hemp-sacks-white-wooden-table_1150-20856.jpg",
          alt: "Coffee beans in hemp sacks on a white wooden table.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/sack-with-coffee-beans_23-2148180169.jpg",
          alt: "Sack with coffee beans",
        },
        {
          src: "http://img.b2bpic.net/free-photo/coffee-beans-piece-burlap_114579-16903.jpg",
          alt: "Coffee beans on a piece of burlap.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/coffee-beans-out-rustic-pocket_114579-20018.jpg",
          alt: "Coffee beans out of a rustic pocket.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-barista-with-coffee-beans_23-2148865559.jpg",
          alt: "Close-up barista with coffee beans",
        },
      ]}
      avatarText="Join our community of coffee lovers."
      marqueeItems={[
        {
          type: "text",
          text: "Small Batch",
        },
        {
          type: "text",
          text: "Ethically Sourced",
        },
        {
          type: "text",
          text: "Roasted Daily",
        },
        {
          type: "text",
          text: "Community Focused",
        },
        {
          type: "text",
          text: "Artisanal Quality",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={true}
      title="Our Passion for Brewing"
      description={[
        "Founded in the heart of our community, Brew Haven exists to connect people over a shared love for exceptional coffee.",
        "We carefully select our beans from sustainable farms, roasting them daily to ensure the freshest experience for our neighbors and coffee enthusiasts alike.",
      ]}
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Signature Espresso",
          price: "$3.50",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-cup-coffee-hot-strong-drink-light-blue-surface-drink-coffee-cocoa-sleep-color-photo_140725-52734.jpg",
          rating: 5,
          brand: "Brew Haven",
        },
        {
          id: "p2",
          name: "Velvet Latte",
          price: "$4.50",
          imageSrc: "http://img.b2bpic.net/free-photo/layered-espresso-drink_23-2151961365.jpg",
          rating: 5,
          brand: "Brew Haven",
        },
        {
          id: "p3",
          name: "Cold Brew Reserve",
          price: "$5.00",
          imageSrc: "http://img.b2bpic.net/free-photo/aerial-view-person-making-drip-coffee_53876-20644.jpg",
          rating: 5,
          brand: "Brew Haven",
        },
        {
          id: "p4",
          name: "Golden Cappuccino",
          price: "$4.75",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-shot-cup-cappuccino-with-white-heart-pattern-wooden-table_181624-9618.jpg",
          rating: 5,
          brand: "Brew Haven",
        },
        {
          id: "p5",
          name: "Pour Over Special",
          price: "$5.50",
          imageSrc: "http://img.b2bpic.net/free-photo/hot-latte-coffee-cup_1203-7175.jpg",
          rating: 5,
          brand: "Brew Haven",
        },
        {
          id: "p6",
          name: "Iced Americano",
          price: "$4.00",
          imageSrc: "http://img.b2bpic.net/free-photo/pouring-coffee-glass_23-2148937323.jpg",
          rating: 5,
          brand: "Brew Haven",
        },
      ]}
      title="Our Signature Brews"
      description="Hand-crafted coffee beverages made with passion."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="split-description"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "Sarah Miller",
          handle: "@sarahcoffee",
          testimonial: "The best latte I've ever had in the neighborhood. Highly recommend!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-pretty-female-drinking-coffee_1153-5927.jpg",
        },
        {
          id: "t2",
          name: "James Chen",
          handle: "@jchem",
          testimonial: "Excellent service and consistently great coffee. My morning stop.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/man-sitting-working-laptop-cafe-terrace-daytime-looking-busy_176474-4887.jpg",
        },
        {
          id: "t3",
          name: "Emily Davis",
          handle: "@emmyd",
          testimonial: "Cozy vibe, perfect for working or just relaxing with a book.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/group-friends-looking-menu-together-restaurant_23-2150520063.jpg",
        },
        {
          id: "t4",
          name: "Marcus Wright",
          handle: "@mwcoffee",
          testimonial: "Great attention to detail in their roasting process. You can taste the quality.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-smiley-man-with-chain-necklace_23-2149409803.jpg",
        },
        {
          id: "t5",
          name: "Linda Zhang",
          handle: "@lzhang",
          testimonial: "Such a warm and inviting space. The staff is so friendly and knowledgeable.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-enjoying-coffee-cup_23-2148756305.jpg",
        },
      ]}
      showRating={true}
      title="Loved by Locals"
      description="Read what our community has to say about their coffee experience."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split-description"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Do you offer non-dairy milk alternatives?",
          content: "Yes! We offer oat, almond, and soy milk for all our coffee beverages.",
        },
        {
          id: "f2",
          title: "Can I purchase your beans to brew at home?",
          content: "Absolutely. We sell our freshly roasted, small-batch beans right at the counter.",
        },
        {
          id: "f3",
          title: "Do you have free Wi-Fi for customers?",
          content: "We do, perfect for those who want to get some work done while enjoying a brew.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/side-view-man-working-coffee-shop_23-2148366651.jpg"
      mediaAnimation="slide-up"
      title="Frequently Asked Questions"
      description="Common questions about our coffee, beans, and shop."
      faqsAnimation="blur-reveal"
      imageAlt="cozy coffee shop counter top"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={true}
      background={{
        variant: "gradient-bars",
      }}
      tag="Stay Updated"
      title="Join Our Coffee Newsletter"
      description="Get exclusive updates on new roasts, shop events, and special offers."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="Brew Haven"
      columns={[
        {
          title: "Visit",
          items: [
            {
              label: "123 Coffee Lane",
              href: "#",
            },
            {
              label: "City Center, State 12345",
              href: "#",
            },
          ],
        },
        {
          title: "Links",
          items: [
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Menu",
              href: "#products",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
