import { useEffect } from "react";

export function SEOHead() {
  useEffect(() => {
    // Title
    if (document.title !== "OKSitiweb | Web Agency Rivoli Torino | Siti Web, E-Commerce & Intelligenza Artificiale") {
      document.title = "OKSitiweb | Web Agency Rivoli Torino | Siti Web, E-Commerce & Intelligenza Artificiale";
    }

    const setMeta = (name: string, content: string, isProperty = false) => {
      const attr = isProperty ? "property" : "name";
      let el = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      if (el.content !== content) el.content = content;
    };

    // Primary Meta Tags
    setMeta("description", "OKSitiweb è la web agency a Rivoli (Torino) specializzata in creazione siti web, e-commerce, app mobile e servizi di intelligenza artificiale. Operiamo in tutto il Piemonte, Italia e nel mondo. Preventivo gratuito!");
    setMeta("keywords", "web agency rivoli, web agency torino, siti web torino, e-commerce torino, app mobile torino, intelligenza artificiale web, SEO torino, web design piemonte, creazione siti web rivoli, sviluppo web torino, chatbot AI torino, siti web AI, web agency italia, web design rivoli, sviluppo app torino");
    setMeta("author", "OKSitiweb");
    setMeta("robots", "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1");

    // Open Graph / Facebook
    setMeta("og:type", "website", true);
    setMeta("og:title", "OKSitiweb | Web Agency Rivoli Torino | Siti Web & AI", true);
    setMeta("og:description", "Creazione siti web, e-commerce, app mobile e servizi AI a Rivoli e Torino. Operiamo in tutto il Piemonte, Italia e nel mondo. Preventivo gratuito!", true);
    setMeta("og:url", "https://www.oksitiweb.it", true);
    setMeta("og:site_name", "OKSitiweb", true);
    setMeta("og:locale", "it_IT", true);

    // Twitter
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", "OKSitiweb | Web Agency Rivoli Torino");
    setMeta("twitter:description", "Siti web, e-commerce, app e AI a Rivoli e Torino. Operiamo in tutta Italia e nel mondo.");

    // Geo Tags
    setMeta("geo.region", "IT-21");
    setMeta("geo.placename", "Rivoli, Torino, Piemonte, Italia");
    setMeta("geo.position", "45.0627;7.5864");
    setMeta("ICBM", "45.0627, 7.5864");

    // Canonical
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = "https://www.oksitiweb.it";

    // Structured Data (JSON-LD)
    const existingLd = document.getElementById("structured-data-ld");
    if (!existingLd) {
      const ldScript = document.createElement("script");
      ldScript.id = "structured-data-ld";
      ldScript.type = "application/ld+json";
      ldScript.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        name: "OKSitiweb",
        description: "Web agency a Rivoli (Torino) specializzata in creazione siti web, e-commerce, app mobile e servizi di intelligenza artificiale. Operiamo in Piemonte, Italia e nel mondo.",
        url: "https://www.oksitiweb.it",
        telephone: "+39-011-1234567",
        email: "info@oksitiweb.it",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Via Roma 42",
          addressLocality: "Rivoli",
          addressRegion: "Piemonte",
          postalCode: "10098",
          addressCountry: "IT",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 45.0627,
          longitude: 7.5864,
        },
        areaServed: [
          { "@type": "City", name: "Rivoli" },
          { "@type": "City", name: "Torino" },
          { "@type": "State", name: "Piemonte" },
          { "@type": "Country", name: "Italy" },
          { "@type": "Place", name: "Worldwide (remoto)" },
        ],
        priceRange: "€€",
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "09:00",
            closes: "18:00",
          },
        ],
        sameAs: [
          "https://www.facebook.com/oksitiweb",
          "https://www.instagram.com/oksitiweb",
          "https://www.linkedin.com/company/oksitiweb",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Servizi Web & AI",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Creazione Siti Web",
                description: "Siti web professionali, responsive e SEO-ottimizzati a Rivoli e Torino",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "E-Commerce",
                description: "Negozi online con pagamenti integrati e gestione inventario",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Servizi Intelligenza Artificiale",
                description: "Chatbot AI, siti AI-powered, generazione contenuti e analytics predittiva",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "App Mobile",
                description: "App native e cross-platform per iOS e Android",
              },
            },
          ],
        },
      });
      document.head.appendChild(ldScript);
    }

    // BreadcrumbList Schema
    const existingBreadcrumb = document.getElementById("breadcrumb-ld");
    if (!existingBreadcrumb) {
      const bcScript = document.createElement("script");
      bcScript.id = "breadcrumb-ld";
      bcScript.type = "application/ld+json";
      bcScript.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.oksitiweb.it" },
          { "@type": "ListItem", position: 2, name: "Servizi", item: "https://www.oksitiweb.it/#servizi" },
          { "@type": "ListItem", position: 3, name: "Portfolio", item: "https://www.oksitiweb.it/#portfolio" },
          { "@type": "ListItem", position: 4, name: "Contatti", item: "https://www.oksitiweb.it/#contatti" },
        ],
      });
      document.head.appendChild(bcScript);
    }

    // Hreflang
    const existingHreflang = document.querySelector('link[hreflang="it"]');
    if (!existingHreflang) {
      const itLink = document.createElement("link");
      itLink.rel = "alternate";
      itLink.hreflang = "it";
      itLink.href = "https://www.oksitiweb.it";
      document.head.appendChild(itLink);

      const enLink = document.createElement("link");
      enLink.rel = "alternate";
      enLink.hreflang = "en";
      enLink.href = "https://www.oksitiweb.it/en";
      document.head.appendChild(enLink);

      const xDefault = document.createElement("link");
      xDefault.rel = "alternate";
      xDefault.hreflang = "x-default";
      xDefault.href = "https://www.oksitiweb.it";
      document.head.appendChild(xDefault);
    }
  }, []);

  return null;
}