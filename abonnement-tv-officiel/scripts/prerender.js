import puppeteer from 'puppeteer';
import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';
import http from 'http';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const routes = [
  '/',
  '/abonnements',
  '/installation',
  '/test-gratuit',
  '/contact',
  '/checkout',
  '/blog',
  '/blog/meilleur-iptv-abonnement-france-2025',
  '/blog/service-iptv-stable-fiable',
  '/blog/iptv-smarters-pro-guide-installation',
  '/blog/iptv-compatible-tous-appareils',
  '/blog/meilleurs-abonnements-iptv-comparatif',
  '/blog/france-iptv-abonnement-chaines-francaises',
  '/blog/guide-complet-iptv-abonnement-france-2025',
  '/mentions-legales',
  '/cgu',
  '/confidentialite',
  '/remboursement',
  '/dmca',
];

const blogArticles = [
  {
    slug: "meilleur-iptv-abonnement-france-2025",
    title: "Meilleur IPTV Abonnement en France 2025 - Guide Complet",
    h1: "Abonnement IPTV France 2025 : Les Meilleurs Abonnements IPTV avec IPTV Smarters Pro 4K",
    excerpt: "Découvrez comment choisir le meilleur abonnement IPTV en France. Comparatif des offres, critères de qualité et conseils d'experts pour un streaming optimal.",
    date: "2025-01-15",
    category: "Guide"
  },
  {
    slug: "service-iptv-stable-fiable",
    title: "Service IPTV Stable et Fiable - Comment Reconnaître la Qualité",
    h1: "Abonnement IPTV Fiable 2025 : France IPTV Stable Compatible 4K sur Tous les Appareils",
    excerpt: "Apprenez à identifier un service IPTV de qualité. Stabilité, fiabilité et performance : les secrets d'un streaming sans interruption.",
    date: "2025-01-12",
    category: "Qualité"
  },
  {
    slug: "iptv-smarters-pro-guide-installation",
    title: "IPTV Smarters Pro - Guide d'Installation Complet 2025",
    h1: "IPTV Smarters Pro 2025 : Installation sur Tous les Appareils et Boîtier IPTV Compatible 4K",
    excerpt: "Tutoriel complet pour installer et configurer IPTV Smarters Pro. L'application référence pour profiter de votre abonnement IPTV sur tous vos appareils.",
    date: "2025-01-10",
    category: "Tutoriel"
  },
  {
    slug: "iptv-compatible-tous-appareils",
    title: "IPTV Compatible Tous les Appareils - Smart TV, Mobile, Fire Stick",
    h1: "IPTV Compatible avec Tous les Appareils 2025 : Boîtier IPTV, Smart TV et Expérience TV 4K",
    excerpt: "Liste complète des appareils compatibles avec notre service IPTV. Smart TV, smartphones, tablettes, Fire Stick, box Android et plus encore.",
    date: "2025-01-08",
    category: "Compatibilité"
  },
  {
    slug: "meilleurs-abonnements-iptv-comparatif",
    title: "Les Meilleurs Abonnements IPTV 2025 - Comparatif et Avis",
    h1: "Les Meilleurs Abonnements IPTV France 2025 : Comparatif IPTV Smarters Pro et Abonnement IPTV Fiable",
    excerpt: "Comparatif des meilleurs abonnements IPTV disponibles en France. Qualité, prix, stabilité : tous les critères pour faire le bon choix.",
    date: "2025-01-05",
    category: "Comparatif"
  },
  {
    slug: "france-iptv-abonnement-chaines-francaises",
    title: "France IPTV Abonnement - Toutes les Chaînes Françaises en Direct",
    h1: "France IPTV Abonnement 2025 : Expérience TV 4K Compatible avec Tous les Appareils",
    excerpt: "Abonnement IPTV spécial France avec toutes les chaînes françaises en direct. TF1, France TV, Canal+, BeIN Sports et bien plus encore.",
    date: "2025-01-02",
    category: "Chaînes"
  },
  {
    slug: "guide-complet-iptv-abonnement-france-2025",
    title: "Guide Complet IPTV 2025 - Tout Savoir sur l'Abonnement IPTV en France",
    h1: "Abonnement IPTV France 2025 : Guide Complet IPTV Smarters Pro Compatible 4K et Boîtier IPTV",
    excerpt: "Découvrez comment l'IPTV révolutionne la télévision. Guide complet sur les abonnements IPTV en France, la qualité 4K, la compatibilité avec tous les appareils et les meilleurs fournisseurs IPTV 2025.",
    date: "2025-01-20",
    category: "Guide Complet"
  }
];

