import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";
import site from "@/content/siteConfig";

const Index = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness", "GeneralContractor"],
    name: site.businessName,
    description: site.seo.metaDescription,
    url: site.websiteUrl,
    telephone: site.phoneDisplay,
    areaServed: "Local homeowners",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: site.ratingValue,
      reviewCount: site.reviewCount,
    },
    hasMap: site.mapsUrl,
    sameAs: [site.mapsUrl],
  };

  useEffect(() => {
    document.title = site.seo.siteTitle;

    const setMeta = (name: string, content: string) => {
      const element = document.querySelector(`meta[name="${name}"]`);
      if (element) {
        element.setAttribute("content", content);
      }
    };

    setMeta("description", site.seo.metaDescription);
    setMeta("keywords", site.seo.keywords.join(", "));

    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogTitle) ogTitle.setAttribute("content", site.seo.siteTitle);
    if (ogDescription) ogDescription.setAttribute("content", site.seo.metaDescription);
  }, []);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main className="min-h-screen">
        <Navbar />
        <Hero />
        <About />
        <Services />
        <Process />
        <Gallery />
        <Reviews />
        <Footer />
        <ChatWidget />
      </main>
    </>
  );
};

export default Index;
