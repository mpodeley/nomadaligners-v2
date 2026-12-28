const site = require("./site.json");
const services = require("./services.json");

const serviceItems = services.groups.flatMap((g) => g.items);

const makesOffer = serviceItems.map((s) => ({
  "@type": "Offer",
  itemOffered: {
    "@type": "MedicalProcedure",
    name: s.title,
    description: s.description,
    procedureType: "https://schema.org/TherapeuticProcedure",
  },
}));

// No aggregateRating/review here on purpose: Google does not show stars for a
// business reviewing itself on its own site, and reviews must stay on Google.
module.exports = {
  dentist: {
    "@context": "https://schema.org",
    "@id": site.baseUrl + "#dentist",
    "@type": ["Dentist", "MedicalBusiness"],
    name: site.name,
    alternateName: "Estética Dental y Ortodoncia",
    description: `Ortodoncia invisible, implantes y estética dental en Palermo Chico. Invisalign certified provider. Dirigido por la Dra. Daniela Tkach, con ${site.yearsExperience} años de experiencia clínica.`,
    url: site.baseUrl,
    telephone: site.phone,
    image: [site.baseUrl + site.ogImage],
    medicalSpecialty: ["Orthodontic", "CosmeticDentistry", "Prosthodontic"],
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      addressCountry: site.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.latitude,
      longitude: site.geo.longitude,
    },
    areaServed: [
      { "@type": "City", name: "Buenos Aires" },
      { "@type": "AdministrativeArea", name: "CABA" },
      { "@type": "AdministrativeArea", name: "Zona Norte (Gran Buenos Aires)" },
      { "@type": "City", name: "San Isidro" },
      { "@type": "City", name: "Vicente López" },
      { "@type": "City", name: "Tigre" },
    ],
    hasMap: site.googleMapsShareUrl,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      name: "WhatsApp",
      telephone: site.phone,
      url: `https://wa.me/${site.whatsappNumber}`,
      availableLanguage: ["es", "en"],
    },
    sameAs: [
      ...site.instagram.map((i) => i.url),
      site.googleMapsShareUrl,
      site.docturnoUrl,
      site.smileViewUrl,
    ],
    makesOffer: makesOffer,
  },

  person: {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.doctorName,
    jobTitle: site.doctorJobTitle,
    worksFor: { "@type": "Dentist", name: site.name, url: site.baseUrl },
    image: site.baseUrl + "/img/dani_tkach.jpg",
    knowsAbout: ["Invisalign", "Ortodoncia invisible", "Alineadores transparentes", "Implantes dentales", "Carillas dentales", "Coronas dentales"],
  },
};
