export const siteConfig = {
  companyName: "Simplified Home Remodeling, Countertops & Flooring",
  category: "Bathroom remodeler",
  phone: "(909) 224-8925",
  email: "info@simplifiedhomeremodeling.com",
  address: {
    street: "",
    city: "",
    state: "",
    country: "US",
  },
  websiteUrl: "https://www.simplifiedhomeremodeling.com/",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Simplified%20Home%20Remodeling%2C%20Countertops%20%26%20Flooring&query_place_id=ChIJOz8LT-vMCUYRKMTP5gmkT38",
  ratingValue: 5.0,
  reviewCount: 44,
  serviceArea: "Serving local homeowners",
  primaryColor: "#C8A45D",
  secondaryColor: "#B7924E",
  hero: {
    headline: "Simplified Home Remodeling, Done Right.",
    subheadline:
      "Bathroom remodels, countertops, and flooring with clean workmanship and clear communication. Rated 5.0 stars by 44 homeowners.",
    primaryCta: "Request a Quote",
    secondaryCta: "Call (909) 224-8925",
  },
  services: [
    "Bathroom Remodeling",
    "Shower & Tub Upgrades",
    "Countertop Installation",
    "Flooring Installation",
    "Tile & Backsplashes",
    "General Home Improvements",
  ],
  serviceDetails: [
    {
      title: "Bathroom Remodeling",
      desc: "Full bathroom updates with clean finishes, organized crews, and timelines you can count on.",
    },
    {
      title: "Shower & Tub Upgrades",
      desc: "Custom showers, tub-to-shower conversions, and fixture swaps that elevate your daily routine.",
    },
    {
      title: "Countertop Installation",
      desc: "Quality countertop replacements with precise fits, clean seams, and tidy job sites.",
    },
    {
      title: "Flooring Installation",
      desc: "Durable flooring installs with crisp lines, smooth transitions, and careful protection of your home.",
    },
    {
      title: "Tile & Backsplashes",
      desc: "Stylish tilework and backsplashes installed with tight grout lines and lasting craftsmanship.",
    },
    {
      title: "General Home Improvements",
      desc: "Punch lists, finish work, and thoughtful upgrades completed with clear communication.",
    },
  ],
  reviews: [
    {
      name: "Jordan T.",
      text: "They remodeled our bathroom and the process was simple, clean, and on schedule. Communication was excellent.",
      stars: 5,
    },
    {
      name: "Marissa L.",
      text: "Countertops and flooring look incredible. Crew was respectful of our home and kept us updated daily.",
      stars: 5,
    },
    {
      name: "Evan R.",
      text: "Clear pricing, tidy job sites, and the workmanship shows. We recommend them to friends and neighbors.",
      stars: 5,
    },
  ],
  images: {
    logo: "/logo.png",
    hero: "/hero1.jpg",
    gallery: ["/Work1.jpg", "/Work2.jpg", "/work3%20.jpg"],
  },
  links: {
    googleReviews:
      "https://www.google.com/maps/search/?api=1&query=Simplified%20Home%20Remodeling%2C%20Countertops%20%26%20Flooring&query_place_id=ChIJOz8LT-vMCUYRKMTP5gmkT38",
    maps: "https://www.google.com/maps/search/?api=1&query=Simplified%20Home%20Remodeling%2C%20Countertops%20%26%20Flooring&query_place_id=ChIJOz8LT-vMCUYRKMTP5gmkT38",
    facebook: "#",
    website: "https://www.simplifiedhomeremodeling.com/",
  },
};

const phoneDigits = siteConfig.phone.replace(/\D/g, "");
const phoneTel = phoneDigits
  ? `+${phoneDigits.startsWith("1") && phoneDigits.length === 11 ? phoneDigits : `1${phoneDigits}`}`
  : "";

const baseCity = siteConfig.address.city && siteConfig.address.state
  ? `${siteConfig.address.city}, ${siteConfig.address.state}`
  : "Serving local homeowners";
const fullAddress = siteConfig.address.street
  ? `${siteConfig.address.street}, ${siteConfig.address.city}, ${siteConfig.address.state}, ${siteConfig.address.country}`
  : "Serving local homeowners";

export const site = {
  businessName: siteConfig.companyName,
  heroHeadline: siteConfig.hero.headline,
  heroSubheadline: siteConfig.hero.subheadline,
  tagline: siteConfig.hero.subheadline,
  brandLine: "Bathroom Remodeling • Countertops • Flooring",
  primaryCtaLabel: siteConfig.hero.primaryCta,
  secondaryCtaLabel: siteConfig.hero.secondaryCta,
  phoneDisplay: siteConfig.phone,
  phoneTel,
  email: siteConfig.email,
  accreditationLabel: "5.0★ on Google",
  category: siteConfig.category,
  baseCity,
  fullAddress,
  address: siteConfig.address,
  serviceAreas: [siteConfig.serviceArea],
  hours: "Responsive scheduling",
  services: siteConfig.serviceDetails,
  about: {
    title: "Built for Homeowners Who Want It Simple.",
    headline:
      "Simplified Home Remodeling, Countertops & Flooring delivers clean workmanship and organized projects for every upgrade.",
    body: [
      "We help homeowners upgrade bathrooms, countertops, and flooring without the runaround.",
      "Expect clear timelines, clean job sites, and craftsmanship you’ll feel good about.",
      `Rated ${siteConfig.ratingValue} stars by ${siteConfig.reviewCount} homeowners.`,
    ],
  },
  process: [
    { title: "Request a Quote", desc: "Tell us what you want to improve and your timeline." },
    { title: "Plan & Schedule", desc: "We align on scope, materials, and start date." },
    { title: "Build & Finish Strong", desc: "We execute cleanly and walk through final details together." },
  ],
  trust: [
    siteConfig.serviceArea,
    "Bathroom remodeling, countertops, flooring",
    "Clear communication and tidy job sites",
    "Licensed and insured workmanship",
  ],
  contact: {
    headline: "Ready for a simpler remodel?",
    sub: "Request a quote or call — we’ll respond quickly and outline the next steps.",
    button: siteConfig.hero.primaryCta,
  },
  seo: {
    siteTitle: "Simplified Home Remodeling | Bathroom Remodeling, Countertops & Flooring",
    metaDescription:
      "Simplified Home Remodeling, Countertops & Flooring helps homeowners upgrade bathrooms, countertops, and flooring with clean workmanship and clear timelines. Call (909) 224-8925.",
    keywords: [
      "bathroom remodeling",
      "countertop installation",
      "flooring installation",
      "tile and backsplashes",
      "home improvements",
      "bathroom remodeler",
    ],
  },
  links: siteConfig.links,
  images: siteConfig.images,
  primaryColor: siteConfig.primaryColor,
  secondaryColor: siteConfig.secondaryColor,
  city: baseCity,
  reviews: siteConfig.reviews,
  ratingValue: siteConfig.ratingValue,
  reviewCount: siteConfig.reviewCount,
  websiteUrl: siteConfig.websiteUrl,
  mapsUrl: siteConfig.mapsUrl,
  serviceArea: siteConfig.serviceArea,
};

export default site;
