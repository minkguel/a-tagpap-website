import { useEffect } from "react";
import Layout from "@/components/layout/Layout";
import Hero from "@/components/home/Hero";
import Services from "@/components/home/Services";
import Stats from "@/components/home/Stats";
import Testimonials from "@/components/home/Testimonials";
import CTA from "@/components/home/CTA";

const Index = () => {
  useEffect(() => {
    // Track page view in Google Ads
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'page_view', {
        page_title: 'Forside',
        page_location: window.location.href,
        page_path: '/',
        send_to: 'AW-17926347656'
      });
    }
  }, []);

  return (
    <Layout>
      <Hero />
      <Services />
      <Stats />
      <Testimonials />
      <CTA />
    </Layout>
  );
};

export default Index;