function generateArticleJsonLd(article) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": article.h1,
    "description": article.excerpt,
    "image": `https://abonnement-tv.fr/assets/blog-${article.slug}.jpg`,
    "datePublished": article.date,
    "dateModified": article.date,
    "author": {
      "@type": "Organization",
      "name": "Abonnements IPTV France",
      "url": "https://abonnement-tv.fr"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Abonnements IPTV France",
      "logo": {
        "@type": "ImageObject",
        "url": "https://abonnement-tv.fr/favicon.png"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://abonnement-tv.fr/blog/${article.slug}`
    },
    "articleSection": article.category,
    "keywords": "IPTV, abonnement IPTV, IPTV France, meilleur IPTV, IPTV Smarters Pro, streaming TV"
  };
}

function generateBlogListJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Blog IPTV - Guides et Actualités",
    "description": "Tous nos conseils pour profiter au maximum de votre abonnement IPTV. Installation, configuration, astuces et comparatifs.",
    "url": "https://abonnement-tv.fr/blog",
    "mainEntity": {
      "@type": "ItemList",
      "itemListElement": blogArticles.map((article, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "url": `https://abonnement-tv.fr/blog/${article.slug}`,
        "name": article.title
      }))
    }
  };
}

function injectJsonLd(html, jsonLd) {
  const jsonLdScript = `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`;
  return html.replace('</head>', `${jsonLdScript}</head>`);
}

// CSS to force all animations to complete - makes all content visible
function getForceVisibleCSS() {
  return `
    <style id="prerender-force-visible">
      /* Force all Framer Motion animated elements to be visible */
      [style*="opacity: 0"],
      [style*="opacity:0"] {
        opacity: 1 !important;
      }
      
      /* Force all elements with transform to reset */
      [style*="transform"] {
        transform: none !important;
      }
      
      /* Ensure all motion divs are visible */
      div[style] {
        opacity: 1 !important;
        transform: none !important;
        visibility: visible !important;
      }
      
      /* Force visibility on all sections */
      section, article, main, header, footer, nav {
        opacity: 1 !important;
        visibility: visible !important;
      }
      
      /* Ensure text is always visible */
      h1, h2, h3, h4, h5, h6, p, span, a, li, td, th, label {
        opacity: 1 !important;
        visibility: visible !important;
      }
      
      /* Force cards and containers to be visible */
      .card, [class*="card"], [class*="Card"] {
        opacity: 1 !important;
        visibility: visible !important;
      }
    </style>
  `;
}

const distDir = path.resolve(__dirname, '../dist-hostinger');
const PORT = 8766;

async function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      let filePath = path.join(distDir, req.url === '/' ? 'index.html' : req.url);
      
      if (!path.extname(filePath)) {
        filePath = path.join(distDir, 'index.html');
      }
      
      const ext = path.extname(filePath).toLowerCase();
      const mimeTypes = {
        '.html': 'text/html',
        '.js': 'application/javascript',
        '.css': 'text/css',
        '.png': 'image/png',
        '.jpg': 'image/jpeg',
        '.webp': 'image/webp',
        '.svg': 'image/svg+xml',
        '.json': 'application/json',
      };
      
      const contentType = mimeTypes[ext] || 'application/octet-stream';
      
      fs.readFile(filePath, (err, content) => {
        if (err) {
          if (err.code === 'ENOENT') {
            fs.readFile(path.join(distDir, 'index.html'), (err2, content2) => {
              if (err2) {
                res.writeHead(404);
                res.end('Not found');
              } else {
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.end(content2);
              }
            });
          } else {
            res.writeHead(500);
            res.end('Server error');
          }
        } else {
          res.writeHead(200, { 'Content-Type': contentType });
          res.end(content);
        }
      });
    });
    
    server.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
      resolve(server);
    });
  });
}

