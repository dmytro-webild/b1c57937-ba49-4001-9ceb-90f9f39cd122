"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwentyFive from '@/components/sections/feature/FeatureCardTwentyFive';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import { Building, Headphones, MapPin, Package, Star, Truck } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="compact"
        sizing="mediumLargeSizeLargeTitles"
        background="floatingGradient"
        cardStyle="gradient-mesh"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="glass"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Início",
          id: "hero",
        },
        {
          name: "Sobre",
          id: "about",
        },
        {
          name: "Serviços",
          id: "features",
        },
        {
          name: "Contato",
          id: "contact",
        },
      ]}
      brandName="Splicigo One"
      button={{
        text: "Solicitar Orçamento",
        href: "#contact",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitKpi
      background={{
        variant: "rotated-rays-static",
      }}
      title="Transporte rápido, seguro e sem enrolação em São Paulo."
      description="Soluções em transporte rodoviário com agilidade, compromisso e atendimento direto para sua empresa ou carga."
      kpis={[
        {
          value: "24h",
          label: "Operação",
        },
        {
          value: "100%",
          label: "Compromisso",
        },
        {
          value: "SP",
          label: "Atendimento",
        },
      ]}
      enableKpiAnimation={true}
      buttons={[
        {
          text: "Solicitar orçamento",
          href: "#contact",
        },
        {
          text: "Falar no WhatsApp",
          href: "https://wa.me/5511000000000",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/truck-speeding-through-urban-highway-supplychain-delivery_169016-71317.jpg?_wi=1"
      imageAlt="Transporte rodoviário em SP"
      mediaAnimation="blur-reveal"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/logistics-means-transport-together-with-technological-futuristic-holograms_23-2151662939.jpg",
          alt: "Logistics partner 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-woman-wearing-trucker-hat_23-2149432362.jpg",
          alt: "Logistics partner 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/containers-railways-shipment-concept_23-2148959704.jpg",
          alt: "Logistics partner 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/aerial-view-bridge-creek-powerlines-with-cars-road_181624-24539.jpg",
          alt: "Logistics partner 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/evening-view-prague_1398-2709.jpg",
          alt: "Logistics partner 5",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "Logística Inteligente",
        },
        {
          type: "text",
          text: "Entrega Prioritária",
        },
        {
          type: "text",
          text: "Rastreio em Tempo Real",
        },
        {
          type: "text",
          text: "Atendimento Dedicado",
        },
        {
          type: "text",
          text: "Segurança Máxima",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="Quem precisa entregar no prazo, chama quem resolve."
      description={[
        "Mais do que transportar cargas, nossa missão é garantir tranquilidade para nossos clientes. Trabalhamos com responsabilidade, comunicação clara e foco total em eficiência logística. Seu prazo é levado a sério aqui.",
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyFive
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        {
          title: "Transporte Rodoviário",
          description: "Soluções completas de transporte rodoviário para carga fechada ou fracionada em toda SP.",
          icon: Truck,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/shanghai-city-aerial-view-with-urban-architecture-river-day_649448-2462.jpg",
              imageAlt: "Rodoviário",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/view-city-buildings-near-sea-line-azure-sea-water-beach-modern-houses-hotels-by-sea-turkey_158595-6923.jpg",
              imageAlt: "Rodoviário",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/truck-speeding-through-urban-highway-supplychain-delivery_169016-71317.jpg?_wi=2",
          imageAlt: "professional freight truck highway",
        },
        {
          title: "Coletas e Entregas",
          description: "Serviço de coleta rápida com rastreio total e entrega garantida no destino final.",
          icon: Package,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/paper-delivery-man-wearing-mask_23-2148790079.jpg",
              imageAlt: "Coleta",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/business-people-walking-through-large-distribution-center-talking-about-increasing-production-organization_342744-1500.jpg",
              imageAlt: "Coleta",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/customer-care-webpage-interface-word_53876-134070.jpg",
          imageAlt: "professional freight truck highway",
        },
        {
          title: "Logística Empresarial",
          description: "Parceria estratégica para empresas que demandam agilidade na distribuição logística.",
          icon: Building,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/call-center-agent-talking-headset-mic-typing-keyboard_482257-125066.jpg",
              imageAlt: "Logística",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/truck-logistics-operation-dusk_23-2151468842.jpg?_wi=1",
              imageAlt: "Logística",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/asian-depot-worker-scanning-barcodes-packages-warehouse-reviewing-shipping-labels_482257-136342.jpg?_wi=1",
          imageAlt: "professional freight truck highway",
        },
      ]}
      title="Soluções em transporte para diferentes necessidades"
      description="Transportadora em São Paulo com foco em eficiência rodoviária, logística rápida, coletas empresariais e entregas sob demanda na Cidade Patriarca e região."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "5.0",
          title: "Avaliação Google",
          description: "Clientes satisfeitos",
          icon: Star,
        },
        {
          id: "m2",
          value: "24/7",
          title: "Suporte",
          description: "Atendimento direto",
          icon: Headphones,
        },
        {
          id: "m3",
          value: "SP",
          title: "Localização",
          description: "Cidade Patriarca",
          icon: MapPin,
        },
      ]}
      title="Enquanto muitos prometem, nós entregamos."
      description="Transporte não pode atrasar. Sua empresa também não."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Sarah Johnson",
          handle: "CEO",
          testimonial: "Empresa super rápida e atendimento nota 1.000.",
          imageSrc: "http://img.b2bpic.net/free-photo/truck-logistics-operation-dusk_23-2151468842.jpg?_wi=2",
        },
        {
          id: "2",
          name: "Michael Chen",
          handle: "CTO",
          testimonial: "Transporte impecável, nunca perdemos um prazo.",
          imageSrc: "http://img.b2bpic.net/free-photo/asian-depot-worker-scanning-barcodes-packages-warehouse-reviewing-shipping-labels_482257-136342.jpg?_wi=2",
        },
        {
          id: "3",
          name: "Emily Rodriguez",
          handle: "Marketing",
          testimonial: "Agilidade e comunicação excelente.",
          imageSrc: "http://img.b2bpic.net/free-photo/call-center-onboarding-specialist-training-intern-how-use-computer-software_482257-117866.jpg",
        },
        {
          id: "4",
          name: "David Kim",
          handle: "Product Manager",
          testimonial: "Muito profissionais, recomendo a todos.",
          imageSrc: "http://img.b2bpic.net/free-photo/truck-logistics-operation-dusk_23-2151468839.jpg",
        },
        {
          id: "5",
          name: "Julia Silva",
          handle: "Logística",
          testimonial: "Melhor empresa de transporte em SP.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-warehouse-worker-protective-uniform-checking-goods-distribution-market_342744-1527.jpg",
        },
      ]}
      title="Atendimento que gera confiança"
      description="Veja o que nossos clientes dizem sobre nossa agilidade em SP."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Qual a área de atendimento?",
          content: "Atendemos Cidade Patriarca e toda a região metropolitana de São Paulo.",
        },
        {
          id: "f2",
          title: "Funcionam 24h?",
          content: "Sim, nossa operação é ininterrupta para atender sua empresa.",
        },
        {
          id: "f3",
          title: "Como solicitar orçamento?",
          content: "Basta clicar em um dos botões do WhatsApp e nossa equipe responderá prontamente.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/portrait-young-delivery-woman-holding-cardboard-box-while-making-delivery-office-there-are-people-background_637285-2846.jpg"
      mediaAnimation="slide-up"
      title="Perguntas frequentes"
      description="Tire suas dúvidas sobre logística em São Paulo."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={true}
      background={{
        variant: "sparkles-gradient",
      }}
      text="Precisa de transporte com resposta rápida? Fale agora com nossa equipe e receba atendimento imediato para sua necessidade."
      buttons={[
        {
          text: "Solicitar orçamento no WhatsApp",
          href: "https://wa.me/5511000000000",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="Splicigo One"
      columns={[
        {
          title: "Serviços",
          items: [
            {
              label: "Transporte SP",
              href: "#",
            },
            {
              label: "Logística",
              href: "#",
            },
          ],
        },
        {
          title: "Empresa",
          items: [
            {
              label: "Sobre",
              href: "#about",
            },
            {
              label: "Contato",
              href: "#contact",
            },
          ],
        },
        {
          title: "Local",
          items: [
            {
              label: "Cidade Patriarca",
              href: "#",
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
