import React from 'react';
import { Helmet } from 'react-helmet-async';

const StructuredData = ({ type, data }) => {
  const getStructuredData = () => {
    switch (type) {
      case 'organization':
        return {
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "VR Media India",
          "alternateName": "VR Media Network",
          "url": "https://www.vr-media.in",
          "logo": "https://www.vr-media.in/VRM%20Logo%20PNG.png",
          "description": "VR Media India is your gateway to cinema news, travel vlogs, lifestyle trends, and celebrity content in India.",
          "foundingDate": "2020",
          "address": {
            "@type": "PostalAddress",
            "addressCountry": "IN"
          },
          "sameAs": [
            "https://www.youtube.com/@VRMediaNetwork.Official",
            "https://www.youtube.com/@vrreligious",
            "https://www.youtube.com/@vrkitchenchannel",
            "https://www.youtube.com/@vrshortstories",
            "https://www.youtube.com/@vrwellnesschannel"
          ]
        };
      
      case 'website':
        return {
          "@context": "https://schema.org",
          "@type": "WebSite",
          "name": "VR Media India",
          "url": "https://www.vr-media.in",
          "description": "VR Media India is your gateway to cinema news, travel vlogs, lifestyle trends, and celebrity content in India.",
          "publisher": {
            "@type": "Organization",
            "name": "VR Media India",
            "logo": {
              "@type": "ImageObject",
              "url": "https://www.vr-media.in/VRM%20Logo%20PNG.png"
            }
          },
          "potentialAction": {
            "@type": "SearchAction",
            "target": "https://www.vr-media.in/search?q={search_term_string}",
            "query-input": "required name=search_term_string"
          }
        };
      
      case 'videoObject':
        return {
          "@context": "https://schema.org",
          "@type": "VideoObject",
          "name": data.title,
          "description": data.description,
          "thumbnailUrl": data.thumbnail,
          "uploadDate": data.publishedAt,
          "duration": data.duration,
          "contentUrl": data.videoUrl,
          "embedUrl": data.embedUrl,
          "publisher": {
            "@type": "Organization",
            "name": "VR Media India",
            "logo": {
              "@type": "ImageObject",
              "url": "https://www.vr-media.in/VRM%20Logo%20PNG.png"
            }
          }
        };
      
      case 'breadcrumbList':
        return {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": data.items.map((item, index) => ({
            "@type": "ListItem",
            "position": index + 1,
            "name": item.name,
            "item": item.url
          }))
        };
      
      default:
        return data;
    }
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(getStructuredData())}
      </script>
    </Helmet>
  );
};

export default StructuredData;
