import { useEffect } from 'react';
import { siteConfig } from '../config/siteConfig';

export const SEO = ({ 
  title, 
  description, 
  image = '/og-image.jpg', 
  url = siteConfig.meta.siteUrl,
  type = 'website' 
}) => {
  const fullTitle = title ? `${title} | ${siteConfig.companyName}` : siteConfig.companyName;
  const metaDesc = description || siteConfig.description;
  const metaImage = image.startsWith('http') ? image : `${siteConfig.meta.siteUrl}${image}`;

  useEffect(() => {
    // Set document title
    document.title = fullTitle;

    // Update or create meta tags
    const setMetaTag = (name, content, property = false) => {
      let tag = property 
        ? document.querySelector(`meta[property="${name}"]`)
        : document.querySelector(`meta[name="${name}"]`);
      
      if (!tag) {
        tag = document.createElement('meta');
        if (property) {
          tag.setAttribute('property', name);
        } else {
          tag.setAttribute('name', name);
        }
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    // Basic meta
    setMetaTag('description', metaDesc);

    // Open Graph
    setMetaTag('og:title', fullTitle, true);
    setMetaTag('og:description', metaDesc, true);
    setMetaTag('og:image', metaImage, true);
    setMetaTag('og:url', url, true);
    setMetaTag('og:type', type, true);
    setMetaTag('og:site_name', siteConfig.companyName, true);

    // Twitter
    setMetaTag('twitter:card', 'summary_large_image');
    setMetaTag('twitter:title', fullTitle);
    setMetaTag('twitter:description', metaDesc);
    setMetaTag('twitter:image', metaImage);
    if (siteConfig.social.twitterHandle) {
      setMetaTag('twitter:site', siteConfig.social.twitterHandle);
    }

    // Canonical URL
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', url);

    // Cleanup function (optional – resets to default values when component unmounts)
    return () => {
      document.title = siteConfig.companyName;
      // You can remove dynamic tags if needed, but not necessary for most cases.
    };
  }, [fullTitle, metaDesc, metaImage, url, type]);

  return null; // This component doesn't render anything
};