async function prerender() {
  console.log('Starting prerendering...');
  
  const server = await startServer();
  
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });
  
  for (const route of routes) {
    console.log(`Prerendering ${route}...`);
    
    const page = await browser.newPage();
    
    // Set a large viewport to trigger all whileInView animations
    await page.setViewport({ width: 1920, height: 10000 });
    
    await page.goto(`http://localhost:${PORT}${route}`, {
      waitUntil: 'networkidle0',
      timeout: 30000,
    });
    
    // Wait for initial load
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Scroll to bottom to trigger all whileInView animations
    await page.evaluate(async () => {
      await new Promise((resolve) => {
        let totalHeight = 0;
        const distance = 500;
        const timer = setInterval(() => {
          const scrollHeight = document.body.scrollHeight;
          window.scrollBy(0, distance);
          totalHeight += distance;
          if (totalHeight >= scrollHeight) {
            clearInterval(timer);
            resolve();
          }
        }, 50);
      });
    });
    
    // Wait for all animations to complete
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Scroll back to top
    await page.evaluate(() => window.scrollTo(0, 0));
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // CRITICAL: Force all elements to be visible by overriding inline styles
    await page.evaluate(() => {
      // Remove all opacity: 0 inline styles
      document.querySelectorAll('[style]').forEach(el => {
        const style = el.getAttribute('style');
        if (style) {
          // Replace opacity: 0 with opacity: 1
          let newStyle = style.replace(/opacity:\s*0/gi, 'opacity: 1');
          // Remove transform properties that hide content
          newStyle = newStyle.replace(/transform:[^;]+;?/gi, '');
          el.setAttribute('style', newStyle);
        }
      });
      
      // Force all elements to be visible
      const allElements = document.querySelectorAll('*');
      allElements.forEach(el => {
        const computed = window.getComputedStyle(el);
        if (computed.opacity === '0' || parseFloat(computed.opacity) < 0.1) {
          el.style.opacity = '1';
        }
        if (computed.visibility === 'hidden') {
          el.style.visibility = 'visible';
        }
      });
    });
    
    let html = await page.content();
    
    // Inject CSS that forces visibility (as backup for any remaining hidden elements)
    html = html.replace('<head>', '<head>' + getForceVisibleCSS());
    
    // Clean up any remaining opacity: 0 in inline styles in the HTML
    html = html.replace(/style="[^"]*opacity:\s*0[^"]*"/gi, (match) => {
      return match.replace(/opacity:\s*0/gi, 'opacity: 1');
    });
    
    // Inject JSON-LD for blog pages
    if (route === '/blog') {
      const jsonLd = generateBlogListJsonLd();
      html = injectJsonLd(html, jsonLd);
      console.log(`  Injected CollectionPage JSON-LD`);
    } else if (route.startsWith('/blog/')) {
      const slug = route.replace('/blog/', '');
      const article = blogArticles.find(a => a.slug === slug);
      if (article) {
        const jsonLd = generateArticleJsonLd(article);
        html = injectJsonLd(html, jsonLd);
        console.log(`  Injected Article JSON-LD for ${slug}`);
      }
    }
    
    // Count visible text to verify
    const textContent = html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    const wordCount = textContent.split(' ').filter(w => w.length > 0).length;
    console.log(`  Word count: ${wordCount}`);
    
    let outputPath;
    if (route === '/') {
      outputPath = path.join(distDir, 'index.html');
    } else {
      const routeDir = path.join(distDir, route);
      if (!fs.existsSync(routeDir)) {
        fs.mkdirSync(routeDir, { recursive: true });
      }
      outputPath = path.join(routeDir, 'index.html');
    }
    
    fs.writeFileSync(outputPath, html);
    console.log(`  Saved ${outputPath}`);
    
    await page.close();
  }
  
  await browser.close();
  server.close();
  
  console.log('Prerendering complete!');
}

prerender().catch(console.error);
