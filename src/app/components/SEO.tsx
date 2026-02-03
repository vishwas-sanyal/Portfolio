import { useEffect } from "react";

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
}

export default function SEO({
  title = "Vishwas Sanyal Portfolio",
  description = "I'm a MERN Stack Developer with an unstoppable passion for learning and growing every single day. I love building projects that solve real-world problems and make a real impact.",
  keywords = "MERN Stack Developer, React Developer, Node.js, MongoDB, Web Developer, Full Stack Developer, JavaScript",
}: SEOProps) {
  useEffect(() => {
    document.title = title;

    // Update or create meta tags
    const updateMetaTag = (name: string, content: string) => {
      let element = document.querySelector(`meta[name="${name}"]`);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute("name", name);
        document.head.appendChild(element);
      }
      element.setAttribute("content", content);
    };

    updateMetaTag("description", description);
    updateMetaTag("keywords", keywords);
    updateMetaTag("author", "Vishwas Sanyal");
    updateMetaTag("viewport", "width=device-width, initial-scale=1.0");

    // Open Graph tags
    updateMetaTag("og:title", title);
    updateMetaTag("og:description", description);
    updateMetaTag("og:type", "website");
  }, [title, description, keywords]);

  return null;
}
