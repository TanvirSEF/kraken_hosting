// tina/config.ts
import { defineConfig } from "tinacms";

// translations/about-us/en.json
var en_default = {
  AboutHero: {
    title: 'About <span class="text-[#bff747]">KrakenHosting</span>',
    description: "KrakenHosting has gradually evolved into a leading player in offshore web hosting. By collaborating closely with industry-leading partners, we ensure our customers always have access to the most cutting-edge technology in the web hosting industry.",
    why_choose_title: "Why Choose KrakenHosting?",
    features: [
      "Leading offshore web hosting provider",
      "Identity, server & network protection",
      "Global multi-datacenter redundancy",
      "Privacy-focused hosting infrastructure",
      "24/7/365 managed expert support"
    ]
  },
  Mission: {
    title: 'Our Mission: <span class="text-[#bff747]">Protection And Peace Of Mind</span>',
    description: "Our core philosophy is built on providing the highest possible level of protection to all our offshore customers. We prioritize identity protection, server security, and network protection in every aspect of our products and services."
  },
  Support: {
    title: '24/7 Expert Support, <span class="text-[#bff747]">365 Days A Year</span>',
    description: "Through our 24/7 Managed Services program we deliver professional, expert-level support for all emergency situations.",
    cards: [
      {
        title: "Real Support Operators",
        description: "Instant access to real engineers\u2014no bots, no queues."
      },
      {
        title: "Ticketing System",
        description: "Track every request from open to resolution in real time."
      },
      {
        title: "Live Chat",
        description: "Get instant answers from our support agents directly via our Live Chat."
      }
    ]
  },
  Stats: {
    cards: [
      {
        title: "2500+ Clients",
        description: "More than 2500 customers worldwide trust KrakenHosting for secure offshore hosting services."
      },
      {
        title: "8 Global Datacenters",
        description: "Eight worldwide data centers delivering high availability, redundancy, and performance."
      },
      {
        title: "99.9% Uptime SLA",
        description: "Guaranteed uptime with service level agreement \u2014 reliable infrastructure ensuring your services stay online."
      }
    ]
  },
  Infrastructure: {
    title: 'KrakenHosting <span class="text-[#bff747]">Global Infrastructure</span>',
    description: "Operating from eight global data centers\u2014a number that is continuously growing\u2014KrakenHosting offers unparalleled choice and redundancy for your business.",
    locations: [
      "USA West",
      "USA West",
      "Germany",
      "UK",
      "Eastern Europe",
      "Singapore",
      "Australia",
      "Brazil"
    ]
  },
  CTA: {
    title: "Let\u2019s Secure Your Infrastructure",
    description: "KrakenHosting does not just deliver hosting; we deliver a reliable, secure, and globally redundant platform for your business success.",
    button: "Contact Us"
  }
};

// translations/about-us/sv.json
var sv_default = {
  AboutHero: {
    title: 'Om <span class="text-[#bff747]">KrakenHosting</span>',
    description: "KrakenHosting har gradvis utvecklats till en ledande akt\xF6r inom offshore-webbhosting. Genom att samarbeta n\xE4ra med branschledande partners s\xE4kerst\xE4ller vi att v\xE5ra kunder alltid har tillg\xE5ng till den mest banbrytande teknologin inom webbhostingbranschen.",
    why_choose_title: "Varf\xF6r v\xE4lja KrakenHosting?",
    features: [
      "Ledande offshore-webbhostingleverant\xF6r",
      "Identitets-, server- och n\xE4tverksskydd",
      "Global datacenter-redundans",
      "Integritetsfokuserad hostingsinfrastruktur",
      "24/7/365 hanterad expertsupport"
    ]
  },
  Mission: {
    title: 'V\xE5r mission: <span class="text-[#bff747]">Skydd och trygghet</span>',
    description: "V\xE5r k\xE4rnfilosofi bygger p\xE5 att tillhandah\xE5lla h\xF6gsta m\xF6jliga skyddsniv\xE5 f\xF6r alla v\xE5ra offshore-kunder. Vi prioriterar identitetsskydd, servers\xE4kerhet och n\xE4tverksskydd i varje aspekt av v\xE5ra produkter och tj\xE4nster."
  },
  Support: {
    title: '24/7 expertsupport, <span class="text-[#bff747]">365 dagar om \xE5ret</span>',
    description: "Genom v\xE5rt 24/7-hanterade tj\xE4nsteprogram levererar vi professionell, expertniv\xE5support f\xF6r alla n\xF6dsituationer.",
    cards: [
      {
        title: "Riktiga supportoperat\xF6rer",
        description: "Omedelbar tillg\xE5ng till riktiga ingenj\xF6rer \u2014 inga bottar, inga k\xF6er."
      },
      {
        title: "Ticketsystem",
        description: "Sp\xE5ra varje f\xF6rfr\xE5gan fr\xE5n \xF6ppning till l\xF6sning i realtid."
      },
      {
        title: "Live-chatt",
        description: "F\xE5 omedelbara svar fr\xE5n v\xE5ra supportagenter direkt via v\xE5r live-chatt."
      }
    ]
  },
  Stats: {
    cards: [
      {
        title: "2500+ Kunder",
        description: "Mer \xE4n 2500 kunder v\xE4rlden \xF6ver litar p\xE5 KrakenHosting f\xF6r s\xE4kra offshore-hostingtj\xE4nster."
      },
      {
        title: "8 Globala datacenter",
        description: "\xC5tta v\xE4rldsomsp\xE4nnande datacenter som levererar h\xF6g tillg\xE4nglighet, redundans och prestanda."
      },
      {
        title: "99.9% Upptids-SLA",
        description: "Garanterad upptid med serviceniv\xE5avtal \u2014 p\xE5litlig infrastruktur som h\xE5ller dina tj\xE4nster online."
      }
    ]
  },
  Infrastructure: {
    title: 'KrakenHostings <span class="text-[#bff747]">globala infrastruktur</span>',
    description: "Med verksamhet fr\xE5n \xE5tta globala datacenter \u2014 ett antal som st\xE4ndigt v\xE4xer \u2014 erbjuder KrakenHosting o\xF6vertr\xE4ffade valm\xF6jligheter och redundans f\xF6r ditt f\xF6retag.",
    locations: [
      "USA v\xE4st",
      "USA \xF6st",
      "Tyskland",
      "Storbritannien",
      "\xD6steuropa",
      "Singapore",
      "Australien",
      "Brasilien"
    ]
  },
  CTA: {
    title: "L\xE5t oss s\xE4kra din infrastruktur",
    description: "KrakenHosting levererar inte bara hosting; vi levererar en p\xE5litlig, s\xE4ker och globalt redundant plattform f\xF6r ditt f\xF6retags framg\xE5ng.",
    button: "Kontakta oss"
  }
};

// translations/all/en.json
var en_default2 = {
  title: "All Pages",
  subtitle: "Browse all pages on the website. Click any link to open in a new tab.",
  total_pages: "Total pages:",
  categories: {
    main: "Main Pages",
    hosting: "Hosting Services",
    specialized: "Specialized Hosting",
    security: "Security & Services",
    legal: "Legal & Policy"
  },
  pages: [
    { path: "/", name: "Home", description: "Homepage", category: "main" },
    { path: "/about-us", name: "About Us", description: "About our company", category: "main" },
    { path: "/contact", name: "Contact", description: "Contact us", category: "main" },
    { path: "/client-area", name: "Client Area", description: "Client dashboard", category: "main" },
    { path: "/products", name: "Products", description: "Our products", category: "main" },
    { path: "/shared-hosting", name: "Shared Hosting", description: "Shared hosting plans", category: "hosting" },
    { path: "/vps", name: "VPS Hosting", description: "Virtual Private Server", category: "hosting" },
    { path: "/dedicated", name: "Dedicated Servers", description: "Dedicated server hosting", category: "hosting" },
    { path: "/managed-server", name: "Managed Servers", description: "Managed server solutions", category: "hosting" },
    { path: "/media-servers", name: "Media Servers", description: "Media streaming servers", category: "hosting" },
    { path: "/wordpress-hosting", name: "WordPress Hosting", description: "Optimized WordPress hosting", category: "specialized" },
    { path: "/privacy-hosting", name: "Privacy Hosting", description: "Privacy-focused hosting", category: "specialized" },
    { path: "/privacy-shared-hosting", name: "Privacy Shared Hosting", description: "Private shared hosting", category: "specialized" },
    { path: "/anonymous-hosting", name: "Anonymous Hosting", description: "Anonymous hosting services", category: "specialized" },
    { path: "/website-security", name: "Website Security", description: "Security solutions", category: "security" },
    { path: "/kraken-secure-web", name: "Kraken Secure Web", description: "Web security service", category: "security" },
    { path: "/patchman", name: "Patchman", description: "Patch management", category: "security" },
    { path: "/ssl", name: "SSL Certificates", description: "SSL certificate services", category: "security" },
    { path: "/vpn", name: "VPN Services", description: "Virtual Private Network", category: "security" },
    { path: "/domain", name: "Domain Services", description: "Domain registration", category: "security" },
    { path: "/acceptable-use-policy", name: "Acceptable Use Policy", description: "AUP document", category: "legal" },
    { path: "/copyright-disclaimer", name: "Copyright Disclaimer", description: "Copyright information", category: "legal" },
    { path: "/service-level-agreement", name: "Service Level Agreement", description: "SLA document", category: "legal" },
    { path: "/terms-conditions", name: "Terms & Conditions", description: "Terms of service", category: "legal" }
  ]
};

// translations/all/sv.json
var sv_default2 = {
  title: "Alla sidor",
  subtitle: "Bl\xE4ddra bland alla sidor p\xE5 webbplatsen. Klicka p\xE5 valfri l\xE4nk f\xF6r att \xF6ppna i en ny flik.",
  total_pages: "Antal sidor:",
  categories: {
    main: "Huvudsidor",
    hosting: "Hosting-tj\xE4nster",
    specialized: "Specialiserad hosting",
    security: "S\xE4kerhet och tj\xE4nster",
    legal: "Juridiskt och policy"
  },
  pages: [
    { path: "/", name: "Hem", description: "Startsida", category: "main" },
    { path: "/about-us", name: "Om oss", description: "Om v\xE5rt f\xF6retag", category: "main" },
    { path: "/contact", name: "Kontakt", description: "Kontakta oss", category: "main" },
    { path: "/client-area", name: "Kundzon", description: "Kunddashboard", category: "main" },
    { path: "/products", name: "Produkter", description: "V\xE5ra produkter", category: "main" },
    { path: "/shared-hosting", name: "Delad hosting", description: "Delade hostingplaner", category: "hosting" },
    { path: "/vps", name: "VPS-hosting", description: "Virtuell privat server", category: "hosting" },
    { path: "/dedicated", name: "Dedikerade servrar", description: "Dedikerad serverhosting", category: "hosting" },
    { path: "/managed-server", name: "Hanterade servrar", description: "Hanterade serverl\xF6sningar", category: "hosting" },
    { path: "/media-servers", name: "Mediaservrar", description: "Mediestr\xF6mningsservrar", category: "hosting" },
    { path: "/wordpress-hosting", name: "WordPress Hosting", description: "Optimerad WordPress-hosting", category: "specialized" },
    { path: "/privacy-hosting", name: "Integritetshosting", description: "Integritetsfokuserad hosting", category: "specialized" },
    { path: "/privacy-shared-hosting", name: "Integritetsdelad hosting", description: "Privat delad hosting", category: "specialized" },
    { path: "/anonymous-hosting", name: "Anonym hosting", description: "Anonyma hostingtj\xE4nster", category: "specialized" },
    { path: "/website-security", name: "Webbplatss\xE4kerhet", description: "S\xE4kerhetsl\xF6sningar", category: "security" },
    { path: "/kraken-secure-web", name: "Kraken Secure Web", description: "Webbs\xE4kerhetstj\xE4nst", category: "security" },
    { path: "/patchman", name: "Patchman", description: "Patchhantering", category: "security" },
    { path: "/ssl", name: "SSL-certifikat", description: "SSL-certifiktj\xE4nster", category: "security" },
    { path: "/vpn", name: "VPN-tj\xE4nster", description: "Virtuellt privat n\xE4tverk", category: "security" },
    { path: "/domain", name: "Dom\xE4ntj\xE4nster", description: "Dom\xE4nregistrering", category: "security" },
    { path: "/acceptable-use-policy", name: "Policy f\xF6r acceptabel anv\xE4ndning", description: "AUP-dokument", category: "legal" },
    { path: "/copyright-disclaimer", name: "Copyright-anm\xE4lan", description: "Copyright-information", category: "legal" },
    { path: "/service-level-agreement", name: "Serviceniv\xE5avtal", description: "SLA-dokument", category: "legal" },
    { path: "/terms-conditions", name: "Allm\xE4nna villkor", description: "Tj\xE4nstevillkor", category: "legal" }
  ]
};

// translations/anonymous-hosting/en.json
var en_default3 = {
  AnonymousHero: {
    title: 'Privacy Focused <span class="text-[#89d957]">Shared Hosting</span>',
    subtitle: "Our Exclusive Kraken Offshore Web Hosting provides exclusive automated tools, complaint filtering, and enhanced protection for your website with Managed Services, Multi-Location Hosting, Auto Website Migration, Anti-DDoS Protection, and Anti-Hacking Security. We handle all issues related to your website automatically.",
    features: [
      "99.99% Uptime Guarantee",
      "offshore locations",
      "Free DDoS Protection",
      "24/7 Expert Support"
    ],
    starting_at: "Starting at",
    price: "\u20AC99",
    period: "/mon",
    cta_button: "View plans",
    bottom_features: {
      security: "Impenetrable Security",
      ddos: "Free DDoS Protection",
      managed: "Managed servers"
    }
  },
  AnonymousPricing: {
    title: "Where the signal fades, we amplify. Kraken Hosting: Unlocking the unseen",
    subtitle: "Our clients trust us to protect their digital identity and maintain seamless operations. We specialize in providing a secure, high-availability environment designed for those who require consistent results without the complexity.",
    managed_server: "Managed Hosting",
    order_now: "Order now",
    plans: {
      starter: {
        name: "Kraken Starter",
        description: "Entry-level anonymity for those who value privacy above all else. Deeply hidden, highly secure, and perfectly out of reach.",
        price: "\u20AC99",
        period: "",
        original_price: "Then \u20AC10.95/mo Annual billing",
        save_badge: "You save 25%",
        features: [
          "TurboCharged 2GB Memory",
          "Kraken 360 Protection",
          "Advanced DDoS Protection",
          "Private Hidden DNS",
          "Private Hidden IP Address",
          "Rapid Auto Migration",
          "100GB SSD NVMe",
          "25 Email Accounts",
          "1 Website",
          "Unmetered Bandwidth",
          "One Click Installer",
          "8 Offshore Locations",
          "Litespeed Technology",
          "Plesk Control Panel",
          "24/7 Professional Support",
          "Bitcoin Accepted",
          "30 Days Money Back"
        ]
      },
      grow: {
        name: "Kraken Grow",
        description: "Built for those who need a deeper layer of protection. A high-pressure environment that keeps your data safe and your site resilient against any threat.",
        price: "\u20AC130",
        period: "",
        original_price: "Then \u20AC19.95/mo Annual billing",
        save_badge: "You save 45%",
        features: [
          "TurboCharged 3GB Memory",
          "Kraken 360 Protection",
          "Advanced DDoS Protection",
          "Private Hidden DNS",
          "Private Hidden IP Address",
          "Rapid Auto Migration",
          "250GB SSD NVMe",
          "50 Email Accounts",
          "3 Websites",
          "Unmetered Bandwidth",
          "One Click Installer",
          "8 Offshore Locations",
          "Litespeed Technology",
          "Plesk Control Panel",
          "24/7 Professional Support",
          "Bitcoin Accepted",
          "30 Days Money Back"
        ]
      },
      bigger: {
        name: "Kraken Bigger",
        description: "Built for those who need a deeper layer of protection. A high-pressure environment that keeps your data safe and your site resilient against any threat.",
        price: "\u20AC160",
        period: "",
        original_price: "Then \u20AC23.95/mo Annual billing",
        save_badge: "You save 44%",
        features: [
          "TurboCharged 4GB Memory",
          "Kraken 360 Protection",
          "Advanced DDoS Protection",
          "Private Hidden DNS",
          "Private Hidden IP Address",
          "Rapid Auto Migration",
          "500GB SSD NVMe",
          "100 Email Accounts",
          "10 Websites",
          "Unmetered Bandwidth",
          "One Click Installer",
          "8 Offshore Locations",
          "Litespeed Technology",
          "Plesk Control Panel",
          "24/7 Professional Support",
          "Bitcoin Accepted",
          "30 Days Money Back"
        ]
      }
    },
    Features: {
      title: 'Premium Offshore Infrastructure. Uncompromising <span class="text-[#89d957]">Privacy.</span>',
      subtitle: "At Krakenhosting.io, we provide high-performance offshore hosting solutions designed for those who demand total data sovereignty. Our infrastructure combines ironclad security with unbeatable uptime, ensuring your digital assets remain protected, private, and always online. Experience the service level your business deserves.",
      uptime: {
        title: "99.99% Uptime",
        description: "We're so confident in our infrastructure, 99.99% uptime guarantee."
      },
      security_updates_large: {
        title: "Security & Updates",
        description: "We manage the security of your sites. We automatically update your instances and their plugins to the latest version and patch against common exploits."
      },
      bandwidth: {
        title: "Unlimited Bandwidth",
        description: "There are no limits on the amount of traffic your hosting site or app can receive. Unlimited traffic is free and applies to both incoming and outgoing data."
      },
      backups: {
        title: "Free Backups",
        description: "All our shared hosting account backups are processed on a daily basis. We retain multiple recovery points."
      },
      ssl: {
        title: "Free SSL Certificate",
        description: "We provide a free 'Let's Encrypt' SSL certificate, instantly boosting SEO with Google."
      },
      security_updates_small: {
        title: "Security & Updates",
        description: "We automatically update your instances & their plugins to the latest version & patch against common exploits."
      },
      money_back: {
        title: "Money Back Guarantee",
        description: "If it's not right for you, get a full refund within 30 days."
      },
      plesk: {
        title: "Powered by Plesk",
        description: "The most popular and powerful web hosting control panel for Windows and Linux"
      },
      storage: {
        title: "Lightning-Fast Storage",
        description: "Your shared server plan is hosted on our Nvme SSD storages which delivers reliable data storage."
      },
      monitoring: {
        title: "Pro-active Monitoring",
        description: "We monitor your server 24/7 and will respond immediately to anything you need."
      }
    },
    Support: {
      title: `Most providers fold the moment they receive a complaint. <span class="text-[#7c37eb]">We don't.</span>`,
      description: `At Krakenhosting.io, we've built our infrastructure in the depths, far beyond the reach of those who want to shut you down.<br/><br/><span class="text-[#7c37eb]">When we say 100% uptime, we don't just mean technical stability\u2014we mean operational defiance.</span>`,
      benefits: [
        "<strong>Complaint-Resistant:</strong><br/>Whether it's meritless legal threats or aggressive takedown notices, your site stays exactly",
        "<strong>Where it belongs: Online.</strong><br/>Total Sovereignty: Your data is hosted in jurisdictions that prioritize your privacy over their paperwork.",
        "<strong>The Kraken Defense:</strong><br/>We don't answer to robots, and we don't fear the noise. We answer to you."
      ],
      migration_title: 'Migrate to <span class="text-[#7c37eb]">Krakenhosting.io</span> today',
      migration_description: "Your website can now be moved for free to Krakenhosting.io. Everything related to your website is flawlessly replicated, reinstalled, and reconfigured on your new server.",
      cta_button: "Choose a plan >",
      guarantee: "30 Day Money-back Guarantee"
    },
    DetailedFeatures: {
      migration: {
        title: "Free Migration Services",
        description: "Your website can now be moved for free to Kraken Hosting. You will receive individualized service from our staff. With the least amount of disruption to your website and email services, everything related to your website is flawlessly replicated, reinstalled, and reconfigured on your new server.",
        bubble_text: "Wow that was easy..."
      },
      support: {
        title: "24/7 Live Support",
        description: "Struggling? Our hosting professionals are readily available to help you through Live Chat. No matter if it's your first time setting up or an issue needs resolving, we can assist with any Shared Hosting requirement that may arise. Reach out now and let us make the web hosting process easy!"
      }
    },
    Vision: {
      title: '<span class="text-[#89d957]">Unleash Your Vision.</span> We Handle the Rest.',
      description: "We know security and integrity are important to you. That's why Kraken Hosting has thought of absolutely everything, so you, our client, can focus on what you do best: your vision, your sales, your message. Let us take care of your website, web hosting and everything in between."
    },
    FAQ: {
      title: 'Frequently Asked Questions About <span class="text-[#bff747]">Offshore Hosting</span>',
      questions: [
        {
          question: "Where are the offshore servers physically located?",
          answer: "Our servers are located in state-of-the-art data centers in Germany, ensuring excellent connectivity and low latency for users across Europe and beyond."
        },
        {
          question: "What control panel does krakenhosting.io use?",
          answer: "We use cPanel, the industry-standard control panel, which provides a user-friendly interface for managing your websites, emails, databases, and files."
        },
        {
          question: "What tools or software can I use to build my website?",
          answer: "You can use a wide range of tools including WordPress, Joomla, Drupal, and other CMS platforms. We also offer a website builder for easy drag-and-drop site creation."
        },
        {
          question: "Do you include SSL certificates in all of your offshore hosting plans?",
          answer: "Yes, we include free Let's Encrypt SSL certificates with all our shared hosting plans to ensure your website is secure and trusted by visitors."
        },
        {
          question: "Can I upgrade to a more powerful hosting plan later?",
          answer: "Absolutely! You can easily upgrade your plan at any time through your client area as your website grows and requires more resources."
        },
        {
          question: "What is offshore Hosting?",
          answer: "Offshore Hosting is a web hosting service where multiple websites act as 'tenants' on a single server located in a jurisdiction with favorable privacy laws."
        },
        {
          question: "Why should I start with offshore Hosting?",
          answer: "Offshore Hosting is cost-effective and provides enhanced privacy and security, making it the perfect entry point for those who value anonymity."
        },
        {
          question: "What exactly is shared in offshore web hosting?",
          answer: "In offshore shared hosting, server resources like CPU, RAM, and disk space are shared, but your data privacy remains our top priority."
        },
        {
          question: "How can i buy a domain anonymous?",
          answer: "You can register a domain anonymously through our service using cryptocurrency payment methods, ensuring your identity remains private."
        },
        {
          question: "Can I get a professional business email account with a web hosting plan?",
          answer: "Yes, all our shared hosting plans allow you to create professional email addresses using your domain name."
        },
        {
          question: "How much traffic can offshore hosting handle?",
          answer: "Our offshore hosting plans are optimized to handle significant traffic for small to medium-sized sites. For high-traffic sites, we recommend our VPS plans."
        }
      ]
    },
    AppDeployment: {
      title: "Virtual Private Server with Fast OS & App Deployment",
      description: "Install your preferred operating system, pre-configured apps, or control panels, or upload your own ISO for complete flexibility in just a few clicks.",
      tabs: {
        applications: "Applications"
      },
      applications: [
        "Laravel",
        "Woo Commerce",
        "Docker",
        "N8N",
        "VS Code",
        "Git Lab",
        "Wordpress",
        "WordPress"
      ]
    }
  }
};

// translations/anonymous-hosting/sv.json
var sv_default3 = {
  AnonymousHero: {
    title: 'Integritetsfokuserad <span class="text-[#89d957]">delad hosting</span>',
    subtitle: "V\xE5r exklusiva Kraken Offshore Web Hosting tillhandah\xE5ller exklusiva automatiserade verktyg, klagom\xE5lsfiltrering och f\xF6rb\xE4ttrat skydd f\xF6r din webbplats med hanterade tj\xE4nster, multi-location hosting, automatisk webbplatsmigrering, anti-DDoS-skydd och anti-hacking s\xE4kerhet. Vi hanterar alla problem relaterade till din webbplats automatiskt.",
    features: [
      "99.99% upptidsgaranti",
      "offshore-platser",
      "Gratis DDoS-skydd",
      "24/7 experthj\xE4lp"
    ],
    starting_at: "Fr\xE5n",
    price: "\u20AC99",
    period: "f\xF6rsta \xE5ret",
    cta_button: "Se planer",
    bottom_features: {
      security: "Ogenomtr\xE4nglig s\xE4kerhet",
      ddos: "Gratis DDoS-skydd",
      managed: "Hanterade servrar"
    }
  },
  AnonymousPricing: {
    title: "D\xE4r signalen bleknar, vi f\xF6rst\xE4rker. Kraken Hosting: L\xE5ser upp det osedda",
    subtitle: "V\xE5ra kunder litar p\xE5 oss f\xF6r att skydda sin digitala identitet och uppr\xE4tth\xE5lla s\xF6ml\xF6s verksamhet. Vi specialiserar oss p\xE5 att tillhandah\xE5lla en s\xE4ker, h\xF6gtillg\xE4nglig milj\xF6 utformad f\xF6r de som kr\xE4ver konsekventa resultat utan komplexitet.",
    managed_server: "Hanterad hosting",
    order_now: "Best\xE4ll nu",
    plans: {
      starter: {
        name: "Kraken Starter",
        description: "Inledande niv\xE5 av anonymitet f\xF6r de som v\xE4rderar integritet \xF6ver allt annat. Djupt dold, h\xF6gt s\xE4ker och perfekt utom r\xE4ckh\xE5ll.",
        price: "\u20AC99",
        period: "",
        original_price: "Sedan \u20AC10.95/m\xE5n \xC5rlig fakturering",
        save_badge: "Du sparar 25%",
        features: [
          "TurboCharged 2GB minne",
          "Kraken 360-skydd",
          "Avancerat DDoS-skydd",
          "Privat dold DNS",
          "Privat dold IP-adress",
          "Snabb automatisk migrering",
          "100GB SSD NVMe",
          "25 e-postkonton",
          "1 webbplats",
          "Obegr\xE4nsad bandbredd",
          "Enklicksinstallerare",
          "8 offshore-platser",
          "Litespeed-teknologi",
          "Plesk-kontrollpanel",
          "24/7 professionellt st\xF6d",
          "Bitcoin accepteras",
          "30 dagars pengarna-tillbaka"
        ]
      },
      grow: {
        name: "Kraken Grow",
        description: "Byggd f\xF6r de som beh\xF6ver ett djupare skyddlager. En h\xF6gtrycksmilj\xF6 som h\xE5ller dina data s\xE4kra och din webbplats motst\xE5ndskraftig mot varje hot.",
        price: "\u20AC130",
        period: "",
        original_price: "Sedan \u20AC19.95/m\xE5n \xC5rlig fakturering",
        save_badge: "Du sparar 45%",
        features: [
          "TurboCharged 3GB minne",
          "Kraken 360-skydd",
          "Avancerat DDoS-skydd",
          "Privat dold DNS",
          "Privat dold IP-adress",
          "Snabb automatisk migrering",
          "250GB SSD NVMe",
          "50 e-postkonton",
          "3 webbplatser",
          "Obegr\xE4nsad bandbredd",
          "Enklicksinstallerare",
          "8 offshore-platser",
          "Litespeed-teknologi",
          "Plesk-kontrollpanel",
          "24/7 professionellt st\xF6d",
          "Bitcoin accepteras",
          "30 dagars pengarna-tillbaka"
        ]
      },
      bigger: {
        name: "Kraken Bigger",
        description: "Byggd f\xF6r de som beh\xF6ver ett djupare skyddlager. En h\xF6gtrycksmilj\xF6 som h\xE5ller dina data s\xE4kra och din webbplats motst\xE5ndskraftig mot varje hot.",
        price: "\u20AC160",
        period: "",
        original_price: "Sedan \u20AC23.95/m\xE5n \xC5rlig fakturering",
        save_badge: "Du sparar 44%",
        features: [
          "TurboCharged 4GB minne",
          "Kraken 360-skydd",
          "Avancerat DDoS-skydd",
          "Privat dold DNS",
          "Privat dold IP-adress",
          "Snabb automatisk migrering",
          "500GB SSD NVMe",
          "100 e-postkonton",
          "10 webbplatser",
          "Obegr\xE4nsad bandbredd",
          "Enklicksinstallerare",
          "8 offshore-platser",
          "Litespeed-teknologi",
          "Plesk-kontrollpanel",
          "24/7 professionellt st\xF6d",
          "Bitcoin accepteras",
          "30 dagars pengarna-tillbaka"
        ]
      }
    },
    Features: {
      title: 'Premium offshore-infrastruktur. Kompromissl\xF6s <span class="text-[#89d957]">integritet.</span>',
      subtitle: "P\xE5 Krakenhosting.io tillhandah\xE5ller vi h\xF6gpresterande offshore-hostingl\xF6sningar utformade f\xF6r de som kr\xE4ver fullst\xE4ndig datasuver\xE4nitet. V\xE5r infrastruktur kombinerar st\xE5lh\xE4rdad s\xE4kerhet med oslagbar upptid, och s\xE4kerst\xE4ller att dina digitala tillg\xE5ngar f\xF6rblir skyddade, privata och alltid online. Upplev serviceniv\xE5n ditt f\xF6retag f\xF6rtj\xE4nar.",
      uptime: {
        title: "99.99% upptid",
        description: "Vi \xE4r s\xE5 confidentsa i v\xE5r infrastruktur att vi garanterar 99.99% upptid."
      },
      security_updates_large: {
        title: "S\xE4kerhet och uppdateringar",
        description: "Vi hanterar s\xE4kerheten f\xF6r dina webbplatser. Vi uppdaterar automatiskt dina instanser och deras till\xE4gg till den senaste versionen och patchar mot vanliga s\xE4kerhetsproblem."
      },
      bandwidth: {
        title: "Obegr\xE4nsad bandbredd",
        description: "Det finns inga gr\xE4nser p\xE5 m\xE4ngden trafik din hosting webbplats eller app kan ta emot. Obegr\xE4nsad trafik \xE4r gratis och g\xE4ller b\xE5de inkommande och utg\xE5ende data."
      },
      backups: {
        title: "Gratis backups",
        description: "Alla v\xE5ra delade hosting-kontobackups bearbetas dagligen. Vi beh\xE5ller flera \xE5terst\xE4llningspunkter."
      },
      ssl: {
        title: "Gratis SSL-certifikat",
        description: "Vi tillhandah\xE5ller ett gratis 'Let's Encrypt' SSL-certifikat, som omedelbart f\xF6rb\xE4ttrar SEO med Google."
      },
      security_updates_small: {
        title: "S\xE4kerhet och uppdateringar",
        description: "Vi uppdaterar automatiskt dina instanser och deras till\xE4gg till den senaste versionen och patchar mot vanliga s\xE4kerhetsproblem."
      },
      money_back: {
        title: "Pengarna-tillbaka-garanti",
        description: "Om det inte \xE4r r\xE4tt f\xF6r dig, f\xE5 en fullst\xE4ndig \xE5terbetalning inom 30 dagar."
      },
      plesk: {
        title: "Drivs av Plesk",
        description: "Den mest popul\xE4ra och kraftfulla webbhosting-kontrollpanelen f\xF6r Windows och Linux"
      },
      storage: {
        title: "Blixtrande snabb lagring",
        description: "Din delade serverplan \xE4r hostad p\xE5 v\xE5ra Nvme SSD-lagringar som levererar p\xE5litlig datalagring."
      },
      monitoring: {
        title: "Proaktiv \xF6vervakning",
        description: "Vi \xF6vervakar din server 24/7 och kommer att svara omedelbart p\xE5 vad du \xE4n beh\xF6ver."
      }
    },
    Support: {
      title: 'De flesta leverant\xF6rer viker sig i det \xF6gonblick de f\xE5r ett klagom\xE5l. <span class="text-[#7c37eb]">Vi g\xF6r det inte.</span>',
      description: 'P\xE5 Krakenhosting.io har vi byggt v\xE5r infrastruktur i djupet, l\xE5ngt bortom r\xE4ckh\xE5ll f\xF6r de som vill st\xE4nga ner dig.<br/><br/><span class="text-[#7c37eb]">N\xE4r vi s\xE4ger 100% upptid menar vi inte bara teknisk stabilitet \u2013 vi menar operativt motst\xE5nd.</span>',
      benefits: [
        "<strong>Klagom\xE5lsresistent:</strong><br/>Oavsett om det \xE4r ogrundade r\xE4ttsliga hot eller aggressiva avl\xE4gsnande meddelanden, f\xF6rblir din webbplats exakt",
        "<strong>D\xE4r den h\xF6r hemma: Online.</strong><br/>Full suver\xE4nitet: Dina data \xE4r hostade i jurisdiktioner som prioriterar din integritet framf\xF6r deras pappersarbete.",
        "<strong>Kraken-f\xF6rsvaret:</strong><br/>Vi svarar inte p\xE5 robotar, och vi \xE4r inte r\xE4dda f\xF6r bruset. Vi svarar p\xE5 dig."
      ],
      migration_title: 'Migrera till <span class="text-[#7c37eb]">Krakenhosting.io</span> idag',
      migration_description: "Din webbplats kan nu flyttas gratis till Krakenhosting. Allt som \xE4r associerat med din webbplats replikeras, installeras om och konfigureras om p\xE5 din nya server.",
      cta_button: "V\xE4lj en plan >",
      guarantee: "30 dagars pengarna-tillbaka-garanti"
    },
    DetailedFeatures: {
      migration: {
        title: "Gratis migreringstj\xE4nster",
        description: "Din webbplats kan nu flyttas gratis till Kraken Hosting. Du kommer att f\xE5 individualiserad service fr\xE5n v\xE5r personal. Med minsta m\xF6jliga st\xF6rning p\xE5 din webbplats och e-posttj\xE4nster kopieras allt som \xE4r associerat med din webbplats perfekt, installeras om och konfigureras om p\xE5 din nya server.",
        bubble_text: "Wow det var enkelt..."
      },
      support: {
        title: "24/7 live-support",
        description: "K\xE4mpar du? V\xE5ra hosting-proffs finns tillg\xE4ngliga f\xF6r att hj\xE4lpa dig via live-chatt. Oavsett om det \xE4r f\xF6rsta g\xE5ngen du st\xE4ller in eller om ett problem beh\xF6ver l\xF6sas, kan vi hj\xE4lpa med alla delade hosting-krav som kan uppst\xE5. Kontakta oss nu och l\xE5t oss g\xF6ra webbhosting-processen enkel!"
      }
    },
    Vision: {
      title: '<span class="text-[#89d957]">Sl\xE4pp loss din vision.</span> Vi sk\xF6ter resten.',
      description: "Vi vet att s\xE4kerhet och integritet \xE4r viktigt f\xF6r dig. Det \xE4r d\xE4rf\xF6r Kraken Hosting har t\xE4nkt p\xE5 absolut allt, s\xE5 att du, v\xE5r kund, kan fokusera p\xE5 det du g\xF6r b\xE4st: din vision, dina f\xF6rs\xE4ljningar, ditt budskap. L\xE5t oss ta hand om din webbplats, webbhosting och allt d\xE4remellan."
    },
    FAQ: {
      title: 'Vanliga fr\xE5gor om <span class="text-[#bff747]">offshore-hosting</span>',
      questions: [
        {
          question: "Var finns de offshore-servrarna fysiskt?",
          answer: "V\xE5ra servrar finns i toppmoderna datacenter i Tyskland, vilket s\xE4kerst\xE4ller utm\xE4rkt anslutning och l\xE5g latens f\xF6r anv\xE4ndare \xF6ver hela Europa och bortom."
        },
        {
          question: "Vilken kontrollpanel anv\xE4nder krakenhosting.io?",
          answer: "Vi anv\xE4nder cPanel, branschstandarden f\xF6r kontrollpaneler, som ger ett anv\xE4ndarv\xE4nligt gr\xE4nssnitt f\xF6r att hantera dina webbplatser, e-postmeddelanden, databaser och filer."
        },
        {
          question: "Vilka verktyg eller programvara kan jag anv\xE4nda f\xF6r att bygga min webbplats?",
          answer: "Du kan anv\xE4nda ett brett utbud av verktyg inklusive WordPress, Joomla, Drupal och andra CMS-plattformar. Vi erbjuder ocks\xE5 en webbplatsbyggare f\xF6r enkel drag-and-drop-webbplatsskapelse."
        },
        {
          question: "Inkluderar ni SSL-certifikat i alla era offshore-hostingplaner?",
          answer: "Ja, vi inkluderar gratis Let's Encrypt SSL-certifikat med alla v\xE5ra delade hostingplaner f\xF6r att s\xE4kerst\xE4lla att din webbplats \xE4r s\xE4ker och betrodd av bes\xF6kare."
        },
        {
          question: "Kan jag uppgradera till en kraftfullare hostingplan senare?",
          answer: "Absolut! Du kan enkelt uppgradera din plan n\xE4r som helst via din kundzon n\xE4r din webbplats v\xE4xer och kr\xE4ver mer resurser."
        },
        {
          question: "Vad \xE4r offshore hosting?",
          answer: "Offshore hosting \xE4r en webbhostingtj\xE4nst d\xE4r flera webbplatser fungerar som 'hyresg\xE4ster' p\xE5 en enda server bel\xE4gen i en jurisdiktion med f\xF6rdelaktiga integritetslagar."
        },
        {
          question: "Varf\xF6r ska jag b\xF6rja med offshore hosting?",
          answer: "Offshore hosting \xE4r kostnadseffektivt och ger f\xF6rb\xE4ttrad integritet och s\xE4kerhet, vilket g\xF6r det till den perfekta ing\xE5ngspunkten f\xF6r de som v\xE4rderar anonymitet."
        },
        {
          question: "Vad delas exakt i offshore webbhosting?",
          answer: "I offshore delad hosting delas serverresurser som CPU, RAM och diskutrymme, men din dataintegritet f\xF6rblir v\xE5r h\xF6gsta prioritet."
        },
        {
          question: "Hur kan jag k\xF6pa en dom\xE4n anonymt?",
          answer: "Du kan registrera en dom\xE4n anonymt genom v\xE5r tj\xE4nst med kryptovalutabetalningsmetoder, vilket s\xE4kerst\xE4ller att din identitet f\xF6rblir privat."
        },
        {
          question: "Kan jag f\xE5 ett professionellt f\xF6retags-e-postkonto med en webbhostingplan?",
          answer: "Ja, alla v\xE5ra delade hostingplaner l\xE5ter dig skapa professionella e-postadresser med ditt dom\xE4nnamn."
        },
        {
          question: "Hur mycket trafik kan offshore-hosting hantera?",
          answer: "V\xE5ra offshore-hostingplaner \xE4r optimerade f\xF6r att hantera betydande trafik f\xF6r sm\xE5 till medelstora webbplatser. F\xF6r webbplatser med h\xF6g trafik rekommenderar vi v\xE5ra VPS-planer."
        }
      ]
    },
    AppDeployment: {
      title: "Virtuell privat server med snabb OS- och app-distribution",
      description: "Installera ditt f\xF6redragna operativsystem, f\xF6rkonfigurerade appar eller kontrollpaneler, eller ladda upp din egen ISO f\xF6r fullst\xE4ndig flexibilitet med bara n\xE5gra klick.",
      tabs: {
        applications: "Applikationer"
      },
      applications: [
        "Laravel",
        "Woo Commerce",
        "Docker",
        "N8N",
        "VS Code",
        "Git Lab",
        "Wordpress",
        "WordPress"
      ]
    }
  }
};

// translations/aup/en.json
var en_default4 = {
  AUP: {
    title: "Acceptable Use Policy (AUP)",
    revised: "Revised: 12.12.2025",
    sections: {
      "1": {
        title: "1. General Principles",
        content: "KrakenHosting supports freedom of information, privacy, and uncensored hosting. This freedom must not be used to violate universally recognized laws or disrupt network stability. All Services must be used responsibly, ethically, and legally, according to this AUP."
      },
      "2": {
        title: "2. Strictly Prohibited Content & Activities",
        content: "The following are zero-tolerance offences and will lead to immediate suspension or termination without refund:",
        list: [
          {
            title: "Illegal Content:",
            description: "Child sexual abuse material (CSAM), human-trafficking content, or anything that violates universally prohibited international standards."
          },
          {
            title: "Malware & Cyber-crime:",
            description: "Hosting or distributing malware, trojans, ransomware, botnets, C&C servers, phishing pages, credential-harvesting tools, or conducting unauthorized network scanning."
          },
          {
            title: "Fraud & Financial Crime:",
            description: "Credit-card fraud shops, fake banking portals, crypto-scam sites, \u201Cmoney-mule\u201D networks, or deceptive investment platforms."
          },
          {
            title: "Spam & Mass-messaging Abuse:",
            description: "Sending unsolicited bulk e-mail, operating mailers without verifiable opt-in records, or hosting \u201Cspamvertised\u201D domains."
          },
          {
            title: "Network Attacks:",
            description: "Launching or facilitating DDoS attacks, hosting booters/stressers, or interfering with KrakenHosting infrastructure or upstream networks."
          }
        ]
      },
      "3": {
        title: "3. High-Risk / Grey-Area Content",
        content: "We accept content that many providers reject (adult, IPTV, crypto, proxies, torrents, file-hosting, etc.) provided you:",
        list: [
          "Do not violate the criminal laws of the server\u2019s jurisdiction;",
          "Do not endanger network stability;",
          "Do not distribute clearly illegal copyrighted material."
        ],
        footer: "We do not pre-screen content, but we reserve the right to act if your operations threaten service integrity."
      },
      "4": {
        title: "4. Copyright & Abuse Handling",
        content: "KrakenHosting is an offshore provider. Foreign copyright demands are not automatically enforceable. Valid complaints grounded in the hosting jurisdiction's laws may be forwarded to you for response. Repeated, serious abuse that jeopardizes our infrastructure may still result in suspension or termination. We are not a mediator in copyright disputes."
      },
      "5": {
        title: "5. Security Requirements",
        content: "You must:",
        list: [
          "Use strong passwords / keys and enable 2-factor authentication where offered;",
          "Keep all software patched and fire-walled;",
          "Prevent unauthorized access to your systems."
        ],
        footer: "Breaches caused by your negligence are your responsibility."
      },
      "6": {
        title: "6. Resource-Use Policy",
        content: "Excessive CPU, RAM, disk-I/O, or network utilisation that disrupts other clients may lead to throttling or suspension. Crypto-mining is prohibited on shared hosting; it is allowed on dedicated/VPS only if explicitly permitted in your plan description. We will attempt to notify you before taking corrective action."
      },
      "7": {
        title: "7. Network Integrity",
        content: "You may not forge packets, spoof IPs, conduct port-scanning from our network, or bypass our monitoring or security systems. Any activity that causes our upstream providers to null-route traffic may result in immediate suspension."
      },
      "8": {
        title: "8. Law-Enforcement Requests",
        content: "We comply only with legally valid requests issued under the laws of the server\u2019s jurisdiction. We do not respond to foreign legal demands. We protect customer privacy but will cooperate when presented with enforceable local court orders related to universally recognized crimes."
      },
      "9": {
        title: "9. Customer Responsibility",
        content: "You are solely responsible for the legality of your content, the actions of your end-users, and responding to any abuse notices we forward. Failure to resolve serious issues may lead to suspension or termination."
      },
      "10": {
        title: "10. Consequences of Violations",
        content: "Depending on severity we may:",
        list: [
          "Issue a written warning;",
          "Temporarily suspend the service;",
          "Permanently terminate the account without refund;",
          "Refuse future orders."
        ],
        footer: "No refunds are issued for accounts terminated due to AUP breaches."
      },
      "11": {
        title: "11. Changes to this AUP",
        content: "We may update this policy at any time; the revised version takes effect immediately upon publication on our website. Continued use of the Services constitutes acceptance of the updated AUP."
      },
      "12": {
        title: "12. Contact & Abuse Reports",
        content: "Questions or abuse reports, please contact:"
      }
    }
  }
};

// translations/aup/sv.json
var sv_default4 = {
  AUP: {
    title: "Policy f\xF6r acceptabel anv\xE4ndning (AUP)",
    reviderad: "Reviderad: 12.12.2025",
    sections: {
      "1": {
        title: "1. Allm\xE4nna principer",
        content: "KrakenHosting st\xF6der fri informationsspridning, integritet och ocensurerad hosting. Denna frihet f\xE5r inte anv\xE4ndas f\xF6r att kr\xE4nka allm\xE4nt erk\xE4nda lagar eller st\xF6ra n\xE4tverksstabilitet. Alla Tj\xE4nster m\xE5ste anv\xE4ndas ansvarsfullt, etiskt och lagligt, i enlighet med denna AUP."
      },
      "2": {
        title: "2. Strikt f\xF6rbjudet inneh\xE5ll och aktiviteter",
        content: "F\xF6ljande \xE4r nolltoleransbrott och kommer att leda till omedelbar suspension eller upps\xE4gning utan \xE5terbetalning:",
        list: [
          {
            title: "Olagligt inneh\xE5ll:",
            description: "Sexuellt utnyttjande av barn (CSAM), m\xE4nniskohandel eller n\xE5got som kr\xE4nker allm\xE4nt f\xF6rbjudna internationella standarder."
          },
          {
            title: "Skadlig programvara och cyberbrott:",
            description: "V\xE4rd f\xF6r eller distribution av skadlig programvara, trojaner, utpressningsprogram, botn\xE4t, C&C-servrar, phishing-sidor, verktyg f\xF6r att sk\xF6rda inloggningsuppgifter eller obeh\xF6rig n\xE4tverksskanning."
          },
          {
            title: "Bedr\xE4geri och finansbrott:",
            description: 'Bedr\xE4gerishoppar med kreditkort, falska bankportaler, kryptobedr\xE4gerier, "pengar-mula"-n\xE4tverk eller vilseledande investeringsplattformar.'
          },
          {
            title: "Skr\xE4ppost och massmeddelande-missbruk:",
            description: 'Skicka oombedda massmejl, driva mailers utan verifierbara opt-in-register eller vara v\xE4rd f\xF6r "spamvertiserade" dom\xE4ner.'
          },
          {
            title: "N\xE4tverksattacker:",
            description: "Starta eller underl\xE4tta DDoS-attacker, vara v\xE4rd f\xF6r booters/stressers eller st\xF6ra KrakenHostings infrastruktur eller uppstr\xF6msn\xE4tverk."
          }
        ]
      },
      "3": {
        title: "3. H\xF6grisk-/gr\xE5zonsinneh\xE5ll",
        content: "Vi accepterar inneh\xE5ll som m\xE5nga leverant\xF6rer avvisar (vuxet, IPTV, krypto, proxies, torrents, filhosting, etc.) f\xF6rutsatt att du:",
        list: [
          "Inte kr\xE4nker den strafflag som g\xE4ller i serverns jurisdiktion;",
          "Inte \xE4ventyrar n\xE4tverksstabilitet;",
          "Inte distribuerar tydligt olagligt upphovsr\xE4ttsskyddat material."
        ],
        footer: "Vi f\xF6rhandsgranskar inte inneh\xE5ll, men vi f\xF6rbeh\xE5ller oss r\xE4tten att agera om dina operationer hotar tj\xE4nstens integritet."
      },
      "4": {
        title: "4. Copyright- och missbrukshantering",
        content: "KrakenHosting \xE4r en offshore-leverant\xF6r. Utl\xE4ndska copyright-krav verkst\xE4lls inte automatiskt. Giltiga klagom\xE5l grundade i v\xE4rdlandets lagar kan vidarebefordras till dig f\xF6r svar. Upprepade, allvarliga missbruk som \xE4ventyrar v\xE5r infrastruktur kan fortfarande leda till suspension eller upps\xE4gning. Vi \xE4r inte medlare i copyright-tvister."
      },
      "5": {
        title: "5. S\xE4kerhetskrav",
        content: "Du m\xE5ste:",
        list: [
          "Anv\xE4nda starka l\xF6senord/nycklar och aktivera tv\xE5faktorsautentisering d\xE4r det erbjuds;",
          "H\xE5lla all programvara patchad och brandv\xE4ggsskyddad;",
          "F\xF6rhindra obeh\xF6rig \xE5tkomst till dina system."
        ],
        footer: "Intr\xE5ng orsakade av din oaktsamhet \xE4r ditt ansvar."
      },
      "6": {
        title: "6. Resursanv\xE4ndningspolicy",
        content: "Excessiv CPU, RAM, disk-I/O eller n\xE4tverksanv\xE4ndning som st\xF6r andra kunder kan leda till throttling eller suspension. Krypto-gruvdrift \xE4r f\xF6rbjuden p\xE5 delad hosting; det \xE4r till\xE5tet p\xE5 dedikerad/VPS endast om det uttryckligen till\xE5ts i din planbeskrivning. Vi kommer att f\xF6rs\xF6ka meddela dig innan vi vidtar korrigerande \xE5tg\xE4rder."
      },
      "7": {
        title: "7. N\xE4tverksintegritet",
        content: "Du f\xE5r inte f\xF6rfalska paket, spoofa IP-adresser, genomf\xF6ra portskanning fr\xE5n v\xE5rt n\xE4tverk eller kringg\xE5 v\xE5ra \xF6vervaknings- eller s\xE4kerhetssystem. Varje aktivitet som g\xF6r att v\xE5ra uppstr\xF6msleverant\xF6rer null-routar trafik kan leda till omedelbar suspension."
      },
      "8": {
        title: "8. Brottsbek\xE4mpande beg\xE4randen",
        content: "Vi f\xF6ljer endast giltiga beg\xE4randen utf\xE4rdade under lagarna i serverns jurisdiktion. Vi svarar inte p\xE5 utl\xE4ndska r\xE4ttsliga krav. Vi skyddar kundintegriteten men kommer att samarbeta n\xE4r vi presenteras med verkst\xE4llbara lokala domstolsorder relaterade till allm\xE4nt erk\xE4nda brott."
      },
      "9": {
        title: "9. Kundansvar",
        content: "Du \xE4r ensamt ansvarig f\xF6r lagligheten i ditt inneh\xE5ll, dina slutanv\xE4ndares handlingar och f\xF6r att svara p\xE5 eventuella missbruksmeddelanden vi vidarebefordrar. Underl\xE5tenhet att l\xF6sa allvarliga problem kan leda till suspension eller upps\xE4gning."
      },
      "10": {
        title: "10. Konsekvenser av \xF6vertr\xE4delser",
        content: "Beroende p\xE5 allvarlighetsgrad kan vi:",
        list: [
          "Utf\xE4rda en skriftlig varning;",
          "Tempor\xE4rt suspendera tj\xE4nsten;",
          "Permanent avsluta konton utan \xE5terbetalning;",
          "Neka framtida best\xE4llningar."
        ],
        footer: "Inga \xE5terbetalningar utf\xE4rdas f\xF6r konton som avslutas p\xE5 grund av AUP-\xF6vertr\xE4delser."
      },
      "11": {
        title: "11. \xC4ndringar av denna AUP",
        content: "Vi kan uppdatera denna policy n\xE4r som helst; den reviderade versionen tr\xE4der i kraft omedelbart vid publicering p\xE5 v\xE5r webbplats. Fortsatt anv\xE4ndning av Tj\xE4nsterna utg\xF6r godk\xE4nnande av den uppdaterade AUP."
      },
      "12": {
        title: "12. Kontakt och missbruksrapporter",
        content: "Fr\xE5gor eller missbruksrapporter, v\xE4nligen kontakta:"
      }
    }
  }
};

// translations/client-area/en.json
var en_default5 = {
  title: "Client Area"
};

// translations/client-area/sv.json
var sv_default5 = {
  title: "Kundzon"
};

// translations/contact/en.json
var en_default6 = {
  Metadata: {
    title: "Contact Us | Kraken Hosting",
    description: "Get in touch with Kraken Hosting support team. We are available 24/7/365 to assist you."
  },
  Hero: {
    title: 'Get in <span class="text-[#bff747]">Touch</span>',
    subtitle: "We are here to help you 24/7/365. Reach out to us via any of the channels below."
  },
  Info: {
    email_title: "Email Us",
    email_desc: "For general inquiries and support",
    live_chat_title: "Live Chat",
    live_chat_desc: "Chat with our support team instantly for quick answers",
    ticket_title: "Support Ticket",
    ticket_desc: "Open a ticket for technical assistance from Client Area",
    live_chat_button: "Start Chat",
    ticket_button: "Open Ticket"
  },
  Form: {
    title: "Send us a Message",
    response_time: "We usually respond within 24 hours.",
    name_label: "Your Name",
    name_placeholder: "John Doe",
    email_label: "Email Address",
    email_placeholder: "john@example.com",
    subject_label: "Subject",
    subject_placeholder: "How can we help?",
    message_label: "Message",
    message_placeholder: "Tell us more about your inquiry...",
    submit_button: "Send Message"
  }
};

// translations/contact/sv.json
var sv_default6 = {
  Metadata: {
    title: "Kontakta oss | Kraken Hosting",
    description: "Kontakta Kraken Hostings supportteam. Vi \xE4r tillg\xE4ngliga 24/7/365 f\xF6r att hj\xE4lpa dig."
  },
  Hero: {
    title: 'Ta <span class="text-[#bff747]">kontakt</span>',
    subtitle: "Vi \xE4r h\xE4r f\xF6r att hj\xE4lpa dig 24/7/365. Kontakta oss via n\xE5gon av kanalerna nedan."
  },
  Info: {
    email_title: "Skicka e-post",
    email_desc: "F\xF6r allm\xE4nna fr\xE5gor och support",
    live_chat_title: "Live-chatt",
    live_chat_desc: "Chatta med v\xE5rt supportteam direkt f\xF6r snabba svar",
    ticket_title: "Supportticket",
    ticket_desc: "\xD6ppna en ticket f\xF6r teknisk assistans fr\xE5n Kundzonen",
    live_chat_button: "Starta chatt",
    ticket_button: "\xD6ppna ticket"
  },
  Form: {
    title: "Skicka ett meddelande",
    response_time: "Vi svarar vanligtvis inom 24 timmar.",
    name_label: "Ditt namn",
    name_placeholder: "John Doe",
    email_label: "E-postadress",
    email_placeholder: "john@example.com",
    subject_label: "\xC4mne",
    subject_placeholder: "Hur kan vi hj\xE4lpa?",
    message_label: "Meddelande",
    message_placeholder: "Ber\xE4tta mer om din f\xF6rfr\xE5gan...",
    submit_button: "Skicka meddelande"
  }
};

// translations/copyright/en.json
var en_default7 = {
  Copyright: {
    title: "Copyright & Disclaimer",
    revised: "Revised: 12.12.2025",
    overview: {
      title: "Overview",
      content: "This Copyright & Disclaimer Policy (\u201CPolicy\u201D) applies to all content, services, and materials provided through KrakenHosting (\u201Cwe\u201D, \u201Cus\u201D, \u201Cour\u201D). By accessing or using our website or Services, you (\u201CUser\u201D, \u201CCustomer\u201D, \u201CClient\u201D) agree to this Policy, which forms an integral part of our Terms & Conditions."
    },
    sections: {
      "1": {
        title: "1. Ownership of Website Content",
        content: "All textual content, graphics, logos, icons, design elements, interface components, images, software, and all other materials displayed on or accessible through krakenhosting.io are the exclusive property of KrakenHosting or its licensors, unless explicitly stated otherwise. All rights are reserved. No content may be copied, reproduced, modified, distributed, or used for commercial purposes without prior written permission from KrakenHosting."
      },
      "2": {
        title: "2. Customer-Hosted Content",
        content: "KrakenHosting does not claim ownership over any data or content uploaded, stored, or transmitted by customers on our servers. Customers are solely responsible for ensuring they have the legal rights to host their data, any copyright, trademark, or intellectual property issues related to their content, and responding to complaints or claims forwarded by us. KrakenHosting does not monitor, verify, or moderate customer-hosted content."
      },
      "3": {
        title: "3. Copyright Complaints (Offshore / Multi-Jurisdiction Notice Handling)",
        content: "KrakenHosting operates servers across multiple jurisdictions, many of which do not recognize foreign copyright takedown systems. Accordingly:",
        list: [
          "KrakenHosting does not automatically act on foreign copyright requests.",
          "Notices that are not legally binding under the applicable hosting jurisdiction may be ignored or forwarded to the customer for optional review.",
          "Only valid and enforceable complaints issued under the laws of the server's operating jurisdiction may result in required action.",
          "KrakenHosting is not a mediator in copyright disputes and bears no responsibility for resolving such matters."
        ],
        footer: "If a complaint threatens network stability, legal compliance in the hosting jurisdiction, or operational integrity, we may take appropriate measures, including suspension or termination of service."
      },
      "4": {
        title: "4. No Legal Advice",
        content: "All content provided on krakenhosting.io\u2014including text, documentation, articles, FAQs, and guides\u2014is offered for general information purposes only. KrakenHosting does not provide legal advice, compliance guarantees, or guidance regarding copyright or intellectual property law. Users should consult qualified legal professionals for any legal matters related to their hosted content or activities."
      },
      "5": {
        title: "5. Accuracy of Information & Liability Disclaimer",
        content: "While we strive to provide accurate and current information, KrakenHosting makes no representations or warranties regarding accuracy, completeness, reliability, suitability, or availability. Information, products, or services on our website may change at any time without notice. KrakenHosting is not liable for errors or omissions, outdated content, misinterpretations, losses incurred from reliance on website information, or third-party content or external links. All use of information provided on our website is at the user\u2019s own risk."
      },
      "6": {
        title: "6. Trademarks & Third-Party Rights",
        content: "All trademarks, service marks, logos, and brand names displayed on krakenhosting.io are the property of KrakenHosting or their respective owners. Use of any KrakenHosting trademarks without explicit permission is strictly prohibited. Mention of third-party products or entities does not imply endorsement."
      },
      "7": {
        title: "7. Customer Indemnification",
        content: "By using our Services, you agree to indemnify and hold KrakenHosting harmless from any copyright claims, trademark disputes, intellectual property challenges, legal or regulatory actions, or damages, losses, or liabilities arising from your hosted content. This applies regardless of jurisdiction."
      },
      "8": {
        title: "8. Relationship to Terms & Conditions",
        content: "This Policy is a core component of the KrakenHosting legal framework and must be read together with Terms & Conditions, Privacy Policy, and Acceptable Use Policy (AUP). In case of conflict, the Terms & Conditions shall prevail."
      },
      "9": {
        title: "9. Modifications to This Policy",
        content: "KrakenHosting may update or modify this Policy at any time. All changes become effective immediately upon publication. Continued use of the website or Services constitutes acceptance of the revised Policy."
      },
      "10": {
        title: "10. Contact",
        content: "For questions or notices related to this Policy, please contact:"
      }
    }
  }
};

// translations/copyright/sv.json
var sv_default7 = {
  Copyright: {
    title: "Copyright och ansvarsfriskrivning",
    revised: "Reviderad: 12.12.2025",
    overview: {
      title: "\xD6versikt",
      content: 'Denna copyright- och ansvarsfriskrivningspolicy ("Policy") g\xE4ller allt inneh\xE5ll, tj\xE4nster och material som tillhandah\xE5lls genom KrakenHosting ("vi", "oss", "v\xE5r"). Genom att f\xE5 tillg\xE5ng till eller anv\xE4nda v\xE5r webbplats eller Tj\xE4nster godk\xE4nner du ("Anv\xE4ndare", "Kund", "Klient") denna Policy, som utg\xF6r en integrerad del av v\xE5ra Allm\xE4nna villkor.'
    },
    sections: {
      "1": {
        title: "1. \xC4gande av webbplatsinneh\xE5ll",
        content: "Allt textinneh\xE5ll, grafik, logotyper, ikoner, designelement, gr\xE4nssnittskomponenter, bilder, programvara och allt annat material som visas p\xE5 eller g\xF6rs tillg\xE4ngligt via krakenhosting.io \xE4r den exklusiva egendomen hos KrakenHosting eller dess licensgivare, om inte annat uttryckligen anges. Alla r\xE4ttigheter \xE4r reserverade. Inget inneh\xE5ll f\xE5r kopieras, reproduceras, modifieras, distribueras eller anv\xE4ndas f\xF6r kommersiella syften utan f\xF6reg\xE5ende skriftligt tillst\xE5nd fr\xE5n KrakenHosting."
      },
      "2": {
        title: "2. Kundv\xE4rdat inneh\xE5ll",
        content: "KrakenHosting g\xF6r inte anspr\xE5k p\xE5 \xE4gande av n\xE5gra data eller inneh\xE5ll som kunder laddar upp, lagrar eller \xF6verf\xF6r p\xE5 v\xE5ra servrar. Kunder \xE4r ensamt ansvariga f\xF6r att s\xE4kerst\xE4lla att de har lagliga r\xE4ttigheter att vara v\xE4rd f\xF6r sina data, eventuella upphovsr\xE4tts-, varum\xE4rkes- eller immateriella fr\xE5gor relaterat till sitt inneh\xE5ll, och f\xF6r att svara p\xE5 klagom\xE5l eller anspr\xE5k som vi vidarebefordrar. KrakenHosting \xF6vervakar, verifierar eller modererar inte kundv\xE4rt inneh\xE5ll."
      },
      "3": {
        title: "3. Copyright-klagom\xE5l (Offshore-/multijurisdiktionshantering)",
        content: "KrakenHosting driver servrar \xF6ver flera jurisdiktioner, varav m\xE5nga inte erk\xE4nner utl\xE4ndska copyright-system. F\xF6ljaktligen:",
        list: [
          "KrakenHosting agerar inte automatiskt p\xE5 utl\xE4ndska copyright-beg\xE4randen.",
          "Meddelanden som inte \xE4r r\xE4ttsligt bindande under det till\xE4mpliga v\xE4rdlandets lagstiftning kan ignoreras eller vidarebefordras till kunden f\xF6r frivillig granskning.",
          "Endast giltiga och verkst\xE4llbara klagom\xE5l utf\xE4rdade under lagarna i serverns verksamhetsland kan leda till erforderlig \xE5tg\xE4rd.",
          "KrakenHosting \xE4r inte medlare i copyright-tvister och har inget ansvar f\xF6r att l\xF6sa s\xE5dana fr\xE5gor."
        ],
        footer: "Om ett klagom\xE5l hotar n\xE4tverksstabilitet, r\xE4ttslig efterlevnad i v\xE4rdlandet eller operativ integritet, kan vi vidta l\xE4mpliga \xE5tg\xE4rder, inklusive suspension eller upps\xE4gning av tj\xE4nst."
      },
      "4": {
        title: "4. Inget juridiskt r\xE5d",
        content: "Allt inneh\xE5ll som tillhandah\xE5lls p\xE5 krakenhosting.io \u2014 inklusive text, dokumentation, artiklar, FAQ:er och guider \u2014 erbjuds endast f\xF6r allm\xE4nna informationssyften. KrakenHosting tillhandah\xE5ller inte juridiska r\xE5d, efterlevnadsgarantier eller v\xE4gledning ang\xE5ende upphovsr\xE4tt eller immateriell lagstiftning. Anv\xE4ndare b\xF6r konsultera kvalificerade juridiska professionella f\xF6r eventuella juridiska fr\xE5gor relaterat till sitt v\xE4rdinneh\xE5ll eller sina aktiviteter."
      },
      "5": {
        title: "5. Riktighet i information och ansvarsfriskrivning",
        content: "Vi str\xE4var efter att tillhandah\xE5lla korrekt och aktuell information, men KrakenHosting g\xF6r inga representationer eller garantier r\xF6rande riktighet, fullst\xE4ndighet, tillf\xF6rlitlighet, l\xE4mplighet eller tillg\xE4nglighet. Information, produkter eller tj\xE4nster p\xE5 v\xE5r webbplats kan \xE4ndras n\xE4r som helst utan f\xF6revarning. KrakenHosting \xE4r inte ansvarigt f\xF6r fel eller utel\xE4mnanden, f\xF6r\xE5ldrat inneh\xE5ll, missf\xF6rst\xE5nd, f\xF6rluster som uppst\xE5r till f\xF6ljd av beroende p\xE5 webbplatsinformation, eller tredje parts inneh\xE5ll eller externa l\xE4nkar. All anv\xE4ndning av information som tillhandah\xE5lls p\xE5 v\xE5r webbplats sker p\xE5 anv\xE4ndarens egen risk."
      },
      "6": {
        title: "6. Varum\xE4rken och tredje parts r\xE4ttigheter",
        content: "Alla varum\xE4rken, tj\xE4nstem\xE4rken, logotyper och varunamn som visas p\xE5 krakenhosting.io tillh\xF6r KrakenHosting eller respektive \xE4gare. Anv\xE4ndning av KrakenHosting-varum\xE4rken utan uttryckligt tillst\xE5nd \xE4r str\xE4ng f\xF6rbjudet. Omn\xE4mnande av tredje parts produkter eller enheter implicerar inte n\xE5got godk\xE4nnande."
      },
      "7": {
        title: "7. Kunders\xE4ttning",
        content: "Genom att anv\xE4nda v\xE5ra Tj\xE4nster godk\xE4nner du att h\xE5lla KrakenHosting skadesl\xF6s fr\xE5n eventuella copyright-anspr\xE5k, varum\xE4rkesdispyer, immateriella utmaningar, r\xE4ttsliga eller regulatoriska \xE5tg\xE4rder, eller skador, f\xF6rluster eller ansvar som uppst\xE5r till f\xF6ljd av ditt v\xE4rdinneh\xE5ll. Detta g\xE4ller oavsett jurisdiktion."
      },
      "8": {
        title: "8. F\xF6rh\xE5llande till Allm\xE4nna villkor",
        content: "Denna Policy \xE4r en k\xE4rnkomponent i KrakenHostings r\xE4ttsliga ramverk och m\xE5ste l\xE4sas tillsammans med Allm\xE4nna villkor, Integritetspolicy och Policy f\xF6r acceptabel anv\xE4ndning (AUP). Vid konflikt ska Allm\xE4nna villkor ha f\xF6retr\xE4de."
      },
      "9": {
        title: "9. \xC4ndringar av denna Policy",
        content: "KrakenHosting kan uppdatera eller modifiera denna Policy n\xE4r som helst. Alla \xE4ndringar tr\xE4der i kraft omedelbart vid publicering. Fortsatt anv\xE4ndning av webbplatsen eller Tj\xE4nsterna utg\xF6r godk\xE4nnande av den reviderade Policyn."
      },
      "10": {
        title: "10. Kontakt",
        content: "F\xF6r fr\xE5gor eller meddelanden relaterade till denna Policy, v\xE4nligen kontakta:"
      }
    }
  }
};

// translations/dedicated/en.json
var en_default8 = {
  DedicatedMetadata: {
    title: "Dedicated Server Hosting | Kraken Hosting",
    description: "High-performance dedicated server hosting with full root access, enterprise-grade hardware, and 24/7 support. Perfect for demanding applications and high-traffic websites."
  },
  DedicatedHero: {
    title: 'Enterprise <span class="text-[#89d957]">Dedicated Servers</span>',
    subtitle: "Experience unmatched performance with bare-metal dedicated servers. Full root access, enterprise-grade hardware, and complete isolation for your most demanding workloads.",
    features: [
      "100% Dedicated Resources",
      "Full Root Access",
      "DDoS Protection Included",
      "24/7 Expert Support"
    ],
    starting_at: "Starting at",
    price: "\u20AC99.00",
    period: "/mo*",
    cta_button: "View plans",
    bottom_features: {
      uptime: "99.99% Uptime SLA",
      ddos: "Free DDoS Protection",
      managed: "Fully Managed Options"
    },
    regions_title: "Available Regions",
    regions: {
      europe: "Europe",
      north_america: "North America",
      asia: "Asia",
      south_america: "South America",
      africa: "Africa",
      middle_east: "Middle East",
      oceania: "Oceania"
    }
  },
  DedicatedPricing: {
    title: "Dedicated Server Plans",
    subtitle: "Choose from our range of high-performance dedicated servers, each built with enterprise-grade components and optimized for reliability.",
    managed_server: "Managed server",
    order_now: "Order now",
    plans: {
      starter: {
        name: "Dedicated Starter",
        description: "Entry-level dedicated server for small businesses.",
        price: "\u20AC99.00",
        period: "/mo",
        model: "Kraken-DED-STARTER",
        original_price: "\u20AC99.00 - 1 month",
        features: [
          "Intel Xeon E3-1230 v6",
          "16GB DDR4 ECC RAM",
          "2x 500GB SSD",
          "1 IPv4 Dedicated IP",
          "Free DDoS Protection",
          "10 Gbit/s Port Speed"
        ],
        bandwidth: "Unmetered Bandwidth 10 Gbit/s"
      },
      business: {
        name: "Dedicated Business",
        description: "Powerful server for growing businesses.",
        price: "\u20AC149.00",
        period: "/mo",
        model: "Kraken-DED-BUSINESS",
        original_price: "\u20AC149.00 - 1 month",
        features: [
          "Intel Xeon E5-1650 v4",
          "32GB DDR4 ECC RAM",
          "2x 1TB NVMe SSD",
          "1 IPv4 Dedicated IP",
          "Free DDoS Protection",
          "10 Gbit/s Port Speed"
        ],
        bandwidth: "Unmetered Bandwidth 10 Gbit/s"
      },
      enterprise: {
        name: "Dedicated Enterprise",
        description: "High-performance server for demanding workloads.",
        price: "\u20AC249.00",
        period: "/mo",
        model: "Kraken-DED-ENTERPRISE",
        original_price: "\u20AC249.00 - 1 month",
        features: [
          "Dual Intel Xeon Gold 6230",
          "64GB DDR4 ECC RAM",
          "4x 2TB NVMe SSD (RAID)",
          "2 IPv4 Dedicated IPs",
          "Free DDoS Protection",
          "10 Gbit/s Port Speed"
        ],
        bandwidth: "Unmetered Bandwidth 10 Gbit/s"
      },
      extreme: {
        name: "Dedicated Extreme",
        description: "Maximum power for enterprise applications.",
        price: "\u20AC499.00",
        period: "/mo",
        model: "Kraken-DED-EXTREME",
        original_price: "\u20AC499.00 - 1 month",
        features: [
          "Dual AMD EPYC 7543",
          "128GB DDR4 ECC RAM",
          "8x 4TB NVMe SSD (RAID)",
          "4 IPv4 Dedicated IPs",
          "Free DDoS Protection",
          "25 Gbit/s Port Speed"
        ],
        bandwidth: "Unmetered Bandwidth 25 Gbit/s"
      }
    },
    bottom_cta: {
      title: "Need a custom configuration?",
      subtitle: "Contact our sales team for custom dedicated server solutions tailored to your specific requirements.",
      button: "Contact Sales >"
    }
  },
  DedicatedFeatures: {
    title: "Enterprise-Grade Dedicated Server Hosting",
    subtitle: "Deploy your critical applications on powerful bare-metal servers with complete resource isolation, maximum performance, and full control over your hosting environment.",
    cards: [
      {
        title: "100% Dedicated Resources",
        description: "No resource sharing. All CPU, RAM, and storage are exclusively yours for maximum performance and predictability.",
        image: "/images/vps/VPS (1).svg",
        alt: "Dedicated Resources"
      },
      {
        title: "Full Root Access",
        description: "Complete control over your server environment. Install any software, configure any settings, and customize to your needs.",
        image: "/images/vps/VPS (2).svg",
        alt: "Root Access"
      },
      {
        title: "Enterprise Hardware",
        description: "Built with enterprise-grade components including ECC RAM, server-grade CPUs, and enterprise SSDs for maximum reliability.",
        image: "/images/vps/VPS (3).svg",
        alt: "Enterprise Hardware"
      },
      {
        title: "Advanced DDoS Protection",
        description: "Protect your server from volumetric attacks with our enterprise-grade DDoS mitigation included free with every server.",
        image: "/images/vps/VPS (4).svg",
        alt: "DDoS Protection"
      },
      {
        title: "Free SSL Certificate",
        description: "Secure your websites with a free 'Let's Encrypt' SSL certificate, instantly boosting SEO and user trust.",
        image: "/images/vps/ssl.svg",
        alt: "Free SSL"
      },
      {
        title: "24/7 Server Monitoring",
        description: "Our team monitors your server around the clock, proactively addressing issues before they impact your services.",
        image: "/images/vps/security.svg",
        alt: "Server Monitoring"
      },
      {
        title: "Money Back Guarantee",
        description: "Try our dedicated hosting risk-free. If it's not right for you, get a full refund within 30 days.",
        image: "/images/vps/money-back.svg",
        alt: "Money Back"
      }
    ]
  },
  DedicatedDetailedFeatures: {
    migration: {
      floating_text: "Seamless migration...",
      title: "Free Migration Services",
      description: "Move your existing infrastructure to Kraken Hosting for free. Our expert team will handle the entire migration process, ensuring minimal downtime and a smooth transition for your dedicated server environment."
    },
    support: {
      title: "24/7 Expert Support",
      description: "Our certified engineers are available around the clock to assist with any server-related issues. From initial setup to ongoing maintenance, we're here to ensure your dedicated server performs optimally."
    }
  },
  DedicatedVisionSection: {
    title: "Power Your Vision with Bare-Metal Performance",
    subtitle: "When your business demands the highest level of performance, security, and control, dedicated servers deliver. Focus on growing your business while we handle the infrastructure, security, and reliability.",
    banner: {
      title: "Ready to Go Dedicated?",
      description: "Experience the power of bare-metal servers with full control, enterprise hardware, and expert support. Migrate your infrastructure today with zero hassle.",
      cta_button: "Choose Plan",
      guarantee: "30 Day Money-back Guarantee"
    }
  },
  DedicatedFAQ: {
    title: 'Frequently Asked Questions About <span class="text-[#bff747]">Dedicated Servers</span>',
    items: [
      {
        question: "What is a dedicated server?",
        answer: "A dedicated server is a physical server exclusively rented by one client. Unlike shared or VPS hosting, you get 100% of the server's resources (CPU, RAM, storage) with no sharing, providing maximum performance and control."
      },
      {
        question: "What are the advantages of a dedicated server over VPS?",
        answer: "Dedicated servers offer complete resource isolation, no 'noisy neighbor' issues, better performance for resource-intensive applications, enhanced security, and full hardware access. Ideal for high-traffic websites, databases, and enterprise applications."
      },
      {
        question: "Do I need technical knowledge to manage a dedicated server?",
        answer: "While dedicated servers offer full control, our managed services option includes server administration, security updates, and monitoring. You can focus on your business while we handle the technical aspects."
      },
      {
        question: "What operating systems can I install?",
        answer: "You can install any operating system you prefer, including various Linux distributions (Ubuntu, CentOS, Debian, etc.), Windows Server, or custom ISOs. Full root access gives you complete flexibility."
      },
      {
        question: "Is DDoS protection included?",
        answer: "Yes! All our dedicated servers include enterprise-grade DDoS protection at no additional cost, protecting your server from volumetric attacks and ensuring your services remain online."
      },
      {
        question: "Can I upgrade my server resources?",
        answer: "Yes, we offer flexible upgrade options. You can upgrade RAM, storage, or migrate to a more powerful server as your needs grow. Contact our sales team for upgrade options."
      },
      {
        question: "What support is included?",
        answer: "All dedicated servers include 24/7 technical support, server monitoring, and network management. Our managed hosting option adds OS updates, security patches, and proactive server administration."
      },
      {
        question: "How quickly can my server be deployed?",
        answer: "Standard dedicated servers are typically deployed within 24-48 hours after payment verification. Custom configurations may take additional time depending on hardware availability."
      },
      {
        question: "What is the difference between managed and unmanaged dedicated servers?",
        answer: "Unmanaged servers give you full control but require you to handle all administration. Managed servers include our team handling OS updates, security patches, monitoring, and general server maintenance."
      },
      {
        question: "Do you offer RAID configurations?",
        answer: "Yes, we offer various RAID configurations (RAID 0, 1, 5, 10) for data redundancy and improved performance. RAID configuration can be selected during ordering or set up on request."
      },
      {
        question: "What bandwidth is included?",
        answer: "All our dedicated servers include unmetered bandwidth on high-speed ports (10 Gbit/s or 25 Gbit/s depending on the plan). Fair usage policy applies."
      },
      {
        question: "Can I host game servers on dedicated servers?",
        answer: "Absolutely! Dedicated servers are perfect for game hosting due to their high performance and low latency. You can host any game server that meets our acceptable use policy."
      }
    ]
  },
  DedicatedDeployment: {
    title: "Dedicated Server with Flexible OS & App Deployment",
    subtitle: "Choose your preferred operating system, control panel, or custom configuration. Our dedicated servers support any deployment scenario you need.",
    tabs: {
      applications: "Applications",
      plain_os: "Plain OS",
      control_panel: "Control Panel"
    },
    applications: [
      { name: "Docker", icon: "https://cdn.simpleicons.org/docker/2496ED" },
      { name: "Kubernetes", icon: "https://cdn.simpleicons.org/kubernetes/326CE5" },
      { name: "Nginx", icon: "https://cdn.simpleicons.org/nginx/009639" },
      { name: "Apache", icon: "https://cdn.simpleicons.org/apache/D22128" },
      { name: "MySQL", icon: "https://cdn.simpleicons.org/mysql/4479A1" },
      { name: "PostgreSQL", icon: "https://cdn.simpleicons.org/postgresql/4169E1" },
      { name: "Redis", icon: "https://cdn.simpleicons.org/redis/DC382D" },
      { name: "MongoDB", icon: "https://cdn.simpleicons.org/mongodb/47A248" }
    ],
    plain_os: [
      { name: "Ubuntu Server", icon: "https://cdn.simpleicons.org/ubuntu/E95420" },
      { name: "Debian", icon: "https://cdn.simpleicons.org/debian/A81D33" },
      { name: "CentOS", icon: "https://cdn.simpleicons.org/centos/262577" },
      { name: "Rocky Linux", icon: "https://cdn.simpleicons.org/rockylinux/10B981" },
      { name: "Alma Linux", icon: "https://cdn.simpleicons.org/almalinux/0F4266" },
      { name: "Windows Server", icon: "https://cdn.simpleicons.org/windows/0078D6" },
      { name: "Fedora Server", icon: "https://cdn.simpleicons.org/fedora/51A2DA" },
      { name: "Proxmox VE", icon: "https://cdn.simpleicons.org/proxmox/E57000" }
    ],
    control_panel: [
      { name: "cPanel", icon: "https://cdn.simpleicons.org/cpanel/FF6C2C" },
      { name: "Plesk", icon: "https://cdn.simpleicons.org/plesk/52BBE6" },
      { name: "DirectAdmin", icon: "https://cdn.simpleicons.org/directus/64F" },
      { name: "CyberPanel", icon: "https://cdn.simpleicons.org/cpanel/00D4AA" },
      { name: "Webmin", icon: "https://cdn.simpleicons.org/webmin/7DA0D0" },
      { name: "CloudPanel", icon: "https://cdn.simpleicons.org/icloud/3693F3" },
      { name: "VirtualMin", icon: "https://cdn.simpleicons.org/v/8B5CF6" },
      { name: "HestiaCP", icon: "https://cdn.simpleicons.org/homeassistant/A855F7" }
    ]
  }
};

// translations/dedicated/sv.json
var sv_default8 = {
  DedicatedMetadata: {
    title: "Dedikerad Server Hosting | Kraken Hosting",
    description: "H\xF6gpresterande dedikerad serverhosting med full root-\xE5tkomst, h\xE5rdvara i f\xF6retagsklass och support dygnet runt. Perfekt f\xF6r kr\xE4vande applikationer och webbplatser med h\xF6g trafik."
  },
  DedicatedHero: {
    title: 'F\xF6retagsklassade <span class="text-[#89d957]">Dedikerade Servrar</span>',
    subtitle: "Upplev o\xF6vertr\xE4ffad prestanda med bare-metal dedikerade servrar. Full root-\xE5tkomst, h\xE5rdvara i f\xF6retagsklass och komplett isolering f\xF6r dina mest kr\xE4vande arbetsbelastningar.",
    features: [
      "100% Dedikerade Resurser",
      "Full Root-\xE5tkomst",
      "DDoS-skydd Ing\xE5r",
      "Expert Support 24/7"
    ],
    starting_at: "Fr\xE5n",
    price: "\u20AC99.00",
    period: "/m\xE5n*",
    cta_button: "Se planer",
    bottom_features: {
      uptime: "99.99% Drifttid SLA",
      ddos: "Gratis DDoS-skydd",
      managed: "Fullt Hanterade Alternativ"
    },
    regions_title: "Tillg\xE4ngliga Regioner",
    regions: {
      europe: "Europa",
      north_america: "Nordamerika",
      asia: "Asien",
      south_america: "Sydamerika",
      africa: "Afrika",
      middle_east: "Mellan\xF6stern",
      oceania: "Oceanien"
    }
  },
  DedicatedPricing: {
    title: "Dedikerade Serverplaner",
    subtitle: "V\xE4lj fr\xE5n v\xE5rt utbud av h\xF6gpresterande dedikerade servrar, alla byggda med komponenter i f\xF6retagsklass och optimerade f\xF6r tillf\xF6rlitlighet.",
    managed_server: "Hanterad server",
    order_now: "Best\xE4ll nu",
    plans: {
      starter: {
        name: "Dedikerad Starter",
        description: "Ing\xE5ngsniv\xE5 dedikerad server f\xF6r sm\xE5 f\xF6retag.",
        price: "\u20AC99.00",
        period: "/m\xE5n",
        model: "Kraken-DED-STARTER",
        original_price: "\u20AC99.00 - 1 m\xE5nad",
        features: [
          "Intel Xeon E3-1230 v6",
          "16GB DDR4 ECC RAM",
          "2x 500GB SSD",
          "1 IPv4 Dedikerad IP",
          "Gratis DDoS-skydd",
          "10 Gbit/s Port-hastighet"
        ],
        bandwidth: "Obegr\xE4nsad Bandbredd 10 Gbit/s"
      },
      business: {
        name: "Dedikerad F\xF6retag",
        description: "Kraftfull server f\xF6r v\xE4xande f\xF6retag.",
        price: "\u20AC149.00",
        period: "/m\xE5n",
        model: "Kraken-DED-BUSINESS",
        original_price: "\u20AC149.00 - 1 m\xE5nad",
        features: [
          "Intel Xeon E5-1650 v4",
          "32GB DDR4 ECC RAM",
          "2x 1TB NVMe SSD",
          "1 IPv4 Dedikerad IP",
          "Gratis DDoS-skydd",
          "10 Gbit/s Port-hastighet"
        ],
        bandwidth: "Obegr\xE4nsad Bandbredd 10 Gbit/s"
      },
      enterprise: {
        name: "Dedikerad Enterprise",
        description: "H\xF6gpresterande server f\xF6r kr\xE4vande arbetsbelastningar.",
        price: "\u20AC249.00",
        period: "/m\xE5n",
        model: "Kraken-DED-ENTERPRISE",
        original_price: "\u20AC249.00 - 1 m\xE5nad",
        features: [
          "Dubbel Intel Xeon Gold 6230",
          "64GB DDR4 ECC RAM",
          "4x 2TB NVMe SSD (RAID)",
          "2 IPv4 Dedikerade IPs",
          "Gratis DDoS-skydd",
          "10 Gbit/s Port-hastighet"
        ],
        bandwidth: "Obegr\xE4nsad Bandbredd 10 Gbit/s"
      },
      extreme: {
        name: "Dedikerad Extreme",
        description: "Maximal kraft f\xF6r f\xF6retagsapplikationer.",
        price: "\u20AC499.00",
        period: "/m\xE5n",
        model: "Kraken-DED-EXTREME",
        original_price: "\u20AC499.00 - 1 m\xE5nad",
        features: [
          "Dubbel AMD EPYC 7543",
          "128GB DDR4 ECC RAM",
          "8x 4TB NVMe SSD (RAID)",
          "4 IPv4 Dedikerade IPs",
          "Gratis DDoS-skydd",
          "25 Gbit/s Port-hastighet"
        ],
        bandwidth: "Obegr\xE4nsad Bandbredd 25 Gbit/s"
      }
    },
    bottom_cta: {
      title: "Beh\xF6ver du en anpassad konfiguration?",
      subtitle: "Kontakta v\xE5r s\xE4ljavdelning f\xF6r skr\xE4ddarsydda dedikerade serverl\xF6sningar anpassade efter dina specifika krav.",
      button: "Kontakta F\xF6rs\xE4ljning >"
    }
  },
  DedicatedFeatures: {
    title: "Dedikerad Serverhosting i F\xF6retagsklass",
    subtitle: "Drifts\xE4tt dina kritiska applikationer p\xE5 kraftfulla bare-metal-servrar med komplett resursisolering, maximal prestanda och full kontroll \xF6ver din hostingmilj\xF6.",
    cards: [
      {
        title: "100% Dedikerade Resurser",
        description: "Ingen resursdelning. All CPU, RAM och lagring \xE4r uteslutande din f\xF6r maximal prestanda och f\xF6ruts\xE4gbarhet.",
        image: "/images/vps/VPS (1).svg",
        alt: "Dedikerade Resurser"
      },
      {
        title: "Full Root-\xE5tkomst",
        description: "Fullst\xE4ndig kontroll \xF6ver din servermilj\xF6. Installera valfri mjukvara, konfigurera alla inst\xE4llningar och anpassa efter dina behov.",
        image: "/images/vps/VPS (2).svg",
        alt: "Root-\xE5tkomst"
      },
      {
        title: "H\xE5rdvara i F\xF6retagsklass",
        description: "Byggd med komponenter i f\xF6retagsklass inklusive ECC RAM, serverklassade CPU:er och f\xF6retags-SSD:er f\xF6r maximal tillf\xF6rlitlighet.",
        image: "/images/vps/VPS (3).svg",
        alt: "F\xF6retagsh\xE5rdvara"
      },
      {
        title: "Avancerat DDoS-skydd",
        description: "Skydda din server fr\xE5n volymetriska attacker med v\xE5rt DDoS-skydd i f\xF6retagsklass som ing\xE5r gratis med varje server.",
        image: "/images/vps/VPS (4).svg",
        alt: "DDoS-skydd"
      },
      {
        title: "Gratis SSL-certifikat",
        description: "S\xE4kra dina webbplatser med ett gratis 'Let's Encrypt' SSL-certifikat som direkt f\xF6rb\xE4ttrar SEO och anv\xE4ndarf\xF6rtroende.",
        image: "/images/vps/ssl.svg",
        alt: "Gratis SSL"
      },
      {
        title: "Server\xF6vervakning 24/7",
        description: "V\xE5rt team \xF6vervakar din server dygnet runt och \xE5tg\xE4rdar problem proaktivt innan de p\xE5verkar dina tj\xE4nster.",
        image: "/images/vps/security.svg",
        alt: "Server\xF6vervakning"
      },
      {
        title: "Pengarna-tillbaka-garanti",
        description: "Prova v\xE5r dedikerade hosting riskfritt. Om det inte passar dig f\xE5r du full \xE5terbetalning inom 30 dagar.",
        image: "/images/vps/money-back.svg",
        alt: "Pengarna tillbaka"
      }
    ]
  },
  DedicatedDetailedFeatures: {
    migration: {
      floating_text: "S\xF6ml\xF6s migrering...",
      title: "Gratis Migreringstj\xE4nster",
      description: "Flytta din befintliga infrastruktur till Kraken Hosting gratis. V\xE5rt expertteam hanterar hela migreringsprocessen och s\xE4kerst\xE4ller minimal driftstopp och en smidig \xF6verg\xE5ng f\xF6r din dedikerade servermilj\xF6."
    },
    support: {
      title: "Expert Support 24/7",
      description: "V\xE5ra certifierade ingenj\xF6rer finns tillg\xE4ngliga dygnet runt f\xF6r att hj\xE4lpa till med alla serverrelaterade fr\xE5gor. Fr\xE5n initial installation till l\xF6pande underh\xE5ll, vi \xE4r h\xE4r f\xF6r att s\xE4kerst\xE4lla att din dedikerade server presterar optimalt."
    }
  },
  DedicatedVisionSection: {
    title: "Driv Din Vision med Bare-Metal-prestanda",
    subtitle: "N\xE4r ditt f\xF6retag kr\xE4ver h\xF6gsta niv\xE5 av prestanda, s\xE4kerhet och kontroll, levererar dedikerade servrar. Fokusera p\xE5 att v\xE4xa ditt f\xF6retag medan vi hanterar infrastrukturen, s\xE4kerheten och tillf\xF6rlitligheten.",
    banner: {
      title: "Redo att V\xE4lja Dedikerat?",
      description: "Upplev kraften i bare-metal-servrar med full kontroll, h\xE5rdvara i f\xF6retagsklass och expertst\xF6d. Migrera din infrastruktur idag utan kr\xE5ngel.",
      cta_button: "V\xE4lj Plan",
      guarantee: "30 Dagars Pengarna-tillbaka-garanti"
    }
  },
  DedicatedFAQ: {
    title: 'Vanliga Fr\xE5gor om <span class="text-[#bff747]">Dedikerade Servrar</span>',
    items: [
      {
        question: "Vad \xE4r en dedikerad server?",
        answer: "En dedikerad server \xE4r en fysisk server som uthyrs exklusivt till en klient. Till skillnad fr\xE5n delad eller VPS-hosting f\xE5r du 100% av serverns resurser (CPU, RAM, lagring) utan delning, vilket ger maximal prestanda och kontroll."
      },
      {
        question: "Vilka \xE4r f\xF6rdelarna med en dedikerad server j\xE4mf\xF6rt med VPS?",
        answer: "Dedikerade servrar erbjuder komplett resursisolering, inga 'brusiga grannar'-problem, b\xE4ttre prestanda f\xF6r resurskr\xE4vande applikationer, f\xF6rb\xE4ttrad s\xE4kerhet och full h\xE5rdvaru\xE5tkomst. Idealisk f\xF6r webbplatser med h\xF6g trafik, databaser och f\xF6retagsapplikationer."
      },
      {
        question: "Beh\xF6ver jag teknisk kunskap f\xF6r att hantera en dedikerad server?",
        answer: "Medan dedikerade servrar erbjuder full kontroll, inkluderar v\xE5rt hanterade tj\xE4nstealternativ serveradministration, s\xE4kerhetsuppdateringar och \xF6vervakning. Du kan fokusera p\xE5 ditt f\xF6retag medan vi hanterar de tekniska aspekterna."
      },
      {
        question: "Vilka operativsystem kan jag installera?",
        answer: "Du kan installera valfritt operativsystem du f\xF6redrar, inklusive olika Linux-distributioner (Ubuntu, CentOS, Debian, etc.), Windows Server eller anpassade ISO:er. Full root-\xE5tkomst ger dig fullst\xE4ndig flexibilitet."
      },
      {
        question: "Ing\xE5r DDoS-skydd?",
        answer: "Ja! Alla v\xE5ra dedikerade servrar inkluderar DDoS-skydd i f\xF6retagsklass utan extra kostnad, vilket skyddar din server fr\xE5n volymetriska attacker och s\xE4kerst\xE4ller att dina tj\xE4nster f\xF6rblir online."
      },
      {
        question: "Kan jag uppgradera mina serverresurser?",
        answer: "Ja, vi erbjuder flexibla uppgraderingsalternativ. Du kan uppgradera RAM, lagring eller migrera till en kraftfullare server allt eftersom dina behov v\xE4xer. Kontakta v\xE5r s\xE4ljavdelning f\xF6r uppgraderingsalternativ."
      },
      {
        question: "Vilken support ing\xE5r?",
        answer: "Alla dedikerade servrar inkluderar teknisk support 24/7, server\xF6vervakning och n\xE4tverkshantering. V\xE5rt hanterade hostingalternativ l\xE4gger till OS-uppdateringar, s\xE4kerhetspatchar och proaktiv serveradministration."
      },
      {
        question: "Hur snabbt kan min server drifts\xE4ttas?",
        answer: "Standarddedikerade servrar drifts\xE4tts vanligtvis inom 24-48 timmar efter betalningsverifiering. Anpassade konfigurationer kan ta ytterligare tid beroende p\xE5 h\xE5rdvarutillg\xE4nglighet."
      },
      {
        question: "Vad \xE4r skillnaden mellan hanterade och ohanterade dedikerade servrar?",
        answer: "Ohanterade servrar ger dig full kontroll men kr\xE4ver att du hanterar all administration. Hanterade servrar inkluderar att v\xE5rt team hanterar OS-uppdateringar, s\xE4kerhetspatchar, \xF6vervakning och allm\xE4n serverunderh\xE5ll."
      },
      {
        question: "Erbjuder ni RAID-konfigurationer?",
        answer: "Ja, vi erbjuder olika RAID-konfigurationer (RAID 0, 1, 5, 10) f\xF6r dataredundans och f\xF6rb\xE4ttrad prestanda. RAID-konfiguration kan v\xE4ljas vid best\xE4llning eller st\xE4llas in p\xE5 beg\xE4ran."
      },
      {
        question: "Vilken bandbredd ing\xE5r?",
        answer: "Alla v\xE5ra dedikerade servrar inkluderar obegr\xE4nsad bandbredd p\xE5 h\xF6ghastighetsportar (10 Gbit/s eller 25 Gbit/s beroende p\xE5 plan). Policy f\xF6r sk\xE4lig anv\xE4ndning g\xE4ller."
      },
      {
        question: "Kan jag vara v\xE4rd f\xF6r spelservrar p\xE5 dedikerade servrar?",
        answer: "Absolut! Dedikerade servrar \xE4r perfekta f\xF6r spelhosting tack vare deras h\xF6ga prestanda och l\xE5ga latens. Du kan vara v\xE4rd f\xF6r valfri spelserver som uppfyller v\xE5r policy f\xF6r acceptabel anv\xE4ndning."
      }
    ]
  },
  DedicatedDeployment: {
    title: "Dedikerad Server med Flexibel OS & App-drifts\xE4ttning",
    subtitle: "V\xE4lj ditt f\xF6redragna operativsystem, kontrollpanel eller anpassad konfiguration. V\xE5ra dedikerade servrar st\xF6der alla drifts\xE4ttningsscenarier du beh\xF6ver.",
    tabs: {
      applications: "Applikationer",
      plain_os: "Rent OS",
      control_panel: "Kontrollpanel"
    },
    applications: [
      { name: "Docker", icon: "https://cdn.simpleicons.org/docker/2496ED" },
      { name: "Kubernetes", icon: "https://cdn.simpleicons.org/kubernetes/326CE5" },
      { name: "Nginx", icon: "https://cdn.simpleicons.org/nginx/009639" },
      { name: "Apache", icon: "https://cdn.simpleicons.org/apache/D22128" },
      { name: "MySQL", icon: "https://cdn.simpleicons.org/mysql/4479A1" },
      { name: "PostgreSQL", icon: "https://cdn.simpleicons.org/postgresql/4169E1" },
      { name: "Redis", icon: "https://cdn.simpleicons.org/redis/DC382D" },
      { name: "MongoDB", icon: "https://cdn.simpleicons.org/mongodb/47A248" }
    ],
    plain_os: [
      { name: "Ubuntu Server", icon: "https://cdn.simpleicons.org/ubuntu/E95420" },
      { name: "Debian", icon: "https://cdn.simpleicons.org/debian/A81D33" },
      { name: "CentOS", icon: "https://cdn.simpleicons.org/centos/262577" },
      { name: "Rocky Linux", icon: "https://cdn.simpleicons.org/rockylinux/10B981" },
      { name: "Alma Linux", icon: "https://cdn.simpleicons.org/almalinux/0F4266" },
      { name: "Windows Server", icon: "https://cdn.simpleicons.org/windows/0078D6" },
      { name: "Fedora Server", icon: "https://cdn.simpleicons.org/fedora/51A2DA" },
      { name: "Proxmox VE", icon: "https://cdn.simpleicons.org/proxmox/E57000" }
    ],
    control_panel: [
      { name: "cPanel", icon: "https://cdn.simpleicons.org/cpanel/FF6C2C" },
      { name: "Plesk", icon: "https://cdn.simpleicons.org/plesk/52BBE6" },
      { name: "DirectAdmin", icon: "https://cdn.simpleicons.org/directus/64F" },
      { name: "CyberPanel", icon: "https://cdn.simpleicons.org/cpanel/00D4AA" },
      { name: "Webmin", icon: "https://cdn.simpleicons.org/webmin/7DA0D0" },
      { name: "CloudPanel", icon: "https://cdn.simpleicons.org/icloud/3693F3" },
      { name: "VirtualMin", icon: "https://cdn.simpleicons.org/v/8B5CF6" },
      { name: "HestiaCP", icon: "https://cdn.simpleicons.org/homeassistant/A855F7" }
    ]
  }
};

// translations/domain/en.json
var en_default9 = {
  DomainMetadata: {
    title: "Domain Registration - Kraken Hosting",
    description: "Unlock your digital potential. Register your perfect domain name and start building your online presence."
  },
  DomainHero: {
    title: 'The <span class="text-[#89d957]">magic</span> starts with a <span class="text-[#a855f7]">domain</span>...',
    description: "Unlock Your Digital Potential. Every powerful online presence, every successful brand, and every seamless customer experience begins with one fundamental step: a perfectly chosen domain name. It's more than just an address; it's your digital identity, your first impression, and the cornerstone of your brand's credibility.",
    bottom_features: {
      ssl: "Free SSL",
      ddos: "Free DDoS Protection",
      support: "24/7 Customer support"
    }
  },
  DomainPageSearch: {
    title: "Everything starts with a <span>domain name...</span>",
    subtitle: "Register unique, memorable domains in seconds.",
    placeholder: "Get the best domain for your website",
    cta_button: "Search",
    searching: "Searching...",
    tlds: {
      se: {
        price: "Register: 5 SEK",
        promo: "Free for life with Hosting"
      },
      com: {
        price: "Register: \u20AC7",
        promo: "Free for life with Hosting"
      },
      es: {
        price: "Register: \u20AC1.99",
        promo: "Free for life with Hosting"
      }
    },
    results: {
      available: "{domain} is available!",
      unavailable: "{domain} is already registered."
    }
  },
  ControlSection: {
    title: 'Many possibilities. <span class="text-[#89d957]">Complete control</span>',
    features: [
      {
        title: "Smart SEO Redirects",
        description: "Deploy free 301 forwarding instantly to maintain your domain's visibility."
      },
      {
        title: "Easy DNS setup",
        description: "Create a DNS configuration - fx of Google Workspace (Gmail), Squarespace, Wix.com, Shopify and Weebly."
      },
      {
        title: "You own your domain",
        description: "You always retain ownership of a domain and are free to do whatever you want with it."
      }
    ]
  },
  FreeDomainSection: {
    title: "Get Your Domain for Free",
    subtitle: "Select an annual hosting plan and enjoy a free domain!",
    tlds: {
      se: {
        price: "Register: 5 SEK",
        promo: "Free for life with hosting"
      },
      com: {
        price: "Register for \u20AC7",
        promo: "Free for life with hosting"
      }
    }
  },
  ManagementSection: {
    title: "Domain Management Made Easy",
    subtitle: "Get the right domain for your business and manage it easily with clear, beginner-friendly tools.",
    content: [
      {
        title: "Choosing the Right Domain Name",
        text: "When registering your new domain, there are a few key factors to consider. It can feel overwhelming, but these three tips will help you make the right choice:"
      },
      {
        title: "Simplicity and Memorability:",
        text: "Select a name that is short, easy to spell, and simple to pronounce. This makes it effortless for visitors to remember and return to your site."
      },
      {
        title: "Brand Alignment:",
        text: "Ensure your domain reflects your brand or business. Avoid names that could be confused with others and choose one that strengthens your unique identity."
      },
      {
        title: "SEO and Future Growth:",
        text: "Consider how your choice impacts search engine optimization and your potential for future expansion."
      },
      {
        title: "Be Creative with Your Domain Extension",
        text: "If the domain name you want is already taken, don't worry\u2014it's the perfect opportunity to get creative with your extension."
      },
      {
        title: "",
        text: "At Kraken Hosting, we offer over 1,500 domain extensions to choose from. Scroll down to explore our first-year offers and find the perfect option to launch your new website today."
      }
    ],
    quote: "We didn't invent hosting, but we are redefining what it should be."
  },
  TLDGridSection: {
    title: 'Secure your digital identity at <span style="color: #8b5cf6;">krakenhosting.io</span>',
    cta_button: "Order now",
    tlds: [
      {
        name: ".se",
        description: "Build Trust with a .SE Domain Sweden's own top-level domain. Perfect for Swedish websites looking to build a reliable and local online presence.",
        price: "Only 5 SEK for the first year!",
        renewal: "Renews at 219 SEK / year",
        promo: "Free for life with hosting"
      },
      {
        name: ".com",
        description: "The world's leading domain extension. Claim it at Krakenhosting.io for...",
        price: "Only \u20AC7 for the first year!",
        renewal: "Renews at \u20AC20 / year",
        promo: "Free for life with hosting"
      },
      {
        name: ".online",
        description: "The Perfect Match for Your Brand: It doesn't get clearer than .ONLINE. Right now at a great introductory price for the first year.",
        price: "Only \u20AC9 for the first year!",
        renewal: "Renews at \u20AC43.61 / year",
        promo: "Renew Hosting and get 50% of the regular price"
      },
      {
        name: ".org",
        description: "The Perfect Match for Your Brand: It doesn't get clearer than .ONLINE. Right now at a great introductory price for the first year.",
        price: "Only \u20AC9.20 for the first year!",
        renewal: "",
        promo: "Free for life with hosting"
      },
      {
        name: ".nu",
        description: "One of Sweden's most popular TLDs. Engage your visitors with a .nu domain.",
        price: "Only 139 SEK for the first year!",
        renewal: "Renews at 210 SEK / year",
        promo: "Free for life with hosting"
      },
      {
        name: ".shop",
        description: "Built for retail. Start selling today with a .SHOP domain.",
        price: "Only \u20AC27.82 for the first year!",
        renewal: "Renews at \u20AC38.99 / year",
        promo: "Renew Hosting and get 50% of the regular price"
      },
      {
        name: ".co",
        description: "The global choice for enterprises. One of the world's most trusted TLDs.",
        price: "Only \u20AC37.13 for the first year!",
        renewal: "Renews at 38.98 / year",
        promo: "Renew Hosting and get 50% of the regular price"
      },
      {
        name: ".eu",
        description: "The official TLD for Europe. Designed for companies targeting the EU market.",
        price: "Only \u20AC9.21 for the first year!",
        renewal: "Renews at 17.88 / year",
        promo: "Free for life with hosting"
      }
    ]
  },
  StartupSection: {
    title: "Professional Hosting for Startups at an Unbeatable Price",
    description: "Every big brand started somewhere. At Kraken Hosting, we believe that a tight budget shouldn't be an obstacle to your digital success. That's why we've made it possible for you to secure both your domain and web hosting for just a few euros.",
    emphasis: "Get the professional presence your business deserves without the high initial costs.",
    slogan: "Our tools. Your vision. Unlimited possibilities."
  },
  HostingPlansSection: {
    plans: [
      {
        name: "Shared Starter",
        description: "The ideal starting point into your digital journey",
        save_badge: "You save 75%",
        price: "\u20AC9",
        renewal: "Then \u20AC 6.99/mo.",
        features: [
          "Free domain",
          "1 website",
          "Website Builder",
          "3 email accounts",
          "50 GB SSD storage",
          "Daily backup",
          "SSL certificate",
          "One click installer"
        ]
      },
      {
        name: "Growster",
        description: "Your business is growing, and your website should too. The Growster plan is designed for those who have outgrown the basics and need more power",
        save_badge: "You save 86%",
        price: "\u20AC20",
        renewal: "Then 11.99/mo.",
        features: [
          "Free domain",
          "5 website",
          "Website Builder",
          "30 email accounts",
          "100 GB SSD storage",
          "Daily backup",
          "SSL certificate",
          "One click installer"
        ]
      },
      {
        name: "Entrepreneur",
        description: "Our Entrepreneur plan provides the professional foundation your growing business demands. It's balanced for performance and reliability, giving you the edge you need to stand out in a competitive market.",
        save_badge: "You save 75%",
        price: "\u20AC50",
        renewal: "Then 16.99/mo.",
        features: [
          "Free domain",
          "20 websites",
          "Website Builder",
          "50 email accounts",
          "200 GB SSD storage",
          "Daily backup",
          "SSL certificate",
          "One click installer"
        ]
      },
      {
        name: "Kraken",
        description: "Unrivaled power for elite projects. The Kraken is built for high-traffic and total performance. We provide the tools; you provide the vision.",
        save_badge: "You save 75%",
        price: "\u20AC75",
        renewal: "Then 19.99/mo.",
        features: [
          "Free domain",
          "50 websites",
          "Website Builder",
          "Unlimited email accounts",
          "250 GB SSD storage",
          "Daily backup",
          "SSL certificate",
          "One click installer"
        ]
      }
    ],
    billing_cycle: "Annual billing",
    first_year: "First Year",
    managed_text: "Managed server",
    cta_button: "Order now"
  },
  SslCertificatesSection: {
    header_small: "SSL Certificates \u2013 Security You Can Trust",
    title: "Protect your customers\u2019 data with industry-standard encryption.",
    description: "An SSL certificate is a vital security service that encrypts the traffic between your website and your visitors. This makes it impossible for unauthorized parties to intercept sensitive information, such as login credentials or credit card details.",
    features: [
      "Build Trust: Show your visitors that their security is your priority.",
      "SEO Benefits: Google and other search engines favor secure websites.",
      "Complete Protection: Encryption for every byte of data transferred."
    ],
    read_more: "Read More >"
  },
  DomainSupportSection: {
    title: "24/7 Live Support",
    description: "Struggling? Our hosting professionals are readily available to help you through Live Chat. No matter if it's your first time setting up or an issue needs resolving, we can assist with any requirement that may arise. Reach out now and let us make the process easy!"
  },
  DomainFAQSection: {
    title: 'Frequently Asked Questions About <span class="text-[#bff747]">Domains</span>',
    subtitle: "Get clear answers about our hosting services and let krakenhosting.io assist you instantly.",
    questions: [
      {
        question: "What is a domain name?",
        answer: "A domain name is your unique address on the internet (like krakenhosting.io). It serves as the gateway to your website, making it easy for visitors to find you without needing to remember complex IP addresses."
      },
      {
        question: "How do i buy a domain name?",
        answer: "Buying a domain is easy! Simply use the search bar at the top of this page to check if your desired name is available. If it is, add it to your cart, complete the checkout process, and it's yours!"
      },
      {
        question: "I have a domain name with a different registrar. Can I transfer it to krakenhosting.io?",
        answer: "Yes, absolutely. You can transfer your existing domains to Kraken Hosting. The process is simple: unlock your domain at your current registrar, get the EPP/Auth code, and initiate the transfer from our control panel."
      },
      {
        question: "What is domain privacy and do I need it?",
        answer: "Domain privacy protection hides your personal contact information (name, email, address) from the public WHOIS database. We highly recommend it to prevent spam, identity theft, and unwanted solicitations."
      },
      {
        question: "How many domain names can I host with KrakenHosting?",
        answer: "Depending on your hosting plan, you can host anywhere from a single domain to unlimited domains. Our 'Kraken' plan, for example, allows for 50 websites."
      },
      {
        question: "How to Choose a Good Domain Name?",
        answer: "Keep it short, memorable, and easy to spell. Avoid hyphens and numbers if possible. Try to include keywords relevant to your brand or industry, and choose a suitable extension (.com, .io, .se, etc.)."
      },
      {
        question: "Once I Register a Domain, Can I Change It Later?",
        answer: "No, once a domain is registered, you cannot change the name itself. However, you can register a new domain and redirect the old one, or simply start using the new one. Choose carefully!"
      },
      {
        question: "How to Check Domain Availability?",
        answer: "Use our domain search tool at the top of this page. Enter your desired name, and we'll instantly check its availability across hundreds of extensions."
      },
      {
        question: "How much does a domain name cost?",
        answer: "Domain prices vary by extension (TLD). We offer competitive pricing, with some domains starting as low as \u20AC1.99/year. Check our pricing grid for specific TLD costs."
      }
    ]
  },
  DomainVisionSection: {
    title: "Unleash Your Vision. We Handle the Rest.",
    subtitle: "We know security and integrity are important to you. That's why Kraken Hosting has thought of absolutely everything, so you, our client, can focus on what you do best: your vision, your sales, your message. Let us take care of your website, web hosting and everything in between."
  }
};

// translations/domain/sv.json
var sv_default9 = {
  DomainMetadata: {
    title: "Dom\xE4nregistrering - Kraken Hosting",
    description: "L\xE5s upp din digitala potential. Registrera ditt perfekta dom\xE4nnamn och b\xF6rja bygga din online-n\xE4rvaro."
  },
  DomainHero: {
    title: 'Magin b\xF6rjar med en <span class="text-[#89d957]">dom\xE4n</span>...',
    description: "L\xE5s upp din digitala potential. Varje kraftfull online-n\xE4rvaro, varje framg\xE5ngsrikt varum\xE4rke och varje s\xF6ml\xF6s kundupplevelse b\xF6rjar med ett fundamentalt steg: ett perfekt valt dom\xE4nnamn. Det \xE4r mer \xE4n bara en adress; det \xE4r din digitala identitet, ditt f\xF6rsta intryck och h\xF6rnstenen i ditt varum\xE4rkes trov\xE4rdighet.",
    bottom_features: {
      ssl: "Gratis SSL",
      ddos: "Gratis DDoS-skydd",
      support: "24/7 kundsupport"
    }
  },
  DomainPageSearch: {
    title: "Allt b\xF6rjar med ett <span>dom\xE4nnamn...</span>",
    subtitle: "Registrera unika, minnesv\xE4rda dom\xE4ner p\xE5 sekunder.",
    placeholder: "F\xE5 den b\xE4sta dom\xE4nen f\xF6r din webbplats",
    cta_button: "S\xF6k",
    searching: "S\xF6ker...",
    tlds: {
      se: {
        price: "Registrera: \u20AC0.46",
        promo: "Gratis f\xF6r livet med Hosting"
      },
      com: {
        price: "Registrera: \u20AC7",
        promo: "Gratis f\xF6r livet med Hosting"
      },
      es: {
        price: "Registrera: \u20AC1.99",
        promo: "Gratis f\xF6r livet med Hosting"
      }
    },
    results: {
      available: "{domain} \xE4r tillg\xE4nglig!",
      unavailable: "{domain} \xE4r redan registrerad."
    }
  },
  ControlSection: {
    title: 'M\xE5nga m\xF6jligheter. <span class="text-[#89d957]">Full kontroll</span>',
    features: [
      {
        title: "Smarta SEO-omdirigeringar",
        description: "Distribuera gratis 301-vidarebefordran omedelbart f\xF6r att bibeh\xE5lla din dom\xE4ns synlighet."
      },
      {
        title: "Enkel DNS-inst\xE4llning",
        description: "Skapa en DNS-konfiguration - t.ex. f\xF6r Google Workspace (Gmail), Squarespace, Wix.com, Shopify och Weebly."
      },
      {
        title: "Du \xE4ger din dom\xE4n",
        description: "Du beh\xE5ller alltid \xE4gandet av en dom\xE4n och \xE4r fri att g\xF6ra vad du vill med den."
      }
    ]
  },
  FreeDomainSection: {
    title: "F\xE5 din dom\xE4n gratis",
    subtitle: "V\xE4lj en \xE5rlig hostingplan och njut av en gratis dom\xE4n!",
    tlds: {
      se: {
        price: "Registrera: 5 SEK",
        promo: "Gratis f\xF6r livet med hosting"
      },
      com: {
        price: "Registrera f\xF6r \u20AC7",
        promo: "Gratis f\xF6r livet med hosting"
      }
    }
  },
  ManagementSection: {
    title: "Dom\xE4nhantering gjort enkelt",
    subtitle: "F\xE5 r\xE4tt dom\xE4n f\xF6r ditt f\xF6retag och hantera den enkelt med tydliga, nyb\xF6rjarv\xE4nliga verktyg.",
    content: [
      {
        title: "Att v\xE4lja r\xE4tt dom\xE4nnamn",
        text: "N\xE4r du registrerar din nya dom\xE4n finns det n\xE5gra viktiga faktorer att t\xE4nka p\xE5. Det kan k\xE4nnas \xF6verv\xE4ldigande, men dessa tre tips hj\xE4lper dig att g\xF6ra r\xE4tt val:"
      },
      {
        title: "Enkelhet och minnesv\xE4rdhet:",
        text: "V\xE4lj ett namn som \xE4r kort, l\xE4tt att stava och enkelt att uttala. Det g\xF6r det m\xFCjligt f\xF6r bes\xF6kare att enkelt komma ih\xE5g och \xE5terv\xE4nda till din webbplats."
      },
      {
        title: "Varum\xE4rkes\xF6verensst\xE4mmelse:",
        text: "Se till att din dom\xE4n speglar ditt varum\xE4rke eller f\xF6retag. Undvik namn som kan f\xF6rv\xE4xlas med andra och v\xE4lj ett som st\xE4rker din unika identitet."
      },
      {
        title: "SEO och framtida tillv\xE4xt:",
        text: "T\xE4nk p\xE5 hur ditt val p\xE5verkar s\xF6kmotoroptimering och din potential f\xF6r framtida expansion."
      },
      {
        title: "Var kreativ med din dom\xE4n\xE4ndelse",
        text: "Om dom\xE4nnamnet du vill ha redan \xE4r taget, oroa dig inte \u2013 det \xE4r den perfekta m\xF6jligheten att vara kreativ med din \xE4ndelse."
      },
      {
        title: "",
        text: "Hos Kraken Hosting erbjuder vi \xF6ver 1 500 dom\xE4n\xE4ndelser att v\xE4lja mellan. Bl\xE4ddra ner f\xF6r att utforska v\xE5ra f\xF6rsta\xE5rsserbjudanden och hitta det perfekta alternativet f\xF6r att lansera din nya webbplats idag."
      }
    ],
    quote: "Vi uppfann inte hosting, men vi omdefinierar vad det ska vara."
  },
  TLDGridSection: {
    title: 'S\xE4kra din digitala identitet p\xE5 <span style="color: #8b5cf6;">krakenhosting.io</span>',
    cta_button: "Best\xE4ll nu",
    tlds: [
      {
        name: ".se",
        description: "Bygg f\xF6rtroende med en .SE-dom\xE4n Sveriges egen toppdom\xE4n. Perfekt f\xF6r svenska webbplatser som vill bygga en p\xE5litlig och lokal online-n\xE4rvaro.",
        price: "Endast 5 SEK f\xF6r det f\xF6rsta \xE5ret!",
        renewal: "F\xF6rnyas till 219 SEK/\xE5r",
        promo: "Gratis f\xF6r livet med hosting"
      },
      {
        name: ".com",
        description: "V\xE4rldens ledande dom\xE4n\xE4ndelse. Registrera den p\xE5 Krakenhosting.io f\xF6r...",
        price: "Endast \u20AC7 f\xF6r det f\xF6rsta \xE5ret!",
        renewal: "F\xF6rnyas till \u20AC20/\xE5r",
        promo: "Gratis f\xF6r livet med hosting"
      },
      {
        name: ".online",
        description: "Det perfekta matchet f\xF6r ditt varum\xE4rke: Det blir inte tydligare \xE4n .ONLINE. Just nu till ett bra introduktionspris f\xF6r det f\xF6rsta \xE5ret.",
        price: "Endast \u20AC9 f\xF6r det f\xF6rsta \xE5ret!",
        renewal: "F\xF6rnyas till \u20AC43,61/\xE5r",
        promo: "F\xF6rnya Hosting och f\xE5 50% av det vanliga priset"
      },
      {
        name: ".org",
        description: "Det perfekta matchet f\xF6r ditt varum\xE4rke: Det blir inte tydligare \xE4n .ONLINE. Just nu till ett bra introduktionspris f\xF6r det f\xF6rsta \xE5ret.",
        price: "Endast \u20AC9,20 f\xF6r det f\xF6rsta \xE5ret!",
        renewal: "",
        promo: "Gratis f\xF6r livet med hosting"
      },
      {
        name: ".nu",
        description: "En av Sveriges mest popul\xE4ra TLD:er. Engagera dina bes\xF6kare med en .nu-dom\xE4n.",
        price: "Endast 139 SEK f\xF6r det f\xF6rsta \xE5ret!",
        renewal: "F\xF6rnyas till 210 SEK/\xE5r",
        promo: "Gratis f\xF6r livet med hosting"
      },
      {
        name: ".shop",
        description: "Byggt f\xF6r detaljhandel. B\xF6rja s\xE4lja idag med en .SHOP-dom\xE4n.",
        price: "Endast \u20AC27,82 f\xF6r det f\xF6rsta \xE5ret!",
        renewal: "F\xF6rnyas till \u20AC38,99/\xE5r",
        promo: "F\xF6rnya Hosting och f\xE5 50% av det vanliga priset"
      },
      {
        name: ".co",
        description: "Det globala valet f\xF6r f\xF6retag. En av v\xE4rldens mest betrodda TLD:er.",
        price: "Endast \u20AC37,13 f\xF6r det f\xF6rsta \xE5ret!",
        renewal: "F\xF6rnyas till 38,98/\xE5r",
        promo: "F\xF6rnya Hosting och f\xE5 50% av det vanliga priset"
      },
      {
        name: ".eu",
        description: "Den officiella TLD:n f\xF6r Europa. Utformad f\xF6r f\xF6retag som riktar sig mot EU-marknaden.",
        price: "Endast \u20AC9,21 f\xF6r det f\xF6rsta \xE5ret!",
        renewal: "F\xF6rnyas till 17,88/\xE5r",
        promo: "Gratis f\xF6r livet med hosting"
      }
    ]
  },
  StartupSection: {
    title: "Professionell hosting f\xF6r startups till ett oslagbart pris",
    description: "Varje stort varum\xE4rke b\xF6rjade n\xE5gonstans. P\xE5 Kraken Hosting tror vi att en stram budget inte ska vara ett hinder f\xF6r din digitala framg\xE5ng. Det \xE4r d\xE4rf\xF6r vi har gjort det m\xF6jligt f\xF6r dig att s\xE4kra b\xE5de din dom\xE4n och webbhosting f\xF6r bara n\xE5gra euro.",
    emphasis: "F\xE5 den professionella n\xE4rvaro ditt f\xF6retag f\xF6rtj\xE4nar utan de h\xF6ga initiala kostnaderna.",
    slogan: "V\xE5ra verktyg. Din vision. Obegr\xE4nsade m\xF6jligheter."
  },
  HostingPlansSection: {
    plans: [
      {
        name: "Delad Starter",
        description: "Den idealiska utg\xE5ngspunkten f\xF6r din digitala resa",
        save_badge: "Du sparar 75%",
        price: "\u20AC9",
        renewal: "Sedan \u20AC 6.99/m\xE5n.",
        features: [
          "Gratis dom\xE4n",
          "1 webbplats",
          "Webbplatsbyggare",
          "3 e-postkonton",
          "50 GB SSD-lagring",
          "Daglig backup",
          "SSL-certifikat",
          "Enklicksinstallerare"
        ]
      },
      {
        name: "Growster",
        description: "Ditt f\xF6retag v\xE4xer, och din webbplats borde ocks\xE5 g\xF6ra det. Growster-planen \xE4r utformad f\xF6r de som har vuxit fr\xE5n grunderna och beh\xF6ver mer kraft",
        save_badge: "Du sparar 86%",
        price: "\u20AC20",
        renewal: "Sedan 11.99/m\xE5n.",
        features: [
          "Gratis dom\xE4n",
          "5 webbplatser",
          "Webbplatsbyggare",
          "30 e-postkonton",
          "100 GB SSD-lagring",
          "Daglig backup",
          "SSL-certifikat",
          "Enklicksinstallerare"
        ]
      },
      {
        name: "Entrepreneur",
        description: "V\xE5r Entrepreneur-plan ger den professionella grund som ditt v\xE4xande f\xF6retag kr\xE4ver. Den \xE4r balanserad f\xF6r prestanda och tillf\xF6rlitlighet, vilket ger dig den edge du beh\xF6ver f\xF6r att sticka ut p\xE5 en konkurrensutsatt marknad.",
        save_badge: "Du sparar 75%",
        price: "\u20AC50",
        renewal: "Sedan 16.99/m\xE5n.",
        features: [
          "Gratis dom\xE4n",
          "20 webbplatser",
          "Webbplatsbyggare",
          "50 e-postkonton",
          "200 GB SSD-lagring",
          "Daglig backup",
          "SSL-certifikat",
          "Enklicksinstallerare"
        ]
      },
      {
        name: "Kraken",
        description: "O\xF6vertr\xE4ffad kraft f\xF6r elitprojekt. Kraken \xE4r byggd f\xF6r h\xF6g trafik och total prestanda. Vi ger verktygen; du ger visionen.",
        save_badge: "Du sparar 75%",
        price: "\u20AC75",
        renewal: "Sedan 19.99/m\xE5n.",
        features: [
          "Gratis dom\xE4n",
          "50 webbplatser",
          "Webbplatsbyggare",
          "Obegr\xE4nsade e-postkonton",
          "250 GB SSD-lagring",
          "Daglig backup",
          "SSL-certifikat",
          "Enklicksinstallerare"
        ]
      }
    ],
    billing_cycle: "\xC5rlig fakturering",
    first_year: "F\xF6rsta \xE5ret",
    managed_text: "Hanterad server",
    cta_button: "Best\xE4ll nu"
  },
  SslCertificatesSection: {
    header_small: "SSL-certifikat \u2013 S\xE4kerhet du kan lita p\xE5",
    title: "Skydda dina kunders data med branschstandardiserad kryptering.",
    description: "Ett SSL-certifikat \xE4r en viktig s\xE4kerhetstj\xE4nst som krypterar trafiken mellan din webbplats och dina bes\xF6kare. Detta om\xF6jligg\xF6r f\xF6r obeh\xF6riga parter att avlyssna k\xE4nslig information, som inloggningsuppgifter eller kreditkortsdetaljer.",
    features: [
      "Bygg f\xF6rtroende: Visa dina bes\xF6kare att deras s\xE4kerhet \xE4r din prioritet.",
      "SEO-f\xF6rdelar: Google och andra s\xF6kmotorer f\xF6redrar s\xE4kra webbplatser.",
      "Komplett skydd: Kryptering f\xF6r varje byte av data som \xF6verf\xF6rs."
    ],
    read_more: "L\xE4s mer >"
  },
  DomainSupportSection: {
    title: "24/7 Live-support",
    description: "K\xE4mpar du? V\xE5ra hosting-proffs finns tillg\xE4ngliga f\xF6r att hj\xE4lpa dig via live-chatt. Oavsett om det \xE4r f\xF6rsta g\xE5ngen du st\xE4ller in eller om ett problem beh\xF6ver l\xF6sas, kan vi hj\xE4lpa med alla krav som kan uppst\xE5. Kontakta oss nu och l\xE5t oss g\xF6ra processen enkel!"
  },
  DomainFAQSection: {
    title: 'Vanliga fr\xE5gor om <span class="text-[#bff747]">dom\xE4ner</span>',
    subtitle: "F\xE5 tydliga svar om v\xE5ra hosting-tj\xE4nster och l\xE5t krakenhosting.io hj\xE4lpa dig direkt.",
    questions: [
      {
        question: "Vad \xE4r ett dom\xE4nnamn?",
        answer: "Ett dom\xE4nnamn \xE4r din unika adress p\xE5 internet (som krakenhosting.io). Det fungerar som porten till din webbplats, vilket g\xF6r det l\xE4tt f\xF6r bes\xF6kare att hitta dig utan att beh\xF6va komma ih\xE5g komplexa IP-adresser."
      },
      {
        question: "Hur k\xF6per jag ett dom\xE4nnamn?",
        answer: "Det \xE4r enkelt att k\xF6pa en dom\xE4n! Anv\xE4nd helt enkelt s\xF6kf\xE4ltet h\xF6gst upp p\xE5 denna sida f\xF6r att kontrollera om ditt \xF6nskade namn \xE4r tillg\xE4ngligt. Om det \xE4r det, l\xE4gg till det i din varukorg, slutf\xF6r kassan, s\xE5 \xE4r det ditt!"
      },
      {
        question: "Jag har ett dom\xE4nnamn hos en annan registrar. Kan jag \xF6verf\xF6ra det till krakenhosting.io?",
        answer: "Ja, absolut. Du kan \xF6verf\xF6ra dina befintliga dom\xE4ner till Kraken Hosting. Processen \xE4r enkel: l\xE5s upp din dom\xE4n hos din nuvarande registrar, skaffa EPP/Auth-koden och initiera \xF6verf\xF6ringen fr\xE5n v\xE5r kontrollpanel."
      },
      {
        question: "Vad \xE4r dom\xE4nintegritet och beh\xF6ver jag det?",
        answer: "Dom\xE4nintegritetsskydd d\xF6ljer dina personliga kontaktuppgifter (namn, e-post, adress) fr\xE5n den offentliga WHOIS-databasen. Vi rekommenderar det starkt f\xF6r att f\xF6rhindra spam, identitetsst\xF6ld och o\xF6nskade f\xF6rfr\xE5gningar."
      },
      {
        question: "Hur m\xE5nga dom\xE4nnamn kan jag hosta med KrakenHosting?",
        answer: "Beroende p\xE5 ditt hosting-plan kan du hosta fr\xE5n en enskild dom\xE4n till obegr\xE4nsade dom\xE4ner. V\xE5r 'Kraken'-plan till\xE5ter till exempel 50 webbplatser."
      },
      {
        question: "Hur v\xE4ljer jag ett bra dom\xE4nnamn?",
        answer: "H\xE5ll det kort, minnesv\xE4rt och l\xE4tt att stava. Undvik bindestreck och siffror om m\xF6jligt. F\xF6rs\xF6k inkludera nyckelord relevanta f\xF6r ditt varum\xE4rke eller bransch, och v\xE4lj en l\xE4mplig \xE4ndelse (.com, .io, .se, etc.)."
      },
      {
        question: "N\xE4r jag v\xE4l registrerat en dom\xE4n, kan jag \xE4ndra den senare?",
        answer: "Nej, n\xE4r en dom\xE4n v\xE4l \xE4r registrerad kan du inte \xE4ndra namnet sj\xE4lv. Du kan dock registrera en ny dom\xE4n och omdirigera den gamla, eller helt enkelt b\xF6rja anv\xE4nda den nya. V\xE4lj noggrant!"
      },
      {
        question: "Hur kontrollerar jag dom\xE4ntillg\xE4nglighet?",
        answer: "Anv\xE4nd v\xE5rt dom\xE4ns\xF6kningsverktyg h\xF6gst upp p\xE5 denna sida. Ange ditt \xF6nskade namn, s\xE5 kontrollerar vi omedelbart dess tillg\xE4nglighet \xF6ver hundratals \xE4ndelser."
      },
      {
        question: "Hur mycket kostar ett dom\xE4nnamn?",
        answer: "Dom\xE4npriser varierar beroende p\xE5 \xE4ndelse (TLD). Vi erbjuder konkurrenskraftiga priser, med vissa dom\xE4ner som b\xF6rjar p\xE5 s\xE5 lite som \u20AC1.99/\xE5r. Kolla v\xE5r pristabell f\xF6r specifika TLD-kostnader."
      }
    ]
  },
  DomainVisionSection: {
    title: "Sl\xE4pp l\xF6s din vision. Vi sk\xF6ter resten.",
    subtitle: "Vi vet att s\xE4kerhet och integritet \xE4r viktigt f\xF6r dig. Det \xE4r d\xE4rf\xF6r Kraken Hosting har t\xE4nkt p\xE5 absolut allt, s\xE5 att du, v\xE5r kund, kan fokusera p\xE5 det du g\xF6r b\xE4st: din vision, dina f\xF6rs\xE4ljningar, ditt budskap. L\xE5t oss ta hand om din webbplats, webbhosting och allt d\xE4remellan."
  }
};

// translations/footer/en.json
var en_default10 = {
  branding: {
    text: "KRAKEN",
    suffix: "HOSTING",
    tagline_1: "Where the signal fades, we amplify.",
    tagline_2: "Kraken Media: Unlocking the unseen"
  },
  newsletter: {
    placeholder: "Sign up for special offers",
    button: "Submit"
  },
  columns: {
    quick_links: {
      title: "Quick Link",
      items: {
        shared: "Shared Hosting",
        vps: "VPS Hosting",
        managed: "Managed Server",
        about: "About Us",
        contact: "Contact Us"
      }
    },
    legal: {
      title: "Legal",
      items: {
        terms: "Terms & Conditions",
        aup: "Acceptable Use Policy",
        sla: "Service Level Agreement",
        privacy: "Privacy Policy",
        copyright: "Copyright & Disclaimer"
      }
    },
    questions: {
      title: "Have Questions?",
      email_label: "E-mail:"
    },
    accept: {
      title: "We accept"
    }
  },
  copyright: "Copyright \xA9 Krakenhosting{year} All Rights Reserved"
};

// translations/footer/sv.json
var sv_default10 = {
  branding: {
    text: "KRAKEN",
    suffix: "HOSTING",
    tagline_1: "D\xE4r signalen bleknar, vi f\xF6rst\xE4rker.",
    tagline_2: "Kraken Media: L\xE5ser upp det osedda"
  },
  newsletter: {
    placeholder: "Registrera dig f\xF6r specialerbjudanden",
    button: "Skicka"
  },
  columns: {
    quick_links: {
      title: "Snabbl\xE4nkar",
      items: {
        shared: "Delad hosting",
        vps: "VPS-hosting",
        managed: "Hanterad server",
        about: "Om oss",
        contact: "Kontakta oss"
      }
    },
    legal: {
      title: "Juridiskt",
      items: {
        terms: "Allm\xE4nna villkor",
        aup: "Policy f\xF6r acceptabel anv\xE4ndning",
        sla: "Serviceniv\xE5avtal",
        privacy: "Integritetspolicy",
        copyright: "Copyright och ansvarsfriskrivning"
      }
    },
    questions: {
      title: "Har du fr\xE5gor?",
      email_label: "E-post:"
    },
    accept: {
      title: "Vi accepterar"
    }
  },
  copyright: "Copyright \xA9 Krakenhosting{year} Alla r\xE4ttigheter reserverade"
};

// translations/home/en.json
var en_default11 = {
  SiteMetadata: {
    title: "Kraken Hosting",
    description: "Premium hosting solutions for your business"
  },
  HomeMetadata: {
    title: "Web Hosting - Kraken Hosting",
    description: "Premium hosting solutions for your business"
  },
  Hero: {
    title: "Hosting",
    title_highlight: "Without Limits",
    subtitle: "Take your Digital presence to the next level with our LiteSpeed Hosting plans and experience our 5x faster loading times than competing services. We love to get compared.",
    cta_primary: "View plans",
    features: [
      "99.99% Uptime Guarantee",
      "Enjoy Unlimited Bandwidth",
      "Free DDoS Protection",
      "24/7 Expert Support"
    ],
    pricing: {
      first_year: "First year",
      price: "\u20AC9.00",
      period: "per year",
      original_price: "\u20AC54.00 per year"
    },
    ready_text: "Ready to join the next level of hosting?",
    get_started_from: "Get Started from only",
    price_suffix: "/Month",
    bottom_icons: {
      bandwidth: "Unlimited Bandwidth & Databases",
      ddos: "Free DDoS Protection",
      wordpress: "Free WordPress Manager & SSL"
    }
  },
  DomainSearch: {
    title: "Everything starts with a <span>domain name...</span>",
    subtitle: "Register unique, memorable domains in seconds.",
    placeholder: "Get the best domain for your website",
    cta_button: "Search",
    searching: "Searching...",
    results: {
      available: "{domain} is available!",
      unavailable: "{domain} is already registered."
    },
    tlds: {
      se: {
        price: "Register: \u20AC0.46",
        promo: "Free for life with Hosting"
      },
      com: {
        price: "Register: \u20AC7",
        promo: "Free for life with Hosting"
      },
      es: {
        price: "Register: \u20AC1.99",
        promo: "Free for life with Hosting"
      }
    }
  },
  PricingPlans: {
    title: "Web Hosting Plans That Scale With You",
    subtitle: "Web hosting options designed for speed, uptime, and global infrastructure reliability.",
    managed_server: "Managed server",
    order_now: "Order now",
    plans: {
      shared_mini: {
        name: "Shared Mini",
        description: "Start smart. Build fast. Grow with a partner you can trust.",
        price: "\u20AC3.99",
        period: "per month",
        original_price: "\u20AC54.00 per year",
        first_year: "First Year",
        features: []
      },
      vps_basic: {
        name: "VPS Basic",
        description: "Perfect affordable hosting for beginners",
        price: "\u20AC9.00",
        period: "/month",
        original_price: "\u20AC110.00 per year",
        features: []
      },
      growster: {
        name: "Growster",
        description: "Advanced resources for expanding projects.",
        price: "\u20AC11.99",
        period: "per month",
        original_price: "\u20AC220.00 per year",
        first_year: "First Year",
        features: []
      }
    }
  },
  UltraFastHosting: {
    title: "The Only Hosting Provider You'll Need",
    subtitle: "All hosting types with the features you'll need. One platform. Ready to deploy, scale, and grow.",
    badge: "UltraFast",
    feature_title: "Up to 20x Faster Than Traditional Web Hosting",
    feature_description: "Your site loads instantly, runs smoother, and ranks higher, thanks to AMD 4.2GHz CPUs, NVMe SSDs, PCIe Gen 5 architecture, 1 Gbps server throughput, and 8+ globally distributed data centers.",
    icons: {
      global_data_centers: "Global Data Centers",
      litespeed_servers: "LiteSpeed Servers",
      nvme_ssds: "NVMe SSDs"
    },
    security: {
      badge: "Kraken 360",
      title: "Kraken 360 - Security You Can Trust",
      description: "From SSL encryption to DDoS defense and real-time monitoring, firewall protection, Kraken hosting keeps your website safe. Stay online, secure, and always protected.",
      features: {
        ddos: "DDoS protection",
        monitoring: "Real-time Monitoring",
        ssl: "free SSL"
      }
    }
  },
  CoreFeatures: {
    ssl: {
      title: "Free SSL Certificate",
      description: "We provide a free 'Let's Encrypt' SSL certificate, instantly boosting SEO with Google."
    },
    updates: {
      title: "Security & Updates",
      description: "We automatically update your instances & their plugins to the latest version & patch against common exploits."
    },
    moneyback: {
      title: "Money Back Guarantee",
      description: "Try our hosting risk-free. If it's not right for you, get a full refund within 30 days."
    }
  },
  MigrationServices: {
    floating_text: "Wow that was easy...",
    title: "Free Migration Services",
    description: "Kraken Hosting is committed to making your website transfer from ANY provider absolutely hassle-free! At Kraken Hosting we want you to get up and running fast. Thats why you get a 100% worry-free, no-cost account migration by our experts.",
    support_title: "24/7/ 365 Support team!",
    cta_text: "Migrate to kraken Hosting today ..."
  },
  MigrationSupport: {
    title: "24/7 Live Support",
    description: "Struggling? Our hosting professionals are readily available to help you through Live Chat. No matter if it's your first time setting up or an issue needs resolving, we can assist with any Shared Hosting requirement that may arise. Reach out now and let us make the web hosting process easy!",
    live_chat: "24/7 Live phone and chat Support",
    ticket: "Ticket Support"
  },
  NextGenHosting: {
    title: "Next-Generation Hosting Built for Speed and Growth",
    subtitle: "One platform with optimized stack, managed security, pro tooling, and 24/7 help to keep your projects moving.",
    features: {
      ssd: {
        title: "SSD & NVMe Hosting",
        description: "Experience ultra-fast performance with our NVMe hosting, delivering rapid data access and unmatched reliability."
      },
      cache: {
        title: "Built-In Cache",
        description: "Boost your site speed with built-in caching. Varnish, Redis, and Memcached work together to deliver faster page loads, lower CPU usage, and smoother performance for all applications."
      },
      stack: {
        title: "Optimized Stack",
        description: "Our stack includes Apache and NGINX as web servers, PHP-FPM and MySQL/MariaDB as databases for better performance."
      },
      php: {
        title: "PHP Versions",
        description: "We support PHP 5.6.x and the latest versions of PHP 8.x so you can test compatibility and switch versions accordingly."
      },
      uptime: {
        title: "99.99% Uptime",
        description: "True hosting with no single point of failure. Our hosting dynamically move, balance and tune the clients instances to guarantee an extraordinary uptime."
      },
      hardware: {
        title: "Ultra Optimized",
        description: "Built on SuperMicro hardware with AMD EPYC 4.2GHz CPUs, offering unmatched performance and redundancy across network, power, and storage."
      }
    }
  },
  VisionSection: {
    title: "Unleash Your Vision. We Handle the Rest.",
    subtitle: "We know security and integrity are important to you. That's why Kraken Hosting has thought of absolutely everything, so you, our client, can focus on what you do best: your vision, your sales, your message. Let us take care of your website, web hosting and everything in between.",
    banner: {
      title: "Migrate to the Perfect Managed Hosting for Free!",
      description: "Everything associated with your website is perfectly copied, re-installed, and re-configured on your new server, With the least impact to your website and email services.",
      cta_button: "Choose Plan",
      guarantee: "30 Day Money-back Guarantee"
    }
  }
};

// translations/home/sv.json
var sv_default11 = {
  SiteMetadata: {
    title: "Kraken Hosting",
    description: "Premium hostingl\xF6sningar f\xF6r ditt f\xF6retag"
  },
  HomeMetadata: {
    title: "Webbhosting - Kraken Hosting",
    description: "Premium hostingl\xF6sningar f\xF6r ditt f\xF6retag"
  },
  Hero: {
    title: "Hosting",
    title_highlight: "Utan Gr\xE4nser",
    subtitle: "Ta din digitala n\xE4rvaro till n\xE4sta niv\xE5 med v\xE5ra LiteSpeed-hostingplaner och upplev v\xE5ra 5x snabbare laddningstider \xE4n konkurrerande tj\xE4nster. Vi \xE4lskar att bli j\xE4mf\xF6rda.",
    cta_primary: "Se planer",
    features: [
      "99.99% Upptidsgaranti",
      "Njut av obegr\xE4nsad bandbredd",
      "Gratis DDoS-skydd",
      "24/7 Expert Support"
    ],
    pricing: {
      first_year: "F\xF6rsta \xE5ret",
      price: "\u20AC9.00",
      period: "per \xE5r",
      original_price: "\u20AC54.00 per \xE5r"
    },
    ready_text: "Redo att ta din hosting till n\xE4sta niv\xE5?",
    get_started_from: "Kom ig\xE5ng fr\xE5n bara",
    price_suffix: "/M\xE5nad",
    bottom_icons: {
      bandwidth: "Obegr\xE4nsad bandbredd och databaser",
      ddos: "Gratis DDoS-skydd",
      wordpress: "Gratis WordPress Manager och SSL"
    }
  },
  DomainSearch: {
    title: "Allt b\xF6rjar med ett <span>dom\xE4nnamn...</span>",
    subtitle: "Registrera unika, minnesv\xE4rda dom\xE4ner p\xE5 sekunder.",
    placeholder: "Hitta den b\xE4sta dom\xE4nen f\xF6r din hemsida",
    cta_button: "S\xF6k",
    searching: "S\xF6ker...",
    results: {
      available: "{domain} \xE4r tillg\xE4nglig!",
      unavailable: "{domain} \xE4r redan registrerad."
    },
    tlds: {
      se: {
        price: "Registrera: \u20AC0.46",
        promo: "Gratis f\xF6r livet med Hosting"
      },
      com: {
        price: "Registrera: \u20AC7",
        promo: "Gratis f\xF6r livet med Hosting"
      },
      es: {
        price: "Registrera: \u20AC1.99",
        promo: "Gratis f\xF6r livet med Hosting"
      }
    }
  },
  PricingPlans: {
    title: "Webbhostingplaner som v\xE4xer med dig",
    subtitle: "Webbhostingalternativ utformade f\xF6r hastighet, upptid och global infrastrukturp\xE5litlighet.",
    managed_server: "Hanterad server",
    order_now: "Best\xE4ll nu",
    plans: {
      shared_mini: {
        name: "Shared Mini",
        description: "B\xF6rja smart. Bygg snabbt. V\xE4x med en partner du kan lita p\xE5.",
        price: "\u20AC3.99",
        period: "per m\xE5nad",
        original_price: "\u20AC54.00 per \xE5r",
        first_year: "F\xF6rsta \xE5ret",
        features: []
      },
      vps_basic: {
        name: "VPS Basic",
        description: "Perfekt prisv\xE4rd hosting f\xF6r nyb\xF6rjare",
        price: "\u20AC9.00",
        period: "/m\xE5nad",
        original_price: "\u20AC110.00 per \xE5r",
        features: []
      },
      growster: {
        name: "Growster",
        description: "Avancerade resurser f\xF6r expanderande projekt.",
        price: "\u20AC11.99",
        period: "per m\xE5nad",
        original_price: "\u20AC220.00 per \xE5r",
        first_year: "F\xF6rsta \xE5ret",
        features: []
      }
    }
  },
  UltraFastHosting: {
    title: "Den enda hosting-leverant\xF6ren du beh\xF6ver",
    subtitle: "Alla hosting-typer med de funktioner du beh\xF6ver. En plattform. Redo att distribuera, skala och v\xE4xa.",
    badge: "UltraFast",
    feature_title: "Upp till 20x snabbare \xE4n traditionell webbhosting",
    feature_description: "Din webbplats laddas direkt, fungerar smidigare och rankas h\xF6gre, tack vare AMD 4.2GHz-processorer, NVMe SSD, PCIe Gen 5-arkitektur, 1 Gbps serverkapacitet och 8+ globalt distribuerade datacenter.",
    icons: {
      global_data_centers: "Globala datacenter",
      litespeed_servers: "LiteSpeed-servrar",
      nvme_ssds: "NVMe SSD"
    },
    security: {
      badge: "Kraken 360",
      title: "Kraken 360 - S\xE4kerhet du kan lita p\xE5",
      description: "Fr\xE5n SSL-kryptering till DDoS-f\xF6rsvar och realtids\xF6vervakning, brandv\xE4ggsskydd, Kraken hosting h\xE5ller din webbplats s\xE4ker. H\xE5ll dig online, s\xE4ker och alltid skyddad.",
      features: {
        ddos: "DDoS-skydd",
        monitoring: "Realtids\xF6vervakning",
        ssl: "gratis SSL"
      }
    }
  },
  CoreFeatures: {
    ssl: {
      title: "Gratis SSL-certifikat",
      description: "Vi tillhandah\xE5ller ett gratis 'Let's Encrypt' SSL-certifikat som omedelbart f\xF6rb\xE4ttrar din SEO hos Google."
    },
    updates: {
      title: "S\xE4kerhet och uppdateringar",
      description: "Vi uppdaterar automatiskt dina instanser och deras plugins till den senaste versionen och patchar mot vanliga s\xE4kerhetsproblem."
    },
    moneyback: {
      title: "Pengarna-tillbaka-garanti",
      description: "Prova v\xE5r hosting riskfritt. Om det inte \xE4r r\xE4tt f\xF6r dig, f\xE5 en full \xE5terbetalning inom 30 dagar."
    }
  },
  MigrationServices: {
    floating_text: "Wow det var enkelt...",
    title: "Gratis migreringstj\xE4nster",
    description: "Kraken Hosting \xE4r fast beslutna att g\xF6ra din webbplats\xF6verf\xF6ring fr\xE5n VALfri leverant\xF6r absolut problemfri! P\xE5 Kraken Hosting vill vi att du ska komma ig\xE5ng snabbt. Det \xE4r d\xE4rf\xF6r du f\xE5r en 100% bekymmersfri, kostnadsfri kontomigrering av v\xE5ra experter.",
    support_title: "24/7/ 365 Supportteam!",
    cta_text: "Migrera till Kraken Hosting idag..."
  },
  MigrationSupport: {
    title: "24/7 Live-support",
    description: "K\xE4mpar du? V\xE5ra hosting-proffs finns tillg\xE4ngliga f\xF6r att hj\xE4lpa dig via live-chat. Oavsett om det \xE4r f\xF6rsta g\xE5ngen du st\xE4ller in eller om ett problem beh\xF6ver l\xF6sas, kan vi hj\xE4lpa med alla delade hosting-krav som kan uppst\xE5. Kontakta oss nu och l\xE5t oss g\xF6ra webbhosting-processen enkel!",
    live_chat: "24/7 Live telefon- och chatt-support",
    ticket: "Biljett-support"
  },
  NextGenHosting: {
    title: "N\xE4sta generations hosting byggd f\xF6r hastighet och tillv\xE4xt",
    subtitle: "En plattform med optimerad stack, hanterad s\xE4kerhet, proffsverktyg och 24/7 hj\xE4lp f\xF6r att h\xE5lla dina projekt ig\xE5ng.",
    features: {
      ssd: {
        title: "SSD & NVMe-hosting",
        description: "Upplev ultrah\xF6g prestanda med v\xE5r NVMe-hosting, som levererar snabb data\xE5tkomst och o\xF6vertr\xE4ffad tillf\xF6rlitlighet."
      },
      cache: {
        title: "Inbyggd cache",
        description: "\xD6ka din webbplatshastighet med inbyggd caching. Varnish, Redis och Memcached arbetar tillsammans f\xF6r att leverera snabbare sidladdningar, l\xE4gre CPU-anv\xE4ndning och smidigare prestanda f\xF6r alla applikationer."
      },
      stack: {
        title: "Optimerad stack",
        description: "V\xE5r stack inkluderar Apache och NGINX som webbservrar, PHP-FPM och MySQL/MariaDB som databaser f\xF6r b\xE4ttre prestanda."
      },
      php: {
        title: "PHP-versioner",
        description: "Vi st\xF6der PHP 5.6.x och de senaste versionerna av PHP 8.x s\xE5 att du kan testa kompatibilitet och v\xE4xla versioner efter behov."
      },
      uptime: {
        title: "99.99% Upptid",
        description: "True hosting utan enskild felpunkt. V\xE5r hosting flyttar, balanserar och finjusterar dynamiskt klientinstanser f\xF6r att garantera extraordin\xE4r upptid."
      },
      hardware: {
        title: "Ultraoptimerad",
        description: "Byggd p\xE5 SuperMicro-h\xE5rdvara med AMD EPYC 4.2GHz-processorer, som erbjuder o\xF6vertr\xE4ffad prestanda och redundans \xF6ver n\xE4tverk, str\xF6m och lagring."
      }
    }
  },
  VisionSection: {
    title: "Sl\xE4pp l\xF6s din vision. Vi sk\xF6ter resten.",
    subtitle: "Vi vet att s\xE4kerhet och integritet \xE4r viktigt f\xF6r dig. Det \xE4r d\xE4rf\xF6r Kraken Hosting har t\xE4nkt p\xE5 absolut allt, s\xE5 att du, v\xE5r kund, kan fokusera p\xE5 det du g\xF6r b\xE4st: din vision, dina f\xF6rs\xE4ljningar, ditt budskap. L\xE5t oss ta hand om din webbplats, webbhosting och allt d\xE4remellan.",
    banner: {
      title: "Migrera till den perfekta hanterade hostingen gratis!",
      description: "Allt som \xE4r associerat med din webbplats kopieras perfekt, installeras om och konfigureras om p\xE5 din nya server, med minsta m\xF6jliga p\xE5verkan p\xE5 dina webbplats- och e-posttj\xE4nster.",
      cta_button: "V\xE4lj plan",
      guarantee: "30 dagars pengarna-tillbaka-garanti"
    }
  }
};

// translations/kraken-secure-web/en.json
var en_default12 = {
  KrakenSecureWebMetadata: {
    title: "Kraken Secure Web - Kraken Hosting",
    description: "Secure your website with Kraken Secure Web SSL/TLS certificates. Enhanced security, better SEO, and increased trust."
  },
  KrakenSecureWebHero: {
    title: "We protect your data and guarantee your anonymity",
    description: " ",
    features: {
      security: {
        title: "100% anonymous"
      },
      seo: {
        title: "No Personal Info Required"
      },
      padlock: {
        title: "Malware removal"
      }
    }
  },
  KrakenSecureWebBenefits: {
    title: "Why you need to protect your website from hackers",
    blocks: {
      trust_credibility: {
        title: "Trust and Credibility",
        description: "In an era of increasing digital threats, a standard hosting plan isn't always enough. Kraken Secure provides a fortified layer of defense designed specifically for users who demand absolute privacy and resilience. Here is why Kraken Secure is the ultimate choice for your digital assets:"
      },
      threat_mitigation: {
        title: "Proactive Threat Mitigation",
        description: "We don\u2019t just react to attacks; we prevent them. Our infrastructure is designed to identify and neutralize malicious traffic, protecting your site from hackers and DDoS attempts before they reach your front door."
      },
      data_integrity: {
        title: "Ironclad Data Integrity",
        description: "By combining advanced server-side hardening with industry-leading encryption, we ensure that your sensitive data remains yours. Your information is stored in high-security offshore environments, far beyond the reach of unauthorized interference."
      },
      sovereignty: {
        title: "Operational Sovereignty",
        description: "Most security providers bow to external pressure or meritless complaints. Kraken Secure is built on the principle of a free internet, ensuring your services stay online regardless of the noise or takedown attempts from third parties."
      },
      performance_trust: {
        title: "Maximum Performance & Trust",
        description: "Security shouldn't slow you down. Our optimization ensures that while your site is locked down tight, it still delivers lightning-fast load times, while the included SSL/TLS protocols signal immediate trust to your visitors."
      }
    }
  },
  KrakenSecureWebInstallation: {
    headline_line1: "Don't leave your website's survival to chance.",
    headline_line2: "Fortify your presence with <green>Krakenhosting.io</green>",
    headline_line3: "Secure web.",
    pricing: {
      title: "Kraken Secure Web",
      subtitle: "Scan and remove security threats",
      from: "From",
      price: "\u20AC11",
      period: "/month",
      features: [
        "DAILY MALWARE SCANNING WITH AUTOMATIC REMOVAL",
        "COMPREHENSIVE RISK ANALYSIS",
        "WEEKLY REPORTS ON YOUR SITE'S ACTIVITY",
        "REAL-TIME MONITORING VIA THE CONTROL PAN"
      ],
      duration_option: "12 month - \u20AC110",
      button: "Order now"
    }
  }
};

// translations/kraken-secure-web/sv.json
var sv_default12 = {
  KrakenSecureWebMetadata: {
    title: "Kraken Secure Web - Kraken Hosting",
    description: "S\xE4kra din webbplats med Kraken Secure Web SSL/TLS-certifikat. F\xF6rb\xE4ttrad s\xE4kerhet, b\xE4ttre SEO och \xF6kat f\xF6rtroende."
  },
  KrakenSecureWebHero: {
    title: "Vi skyddar dina data och garanterar din anonymitet",
    description: " ",
    features: {
      security: {
        title: "100% anonym"
      },
      seo: {
        title: "Ingen personlig information kr\xE4vs"
      },
      padlock: {
        title: "Borttagning av skadlig programvara"
      }
    }
  },
  KrakenSecureWebBenefits: {
    title: "Varf\xF6r du beh\xF6ver skydda din webbplats fr\xE5n hackare",
    blocks: {
      trust_credibility: {
        title: "F\xF6rtroende och trov\xE4rdighet",
        description: "I en era av \xF6kande digitala hot \xE4r ett standard-hostingplan inte alltid tillr\xE4ckligt. Kraken Secure ger ett f\xF6rst\xE4rkt skyddslager utformat specifikt f\xF6r anv\xE4ndare som kr\xE4ver absolut integritet och motst\xE5ndskraft. H\xE4r \xE4r varf\xF6r Kraken Secure \xE4r det ultimata valet f\xF6r dina digitala tillg\xE5ngar:"
      },
      threat_mitigation: {
        title: "Proaktiv hotreducering",
        description: "Vi reagerar inte bara p\xE5 attacker; vi f\xF6rebygger dem. V\xE5r infrastruktur \xE4r utformad f\xF6r att identifiera och neutralisera skadlig trafik, och skyddar din webbplats fr\xE5n hackare och DDoS-f\xF6rs\xF6k innan de n\xE5r din d\xF6rr."
      },
      data_integrity: {
        title: "St\xE5lh\xE4rdad dataintegritet",
        description: "Genom att kombinera avancerad serverh\xE4rdning med branschledande kryptering s\xE4kerst\xE4ller vi att dina k\xE4nsliga data f\xF6rblir dina. Din information lagras i h\xF6gs\xE4kerhets offshore-milj\xF6er, l\xE5ngt bort fr\xE5n obeh\xF6rig inblandning."
      },
      sovereignty: {
        title: "Operativ suver\xE4nitet",
        description: "De flesta s\xE4kerhetsleverant\xF6rer b\xF6jer sig f\xF6r externt tryck eller ogrundade klagom\xE5l. Kraken Secure \xE4r byggt p\xE5 principen om ett fritt internet, och s\xE4kerst\xE4ller att dina tj\xE4nster f\xF6rblir online oavsett brus eller st\xE4ngningsf\xF6rs\xF6k fr\xE5n tredje parter."
      },
      performance_trust: {
        title: "Maximal prestanda och f\xF6rtroende",
        description: "S\xE4kerhet b\xF6r inte sakta ner dig. V\xE5r optimering s\xE4kerst\xE4ller att medan din webbplats \xE4r l\xE5st tight, levererar den fortfarande blixtsnabba laddningstider, medan de inkluderade SSL/TLS-protokollen signalerar omedelbart f\xF6rtroende till dina bes\xF6kare."
      }
    }
  },
  KrakenSecureWebInstallation: {
    headline_line1: "L\xE4mna inte din webbplats \xF6verlevnad \xE5t slumpen.",
    headline_line2: "Styrka din n\xE4rvaro med <green>Krakenhosting.io</green>",
    headline_line3: "S\xE4ker webb.",
    pricing: {
      title: "Kraken Secure Web",
      subtitle: "Skanna och ta bort s\xE4kerhetshot",
      from: "Fr\xE5n",
      price: "\u20AC11",
      period: "/m\xE5nad",
      features: [
        "DAGLIG MALWARE-SCANNING MED AUTOMATISK BORTTAGNING",
        "OMFATTANDE RISKANALYS",
        "VECKORAPPORTER OM DIN WEBBPLATS AKTIVITET",
        "REALTIDSOVERVAKNING VIA KONTROLLPANELEN"
      ],
      duration_option: "12 m\xE5nader - \u20AC110",
      button: "Best\xE4ll nu"
    }
  }
};

// translations/managed-server/en.json
var en_default13 = {
  ManagedServerMetadata: {
    title: "Managed Server - Kraken Hosting",
    description: "Kraken 360: Managed Security & Maintenance for your digital presence."
  },
  ManagedServerHero: {
    title: "Kraken 360: Managed Security & Maintenance",
    description: "We don't just manage your server \u2013 we take care of your entire digital presence. Most providers stop at the server door, but we go all the way to ensure your success. With Kraken 360, we don't just manage your server we proactively protect and maintain your entire digital presence.",
    features: {
      managed_security: {
        title: "Managed Security & Maintenance",
        description: "We handle everything from instant security patches to WordPress manual theme updates."
      },
      proactive_protection: {
        title: "Proactive Protection",
        description: "Continuous malware monitoring keeps your site safe from evolving threats."
      },
      focus_business: {
        title: "Focus on Your Business",
        description: "We handle all the technical heavy lifting so you can spend your time where it matters most."
      },
      simple_interface: {
        title: "Simple interface",
        description: "The simple and sleek interface allows you to master Kraken 360 in no time at all"
      }
    }
  },
  ManagedServerHowItWorks: {
    title: "What you get with Kraken 360 Managed Security & Maintenance",
    blocks: {
      installation_support: {
        title: "Installation Support",
        description: "We assist with the entire setup, including building nameservers, installing the server according to your specific needs, and configuring SSL, Apache, IIS, and PHP / .NET functions. We also set up additional firewalls, security plugins, and outgoing SMTP filters."
      },
      monitoring_maintenance: {
        title: "24/7 Monitoring & Maintenance",
        description: "We monitor your digital presence 24/7 using our advanced monitoring system, and if an issue arises, we fix it immediately. For example, if the server stops responding on port 80 and your websites go down, our technicians are alerted instantly to troubleshoot and resolve the issue\u2014day or night. In other words, your digital presence is our priority 365 days a year."
      },
      software_upgrades: {
        title: "Software Upgrades",
        description: "We take full responsibility for the software delivered with your server, such as cPanel, Plesk, and OS distributions, ensuring that these are always updated to the latest versions as soon as they are released."
      },
      support: {
        title: "Kraken 360 Support",
        description: "You can reach one of our technicians directly at any time via our phone support or website chat. This ensures you skip the standard support queue and speak immediately with an expert if you have any questions or concerns regarding your server, software, or website."
      }
    }
  },
  ManagedServerQuestions: {
    title: "Questions about Kraken 360: Managed Security & Maintenance?",
    subtitle: "Fill out the form below and one of our sales representatives will get back to you immediately.",
    left_content: {
      title: "Elevate Your Infrastructure with Kraken 360",
      subtitle: "Expert Management. Unrivaled Security. Guaranteed Peace of Mind.",
      description: "In a world where digital threats evolve by the second, simply having a server isn't enough\u2014you need a fortress. Most providers stop at the hardware, but we take full command of your digital ecosystem. With Kraken 360, you aren't just buying a service; you are gaining a dedicated team of elite technicians committed to your uptime and security."
    },
    pricing_card: {
      header: "Get Started Now \u2013 Maximum Security for Only \u20AC40 /month",
      card_title: "Managed Server",
      card_description: "Complete managed service for your server. Installation, monitoring, 24/7 technical support, and updates.",
      price_prefix: "From.",
      price_value: "\u20AC40",
      price_suffix: "/month",
      dropdown_label: "1 month - \u20AC40",
      button: "Order now"
    }
  }
};

// translations/managed-server/sv.json
var sv_default13 = {
  ManagedServerMetadata: {
    title: "Hanterad server - Kraken Hosting",
    description: "Kraken 360: Hanterad s\xE4kerhet och underh\xE5ll f\xF6r din digitala n\xE4rvaro."
  },
  ManagedServerHero: {
    title: "Kraken 360: Hanterad s\xE4kerhet och underh\xE5ll",
    description: "Vi hanterar inte bara din server \u2013 vi tar hand om hela din digitala n\xE4rvaro. De flesta leverant\xF6rer stannar vid serverd\xF6rren, men vi g\xE5r hela v\xE4gen f\xF6r att s\xE4kerst\xE4lla din framg\xE5ng. Med Kraken 360 hanterar vi inte bara din server, vi proaktivt skyddar och underh\xE5ller hela din digitala n\xE4rvaro.",
    features: {
      managed_security: {
        title: "Hanterad s\xE4kerhet och underh\xE5ll",
        description: "Vi hanterar allt fr\xE5n omedelbara s\xE4kerhetspatchar till manuella WordPress-temuppdateringar."
      },
      proactive_protection: {
        title: "Proaktivt skydd",
        description: "Kontinuerlig \xF6vervakning av skadlig programvara h\xE5ller din webbplats s\xE4ker fr\xE5n utvecklande hot."
      },
      focus_business: {
        title: "Fokusera p\xE5 ditt f\xF6retag",
        description: "Vi hanterar allt tekniskt tungt arbete s\xE5 att du kan spendera din tid d\xE4r det viktigast."
      },
      simple_interface: {
        title: "Enkelt gr\xE4nssnitt",
        description: "Det enkla och eleganta gr\xE4nssnittet l\xE5ter dig bem\xE4stra Kraken 360 p\xE5 nolltid"
      }
    }
  },
  ManagedServerHowItWorks: {
    title: "Vad du f\xE5r med Kraken 360 hanterad s\xE4kerhet och underh\xE5ll",
    blocks: {
      installation_support: {
        title: "Installationssupport",
        description: "Vi hj\xE4lper till med hela installationen, inklusive att bygga namnservrar, installera servern enligt dina specifika behov och konfigurera SSL, Apache, IIS och PHP/.NET-funktioner. Vi st\xE4ller ocks\xE5 in ytterligare brandv\xE4ggar, s\xE4kerhetstill\xE4gg och utg\xE5ende SMTP-filter."
      },
      monitoring_maintenance: {
        title: "24/7 \xF6vervakning och underh\xE5ll",
        description: "Vi \xF6vervakar din digitala n\xE4rvaro 24/7 med v\xE5rt avancerade \xF6vervakningssystem, och om ett problem uppst\xE5r, fixar vi det omedelbart. Om servern till exempel slutar svara p\xE5 port 80 och dina webbplatser g\xE5r ner, v\xE5ra teknikervarnas omedelbart f\xF6r att fels\xF6ka och l\xF6sa problemet \u2013 dag eller natt. Med andra ord \xE4r din digitala n\xE4rvaro v\xE5r prioritet 365 dagar om \xE5ret."
      },
      software_upgrades: {
        title: "Programvaruuppgraderingar",
        description: "Vi tar fullt ansvar f\xF6r programvaran som levereras med din server, som cPanel, Plesk och OS-distributioner, och s\xE4kerst\xE4ller att dessa alltid uppdateras till de senaste versionerna s\xE5 snart de sl\xE4pps."
      },
      support: {
        title: "Kraken 360-support",
        description: "Du kan n\xE5 en av v\xE5ra tekniker direkt n\xE4r som helst via v\xE5rt telefonsupport eller webbchatt. Detta s\xE4kerst\xE4ller att du hoppar \xF6ver standardsupportk\xF6n och omedelbart talar med en expert om du har fr\xE5gor eller funderingar ang\xE5ende din server, programvara eller webbplats."
      }
    }
  },
  ManagedServerQuestions: {
    title: "Fr\xE5gor om Kraken 360: Hanterad s\xE4kerhet och underh\xE5ll?",
    subtitle: "Fyll i formul\xE4ret nedan s\xE5 kommer en av v\xE5ra s\xE4ljare att kontakta dig omedelbart.",
    left_content: {
      title: "H\xF6j din infrastruktur med Kraken 360",
      subtitle: "Expert-hantering. O\xF6vertr\xE4ffad s\xE4kerhet. Garanterad trygghet.",
      description: "I en v\xE4rld d\xE4r digitala hot utvecklas varje sekund \xE4r det inte nog med en server \u2013 du beh\xF6ver en f\xE4stning. De flesta leverant\xF6rer stannar vid h\xE5rdvaran, men vi tar full kontroll \xF6ver ditt digitala ekosystem. Med Kraken 360 k\xF6per du inte bara en tj\xE4nst; du f\xE5r ett dedikerat team av elittekniker som \xE4r engagerade i din upptid och s\xE4kerhet."
    },
    pricing_card: {
      header: "Kom ig\xE5ng nu \u2013 Maximal s\xE4kerhet f\xF6r endast \u20AC40 /m\xE5nad",
      card_title: "Hanterad server",
      card_description: "Komplett hanterad tj\xE4nst f\xF6r din server. Installation, \xF6vervakning, 24/7 teknisk support och uppdateringar.",
      price_prefix: "Fr\xE5n.",
      price_value: "\u20AC40",
      price_suffix: "/m\xE5nad",
      dropdown_label: "1 m\xE5nad - \u20AC40",
      button: "Best\xE4ll nu"
    }
  }
};

// translations/media-servers/en.json
var en_default14 = {
  title: "Media Server"
};

// translations/media-servers/sv.json
var sv_default14 = {
  title: "Mediaserver"
};

// translations/navbar/en.json
var en_default15 = {
  logo: {
    text: "KRAKEN",
    suffix: "HOSTING"
  },
  menu: {
    domain: "Domains",
    hosting: {
      title: "Hosting",
      items: {
        shared: {
          title: "Shared Hosting",
          description: "High-speed secure hosting"
        },
        privacy_shared: {
          title: "Privacy Focused Hosting",
          description: "Enhanced privacy and security"
        },
        wordpress: {
          title: "WordPress Hosting",
          description: "Managed WordPress solutions"
        },
        vps: {
          title: "Cloud VPS",
          description: "Scalable virtual private servers"
        },
        dedicated: {
          title: "Dedicated Servers",
          description: "High-performance dedicated servers"
        }
      }
    },
    security: {
      title: "Security Service",
      items: {
        products: {
          title: "All Products",
          description: "Complete security solutions"
        },
        kraken_secure: {
          title: "Kraken Secure Web",
          description: "Advanced Web Protection"
        },
        website_security: {
          title: "Website Security",
          description: "Server & Website Protection"
        },
        patchman: {
          title: "Patchman",
          description: "Automated Application Security"
        },
        ssl: {
          title: "Sectigo (SSL)",
          description: "Sectigo SSL/TLS security"
        },
        managed: {
          title: "Managed Server",
          description: "Fully managed security & maintenance"
        },
        vpn: {
          title: "VPN",
          description: "Secure private network"
        }
      }
    },
    about: "About Us",
    contact: "Contact Us"
  },
  client_area: "Client Area"
};

// translations/navbar/sv.json
var sv_default15 = {
  logo: {
    text: "KRAKEN",
    suffix: "HOSTING"
  },
  menu: {
    domain: "Dom\xE4ner",
    hosting: {
      title: "Hosting",
      items: {
        shared: {
          title: "Delad hosting",
          description: "H\xF6ghastighetss\xE4ker hosting"
        },
        privacy_shared: {
          title: "Integritetsfokuserad hosting",
          description: "F\xF6rb\xE4ttrad integritet och s\xE4kerhet"
        },
        wordpress: {
          title: "WordPress Hosting",
          description: "Hanterade WordPress-l\xF6sningar"
        }
      }
    },
    servers: {
      title: "Servrar",
      items: {
        vps: {
          title: "Moln-VPS",
          description: "Skalbara virtuella privata servrar"
        },
        dedicated: {
          title: "Dedikerade servrar",
          description: "H\xF6gpresterande dedikerade servrar"
        }
      }
    },
    security: {
      title: "S\xE4kerhetstj\xE4nst",
      items: {
        products: {
          title: "Alla produkter",
          description: "Kompletta s\xE4kerhetsl\xF6sningar"
        },
        kraken_secure: {
          title: "Kraken Secure Web",
          description: "Avancerat webbskydd"
        },
        website_security: {
          title: "Webbplatss\xE4kerhet",
          description: "Server- och webbplatsskydd"
        },
        patchman: {
          title: "Patchman",
          description: "Automatiserad applikationss\xE4kerhet"
        },
        ssl: {
          title: "Sectigo (SSL)",
          description: "Sectigo SSL/TLS-s\xE4kerhet"
        },
        managed: {
          title: "Hanterad server",
          description: "Fullt hanterad s\xE4kerhet och underh\xE5ll"
        },
        vpn: {
          title: "VPN",
          description: "S\xE4kert privat n\xE4tverk"
        }
      }
    },
    about: "Om oss",
    contact: "Kontakta oss"
  },
  client_area: "Kundzon"
};

// translations/patchman/en.json
var en_default16 = {
  PatchmanMetadata: {
    title: "Patchman Security - Kraken Hosting",
    description: "Automate your application security with Kraken Patchman."
  },
  PatchmanHero: {
    title: "Kraken patchman \u2013 Automate your applications",
    description: "Protect your website by automatically patching vulnerabilities and updates. Kraken patch automatically installs new security patches released by all providers.",
    features: {
      automatic_protection: {
        title: "Automatic protection",
        description: "Detects malware & viruses, installs the latest patches, you don't have to do anything yourself"
      },
      quick_learning: {
        title: "Quick learning",
        description: "Very simple interface so you can easily learn to set everything up"
      },
      patch_1_click: {
        title: "Patch with 1 click",
        description: "If you prefer to manage and monitor manually, you can patch your entire website with 1 click"
      },
      simple_interface: {
        title: "Simple interface",
        description: "The simple and sleek interface allows you to master Patchman in no time at all"
      }
    }
  },
  PatchmanHowItWorks: {
    title: "Patchman VPS Server only \u20AC15 /month",
    blocks: {
      cms_protection: {
        title: "Protect yourself against vulnerabilities in the most popular CMS tools",
        description: "As long as there is software, there will be vulnerabilities. This is simply because many security holes are unknown to the developers. Content Management Systems such as WordPress, Joomla, and Drupal are open-source, and new vulnerabilities will emerge periodically. As soon as these vulnerabilities are discovered, new patches are released. However, the problem is that you must manually log in and update them, and sometimes you don't have time before it's already too late. Patchman solves this problem by automatically patching your plugins, themes, and installations."
      },
      malicious_code: {
        title: "Handle malicious code as it is released",
        description: "Why expose your website to threats when your CMS provider is working to resolve them by releasing new patches? Malware has obvious patterns, and Patchman can use these characteristics to detect and quarantine suspicious spiders, bot crawlers, and malicious scripts before the damage is done. Even though this malware is handled when patches are released, Patchman does not wait that long, but immediately isolates these instances of malware attacks."
      },
      undo_updates: {
        title: "Easy to undo updates",
        description: "Just because a patch has been installed by Patchman does not mean your website is secure and functioning. Sometimes the latest patch causes more problems than solutions, and you might need to undo the patch installation, even if only temporarily. Patchman has solved this so that you can easily roll back to a previous version without the new patch, and your website will then start functioning as before."
      },
      automatic_workflows: {
        title: "Create automatic workflows to avoid manual work",
        description: "In Patchman, you can set up automatic workflows yourself; this means you don't have to log in and patch your website every time something new appears. Even if you receive an email stating that a new security hole has been discovered, you might not be available to easily update it; in those cases, it is good that Patchman handles the update and installation of the new patch itself."
      }
    }
  },
  PatchmanCTA: {
    title: "Do you have more questions about Patchman?",
    button: "Contact us"
  }
};

// translations/patchman/sv.json
var sv_default16 = {
  PatchmanMetadata: {
    title: "Patchman s\xE4kerhet - Kraken Hosting",
    description: "Automatisera din applikationss\xE4kerhet med Kraken Patchman."
  },
  PatchmanHero: {
    title: "Kraken patchman \u2013 Automatisera dina applikationer",
    description: "Skydda din webbplats genom att automatiskt patcha s\xE5rbarheter och uppdateringar. Kraken patch installerar automatiskt nya s\xE4kerhetspatchar fr\xE5n alla leverant\xF6rer.",
    features: {
      automatic_protection: {
        title: "Automatisk skydd",
        description: "Uppt\xE4cker skadlig programvara och virus, installerar de senaste patcharna, du beh\xF6ver inte g\xF6ra n\xE5got sj\xE4lv"
      },
      quick_learning: {
        title: "Snabb inl\xE4rning",
        description: "Mycket enkelt gr\xE4nssnitt s\xE5 att du enkelt kan l\xE4ra dig st\xE4lla in allt"
      },
      patch_1_click: {
        title: "Patcha med 1 klick",
        description: "Om du f\xF6redrar att hantera och \xF6vervaka manuellt kan du patcha hela din webbplats med 1 klick"
      },
      simple_interface: {
        title: "Enkelt gr\xE4nssnitt",
        description: "Det enkla och eleganta gr\xE4nssnittet l\xE5ter dig bem\xE4stra Patchman p\xE5 nolltid"
      }
    }
  },
  PatchmanHowItWorks: {
    title: "Patchman VPS-server endast \u20AC15 /m\xE5nad",
    blocks: {
      cms_protection: {
        title: "Skydda dig mot s\xE5rbarheter i de mest popul\xE4ra CMS-verktygen",
        description: "S\xE5 l\xE4nge det finns programvara kommer det att finnas s\xE5rbarheter. Detta beror helt enkelt p\xE5 att m\xE5nga s\xE4kerhetsh\xE5l \xE4r ok\xE4nda f\xF6r utvecklarna. Inneh\xE5llshanteringssystem som WordPress, Joomla och Drupal \xE4r \xF6ppna k\xE4llkod, och nya s\xE5rbarheter kommer att dyka upp med j\xE4mna mellanrum. S\xE5 snart dessa s\xE5rbarheter uppt\xE4cks sl\xE4pps nya patchar. Problemet \xE4r dock att du m\xE5ste logga in manuellt och uppdatera dem, och ibland har du inte tid innan det redan \xE4r f\xF6r sent. Patchman l\xF6ser detta problem genom att automatiskt patcha dina till\xE4gg, teman och installationer."
      },
      malicious_code: {
        title: "Hantera skadlig kod n\xE4r den sl\xE4pps",
        description: "Varf\xF6r uts\xE4tta din webbplats f\xF6r hot n\xE4r din CMS-leverant\xF6r arbetar f\xF6r att l\xF6sa dem genom att sl\xE4ppa nya patchar? Skadlig programvara har uppenbara m\xF6nster, och Patchman kan anv\xE4nda dessa egenskaper f\xF6r att uppt\xE4cka och karant\xE4ns\xE4tta misst\xE4nkta spindlar, bot-crawlers och skadliga skript innan skadan sker. \xC4ven om denna skadliga programvara hanteras n\xE4r patchar sl\xE4pps v\xE4ntar inte Patchman s\xE5 l\xE4nge, utan isolerar omedelbart dessa fall av malware-attacker."
      },
      undo_updates: {
        title: "L\xE4tt att \xE5ngra uppdateringar",
        description: "Bara f\xF6r att en patch har installerats av Patchman betyder det inte att din webbplats \xE4r s\xE4ker och fungerar. Ibland orsakar den senaste patchen fler problem \xE4n l\xF6sningar, och du kanske beh\xF6ver \xE5ngra patch-installationen, \xE4ven om det bara \xE4r tillf\xE4lligt. Patchman har l\xF6st detta s\xE5 att du enkelt kan \xE5terst\xE4lla till en tidigare version utan den nya patchen, och din webbplats kommer d\xE5 att fungera som tidigare."
      },
      automatic_workflows: {
        title: "Skapa automatiska arbetsfl\xF6den f\xF6r att undvika manuellt arbete",
        description: "I Patchman kan du st\xE4lla in automatiska arbetsfl\xF6den sj\xE4lv; det betyder att du inte beh\xF6ver logga in och patcha din webbplats varje g\xE5ng n\xE5got nytt dyker upp. \xC4ven om du f\xE5r ett e-postmeddelande som s\xE4ger att ett nytt s\xE4kerhetsh\xE5l har uppt\xE4ckts kanske du inte \xE4r tillg\xE4nglig f\xF6r att enkelt uppdatera det; i dessa fall \xE4r det bra att Patchman hanterar uppdateringen och installationen av den nya patchen sj\xE4lv."
      }
    }
  },
  PatchmanCTA: {
    title: "Har du fler fr\xE5gor om Patchman?",
    button: "Kontakta oss"
  }
};

// translations/privacy/en.json
var en_default17 = {
  Privacy: {
    title: "Privacy & Data Protection",
    revised: "Revised: 12.12.2025",
    content: "KrakenHosting follows strict internal privacy principles:",
    list: [
      "We do not sell customer data.",
      "We do not monitor customer activity.",
      "We do not retain logs unless required by the hosting jurisdiction.",
      "We do not respond to foreign government requests unless legally required under applicable local law."
    ],
    footer: "For EU clients, KrakenHosting adheres to GDPR principles, but is not an EU-based entity. See our Privacy Policy for full details."
  }
};

// translations/privacy/sv.json
var sv_default17 = {
  Privacy: {
    title: "Integritet och dataskydd",
    revised: "Reviderad: 12.12.2025",
    content: "KrakenHosting f\xF6ljer strikta interna integritetsprinciper:",
    list: [
      "Vi s\xE4ljer inte kunddata.",
      "Vi \xF6vervakar inte kundaktivitet.",
      "Vi beh\xE5ller inte loggar om det inte kr\xE4vs av v\xE4rdlandets lagstiftning.",
      "Vi svarar inte p\xE5 utl\xE4ndska statliga beg\xE4ran om det inte \xE4r lagligt kr\xE4vt enligt till\xE4mplig lokal lagstiftning."
    ],
    footer: "F\xF6r EU-kunder f\xF6ljer KrakenHosting GDPR-principerna, men \xE4r inte ett EU-registrerat f\xF6retag. Se v\xE5r integritetspolicy f\xF6r fullst\xE4ndiga detaljer."
  }
};

// translations/products/en.json
var en_default18 = {
  ProductsMetadata: {
    title: "Security Products - Kraken Hosting",
    description: "Comprehensive protection designed to neutralize threats before they reach your site."
  },
  ProductsHero: {
    title: "Protect your website with advanced security",
    description: "Comprehensive protection designed to neutralize threats before they reach your site. We combine advanced encryption, real-time monitoring, and proactive defense to ensure your business remains untouchable and online.",
    features: {
      "24_7_support": {
        title: "24/7 support",
        description: "Our dedicated support team is available 24/7 via chat, email, and phone, and helps you as soon as you need us!"
      },
      daily_backup: {
        title: "Daily backup",
        description: "We run a backup of our entire server environment every night in case you happen to delete or break something"
      },
      money_back: {
        title: "30-day money-back guarantee",
        description: "We guarantee that you will be satisfied with our services and therefore offer a 45-day money-back guarantee on your web hosting."
      },
      "24_7_monitoring": {
        title: "24/7 monitoring",
        description: "We monitor our services around the clock, and if anything goes down, our technicians receive an alert immediately."
      }
    }
  },
  ProductsList: {
    title: "Security services for your website",
    cards: {
      sectigo_ssl: {
        title: "Sectigo SSL Wildcard",
        description: "Is an important addition to have on your website.",
        price_value: "\u20AC140",
        price_prefix: "From.",
        dropdown_label: "12 month - \u20AC140"
      },
      bitninja: {
        title: "BitNinja",
        description: "Ultimate security for your Linux server.",
        price_value: "\u20AC13",
        price_prefix: "From.",
        dropdown_label: "1 month - \u20AC13"
      },
      patchman: {
        title: "Kraken Patchman",
        description: "Automate security updates.",
        price_value: "\u20AC10",
        price_prefix: "From.",
        dropdown_label: "1 month - \u20AC10"
      },
      managed_server: {
        title: "Managed Server",
        description: "Complete managed service for your server. Installation, monitoring, 24/7 technical support, and updates.",
        price_value: "\u20AC40",
        price_prefix: "From.",
        dropdown_label: "1 month - \u20AC40"
      },
      secure_web: {
        title: "Kraken Secure Web",
        description: "Our cleanup scanner that automatically removes malicious code from the website's database and files.",
        price_value: "\u20AC150",
        price_prefix: "From.",
        dropdown_label: "12 month - \u20AC150"
      },
      id_protection: {
        title: "ID Protection - Business",
        description: "We protect your data and guarantee your anonymity.",
        price_value: "\u20AC150",
        price_prefix: "From.",
        dropdown_label: "12 month - \u20AC150"
      },
      secure_vpn: {
        title: "Kraken Secure VPN",
        description: "Browse securely by encrypting your traffic from prying eyes, hide your IP address and location.",
        tagline: "With Kraken VPN you are safe",
        price_value: "\u20AC150",
        price_prefix: "From.",
        dropdown_label: "12 month - \u20AC150"
      }
    },
    button: "Order now"
  },
  ProductsVision: {
    title: "Unleash Your Vision. We Handle the Rest.",
    description: "We know security and integrity are important to you. That's why Kraken Hosting has thought of absolutely everything, so you, our client, can focus on what you do best: your vision, your sales, your message. Let us take care of your website, web hosting and everything in between."
  }
};

// translations/products/sv.json
var sv_default18 = {
  ProductsMetadata: {
    title: "S\xE4kerhetsprodukter - Kraken Hosting",
    description: "Omfattande skydd utformat f\xF6r att neutralisera hot innan de n\xE5r din webbplats."
  },
  ProductsHero: {
    title: "Skydda din webbplats med avancerad s\xE4kerhet",
    description: "Omfattande skydd utformat f\xF6r att neutralisera hot innan de n\xE5r din webbplats. Vi kombinerar avancerad kryptering, realtids\xF6vervakning och proaktivt f\xF6rsvar f\xF6r att s\xE4kerst\xE4lla att ditt f\xF6retag f\xF6rblir orubbligt och online.",
    features: {
      "24_7_support": {
        title: "24/7 support",
        description: "V\xE5rt dedikerade supportteam \xE4r tillg\xE4ngligt 24/7 via chatt, e-post och telefon, och hj\xE4lper dig s\xE5 snart du beh\xF6ver oss!"
      },
      daily_backup: {
        title: "Daglig backup",
        description: "Vi k\xF6r en backup av hela v\xE5r servermilj\xF6 varje natt om du r\xE5kar ta bort eller f\xF6rst\xF6ra n\xE5got"
      },
      money_back: {
        title: "30-dagars pengarna-tillbaka-garanti",
        description: "Vi garanterar att du kommer att vara n\xF6jd med v\xE5ra tj\xE4nster och erbjuder d\xE4rf\xF6r en 45-dagars pengarna-tillbaka-garanti p\xE5 din webbhosting."
      },
      "24_7_monitoring": {
        title: "24/7 \xF6vervakning",
        description: "Vi \xF6vervakar v\xE5ra tj\xE4nster dygnet runt, och om n\xE5got g\xE5r ner f\xE5r v\xE5ra tekniker en varning omedelbart."
      }
    }
  },
  ProductsList: {
    title: "S\xE4kerhetstj\xE4nster f\xF6r din webbplats",
    cards: {
      sectigo_ssl: {
        title: "Sectigo SSL Wildcard",
        description: "\xC4r ett viktigt till\xE4gg att ha p\xE5 din webbplats.",
        price_value: "\u20AC140",
        price_prefix: "Fr\xE5n.",
        dropdown_label: "12 m\xE5nader - \u20AC140"
      },
      bitninja: {
        title: "BitNinja",
        description: "Ultimat s\xE4kerhet f\xF6r din Linux-server.",
        price_value: "\u20AC13",
        price_prefix: "Fr\xE5n.",
        dropdown_label: "1 m\xE5nad - \u20AC13"
      },
      patchman: {
        title: "Kraken Patchman",
        description: "Automatisera s\xE4kerhetsuppdateringar.",
        price_value: "\u20AC10",
        price_prefix: "Fr\xE5n.",
        dropdown_label: "1 m\xE5nad - \u20AC10"
      },
      managed_server: {
        title: "Hanterad server",
        description: "Komplett hanterad tj\xE4nst f\xF6r din server. Installation, \xF6vervakning, 24/7 teknisk support och uppdateringar.",
        price_value: "\u20AC40",
        price_prefix: "Fr\xE5n.",
        dropdown_label: "1 m\xE5nad - \u20AC40"
      },
      secure_web: {
        title: "Kraken Secure Web",
        description: "V\xE5r rensningsskanner som automatiskt tar bort skadlig kod fr\xE5n webbplatsens databas och filer.",
        price_value: "\u20AC150",
        price_prefix: "Fr\xE5n.",
        dropdown_label: "12 m\xE5nader - \u20AC150"
      },
      id_protection: {
        title: "ID-skydd - F\xF6retag",
        description: "Vi skyddar dina data och garanterar din anonymitet.",
        price_value: "\u20AC150",
        price_prefix: "Fr\xE5n.",
        dropdown_label: "12 m\xE5nader - \u20AC150"
      },
      secure_vpn: {
        title: "Kraken Secure VPN",
        description: "Surfa s\xE4kert genom att kryptera din trafik fr\xE5n nyfikna \xF6gon, d\xF6lj din IP-adress och plats.",
        tagline: "Med Kraken VPN \xE4r du s\xE4ker",
        price_value: "\u20AC150",
        price_prefix: "Fr\xE5n.",
        dropdown_label: "12 m\xE5nader - \u20AC150"
      }
    },
    button: "Best\xE4ll nu"
  },
  ProductsVision: {
    title: "Sl\xE4pp l\xF6s din vision. Vi sk\xF6ter resten.",
    description: "Vi vet att s\xE4kerhet och integritet \xE4r viktigt f\xF6r dig. Det \xE4r d\xE4rf\xF6r Kraken Hosting har t\xE4nkt p\xE5 absolut allt, s\xE5 att du, v\xE5r kund, kan fokusera p\xE5 det du g\xF6r b\xE4st: din vision, dina f\xF6rs\xE4ljningar, ditt budskap. L\xE5t oss ta hand om din webbplats, webbhosting och allt d\xE4remellan."
  }
};

// translations/shared-hosting/en.json
var en_default19 = {
  SharedHostingMetadata: {
    title: "Shared Hosting - Kraken Hosting",
    description: "The best place to get secure, inexpensive shared web hosting services for bloggers, small-business owners, web designers, and developers."
  },
  HostingHero: {
    title: 'Up to 20x Faster <span class="text-[#89d957]">Shared Hosting</span>',
    subtitle: "The best place to get secure, inexpensive shared web hosting services for bloggers, small-business owners, web designers, and developers. Get your website online and start building it right away.",
    features: [
      "99.99% Uptime Guarantee",
      "Free Real-Time Snapshot",
      "Free DDoS Protection",
      "24/7 Expert Support"
    ],
    starting_at: "Starting at",
    price: "\u20AC6.99",
    period: "/month",
    cta_button: "View plans",
    bottom_features: {
      bandwidth: "Unlimited Bandwidth & Databases",
      ddos: "Free DDoS Protection",
      managed: "Managed servers"
    }
  },
  Pricing: {
    title: "Choose Your Shared Web Hosting Plan",
    subtitle: "Enjoy a risk-free experience with our superior 30-Day Money-Back Guarantee and budget friendly prices.",
    first_year: "First Year",
    billing_cycle: "Annual billing",
    managed_text: "Managed WordPress",
    cta_button: "Order now",
    plans: [
      {
        name: "Shared Starter",
        description: "The ideal starting point into your digital journey",
        save_badge: "You save 75%",
        price: "\u20AC0.9",
        renewal: "Then \u20AC 6.99/mo.",
        features: [
          "Free domain",
          "1 website",
          "Website Builder",
          "3 email accounts",
          "50 GB SSD storage",
          "Daily backup",
          "SSL certificate",
          "One click installer"
        ]
      },
      {
        name: "Growster",
        description: "Your business is growing, and your website should too. The Growster plan is designed for those who have outgrown the basics and need more power",
        save_badge: "You save 86%",
        price: "\u20AC20",
        renewal: "Then 11.99/mo.",
        features: [
          "Free domain",
          "5 website",
          "Website Builder",
          "30 email accounts",
          "100 GB SSD storage",
          "Daily backup",
          "SSL certificate",
          "One click installer"
        ]
      },
      {
        name: "Entrepreneur",
        description: "Our Entrepreneur plan provides the professional foundation your growing business demands. It's balanced for performance and reliability, giving you the edge you need to stand out in a competitive market.",
        save_badge: "You save 75%",
        price: "\u20AC50",
        renewal: "Then 16.99/mo.",
        features: [
          "Free domain",
          "20 websites",
          "Website Builder",
          "50 email accounts",
          "200 GB SSD storage",
          "Daily backup",
          "SSL certificate",
          "One click installer"
        ]
      },
      {
        name: "Kraken",
        description: "Unrivaled power for elite projects. The Kraken is built for high-traffic and total performance. We provide the tools; you provide the vision.",
        save_badge: "You save 75%",
        price: "\u20AC75",
        renewal: "Then 19.99/mo.",
        features: [
          "Free domain",
          "50 websites",
          "Website Builder",
          "Unlimited email accounts",
          "250 GB SSD storage",
          "Daily backup",
          "SSL certificate",
          "One click installer"
        ]
      }
    ]
  },
  Features: {
    title: "We provide Shared Hosting with unbeatable features and benefits",
    subtitle: "Experience performance that can only be described as extraordinary and shared web hosting that is unprecedented, with these exclusive free features.",
    uptime: {
      title: "99.99% Uptime",
      description: "We\u2019re so confident in our infrastructure, 99.99% uptime guarantee."
    },
    security_updates_large: {
      title: "Security & Updates",
      description: "We manage the security of your sites. We automatically update your instances and their plugins to the latest version and patch against common exploits."
    },
    bandwidth: {
      title: "Unlimited Bandwidth",
      description: "There are no limits on the amount of traffic your hosting site or app can receive. Unlimited traffic is free and applies to both incoming and outgoing data."
    },
    backups: {
      title: "Free Backups",
      description: "All our shared hosting account backups are processed on a daily basis. We retain multiple recovery points."
    },
    ssl: {
      title: "Free SSL Certificate",
      description: "We provide a free 'Let\u2019s Encrypt' SSL certificate, instantly boosting SEO with Google."
    },
    security_updates_small: {
      title: "Security & Updates",
      description: "We automatically update your instances & their plugins to the latest version & patch against common exploits."
    },
    money_back: {
      title: "Money Back Guarantee",
      description: "If it\u2019s not right for you, get a full refund within 30 days."
    },
    plesk: {
      title: "Powered by Plesk",
      description: "The most popular and powerful web hosting control panel for Windows and Linux"
    },
    storage: {
      title: "Lightning-Fast Storage",
      description: "Your shared server plan is hosted on our Nvme SSD storages which delivers reliable data storage."
    },
    monitoring: {
      title: "Pro-active Monitoring",
      description: "We monitor your server 24/7 and will respond immediately to anything you need."
    }
  },
  SupportSection: {
    title: "Tired of Waiting for Your Hosting Support?",
    description: "Constant delays and repetitive chat bots can be a serious bottleneck for your business. We understand the frustration of not getting the answers you need when you need them.",
    benefits: [
      "Switch to a hosting partner that prioritizes your uptime",
      "Real Human Expertise Skip the robots and talk directly to our competent technical team.",
      "Rapid Response Times: Get fast, actionable solutions without the wait.",
      "Seamless Migration: We handle the transition so you can focus on your work.",
      "Experience the service level your business deserves."
    ],
    migration_title: "Migrate to Krakenhosting.io for Free!",
    migration_description: "Your website can now be moved for free to Krakenhosting.io. Everything related to your website is flawlessly replicated, reinstalled, and reconfigured on your new server.",
    cta_button: "Choose a plan >",
    guarantee: "30 Day Money-back Guarantee"
  },
  AppDeployment: {
    title: "Shared Hosting with Fast OS & App Deployment",
    description: "Reliable cPanel Extended to your client area, shared web hosting that\u2019s designed to bring out the best of your website. A cPanel license is included with all of our plans with a 1-click installation procedure for the majority of popular web applications, such as phpBB, Joomla, WordPress, and lots of others.",
    tabs: {
      applications: "Applications"
    },
    applications: [
      "Laravel",
      "Woo Commerce",
      "Docker",
      "N8N",
      "VS Code",
      "Git Lab",
      "Wordpress",
      "OpenVPN"
    ]
  },
  DetailedFeatures: {
    migration: {
      title: "Free Migration Services",
      description: "Your website can now be moved for free to Kraken Hosting. You will receive individualized service from our staff. With the least amount of disruption to your website and email services, everything related to your website is flawlessly replicated, reinstalled, and reconfigured on your new server.",
      bubble_text: "Wow that was easy..."
    },
    support: {
      title: "24/7 Live Support",
      description: "Struggling? Our hosting professionals are readily available to help you through Live Chat. No matter if it's your first time setting up or an issue needs resolving, we can assist with any Shared Hosting requirement that may arise. Reach out now and let us make the web hosting process easy!"
    }
  },
  SharedVisionSection: {
    title: 'Unleash Your Vision. <span class="text-white">We Handle the Rest.</span>',
    description: "We know security and integrity are important to you. That's why Kraken Hosting has thought of absolutely everything, so you, our client, can focus on what you do best: your vision, your sales, your message. Let us take care of your website, web hosting and everything in between.",
    cta: {
      title: "Migrate to the Perfect Shared Hosting for Free!",
      description: "Everything associated with your website is perfectly copied, re-installed, and re-configured on your new server, With the least impact to your website and email services.",
      button: "Choose Plan",
      guarantee: "30 Day Money-back Guarantee"
    }
  },
  FAQ: {
    title: 'Frequently Asked Questions About <span class="text-[#bff747]">Shared Hosting</span>',
    questions: [
      {
        question: "Where are the servers physically located?",
        answer: "Our servers are located in state-of-the-art data centers in Germany, ensuring excellent connectivity and low latency for users across Europe and beyond."
      },
      {
        question: "What control panel does krakenhosting.io use?",
        answer: "We use cPanel, the industry-standard control panel, which provides a user-friendly interface for managing your websites, emails, databases, and files."
      },
      {
        question: "What tools or software can I use to build my website?",
        answer: "You can use a wide range of tools including WordPress, Joomla, Drupal, and other CMS platforms. We also offer a website builder for easy drag-and-drop site creation."
      },
      {
        question: "Do you include SSL certificates in all of your shared hosting plans?",
        answer: "Yes, we include free Let's Encrypt SSL certificates with all our shared hosting plans to ensure your website is secure and trusted by visitors."
      },
      {
        question: "Can I upgrade to a more powerful hosting plan later?",
        answer: "Absolutely! You can easily upgrade your plan at any time through your client area as your website grows and requires more resources."
      },
      {
        question: "What is Shared Hosting?",
        answer: "Shared Hosting is a web hosting service where multiple websites act as 'tenants' on a single server. It's an affordable and popular solution for personal blogs and small business websites."
      },
      {
        question: "Why should I start with Shared Hosting?",
        answer: "Shared Hosting is cost-effective and easy to manage, making it the perfect entry point for beginners. It handles the server maintenance so you can focus on building your site."
      },
      {
        question: "What exactly is shared in shared web hosting?",
        answer: "In shared hosting, server resources like CPU, RAM, and disk space are shared among all accounts on the server, allowing for significantly lower costs compared to dedicated options."
      },
      {
        question: "How can I buy a domain with my web hosting plan?",
        answer: "You can register a new domain or transfer an existing one directly during the checkout process when purchasing your hosting plan."
      },
      {
        question: "Can I get a professional business email account with a web hosting plan?",
        answer: "Yes, all our shared hosting plans allow you to create professional email addresses using your domain name (e.g., yourname@yourdomain.com)."
      },
      {
        question: "How much traffic can web hosting handle?",
        answer: "Our shared hosting plans are optimized to handle significant traffic for small to medium-sized sites. For high-traffic sites, we recommend our VPS or specialized hosting plans."
      }
    ]
  }
};

// translations/shared-hosting/sv.json
var sv_default19 = {
  SharedHostingMetadata: {
    title: "Delad hosting - Kraken Hosting",
    description: "Det b\xE4sta st\xE4llet att f\xE5 s\xE4ker, prisv\xE4rd delad webbhosting f\xF6r bloggare, sm\xE5f\xF6retags\xE4gare, webbdesigners och utvecklare."
  },
  HostingHero: {
    title: 'Upp till 20x snabbare <span class="text-[#89d957]">delad hosting</span>',
    subtitle: "Det b\xE4sta st\xE4llet att f\xE5 s\xE4ker, prisv\xE4rd delad webbhosting f\xF6r bloggare, sm\xE5f\xF6retags\xE4gare, webbdesigners och utvecklare. F\xE5 din webbplats online och b\xF6rja bygga den direkt.",
    features: [
      "99.99% upptidsgaranti",
      "Gratis realtids\xF6gonblicksbild",
      "Gratis DDoS-skydd",
      "24/7 experthj\xE4lp"
    ],
    starting_at: "Fr\xE5n",
    price: "\u20AC0.9",
    period: "euro f\xF6rsta \xE5ret",
    cta_button: "Se planer",
    bottom_features: {
      bandwidth: "Obegr\xE4nsad bandbredd och databaser",
      ddos: "Gratis DDoS-skydd",
      managed: "Hanterade servrar"
    }
  },
  Pricing: {
    title: "V\xE4lj din delade webbhostingplan",
    subtitle: "Njut av en riskfri upplevelse med v\xE5r \xF6verl\xE4gsna 30-dagars pengarna-tillbaka-garanti och budgetv\xE4nliga priser.",
    first_year: "F\xF6rsta \xE5ret",
    billing_cycle: "\xC5rlig fakturering",
    managed_text: "Hanterad WordPress",
    cta_button: "Best\xE4ll nu",
    plans: [
      {
        name: "Delad Starter",
        description: "Den idealiska utg\xE5ngspunkten f\xF6r din digitala resa",
        save_badge: "Du sparar 75%",
        price: "\u20AC0.9",
        renewal: "Sedan \u20AC 6.99/m\xE5n.",
        features: [
          "Gratis dom\xE4n",
          "1 webbplats",
          "Webbplatsbyggare",
          "3 e-postkonton",
          "50 GB SSD-lagring",
          "Daglig backup",
          "SSL-certifikat",
          "Enklicksinstallerare"
        ]
      },
      {
        name: "Growster",
        description: "Ditt f\xF6retag v\xE4xer, och din webbplats borde ocks\xE5 g\xF6ra det. Growster-planen \xE4r utformad f\xF6r de som har vuxit fr\xE5n grunderna och beh\xF6ver mer kraft",
        save_badge: "Du sparar 86%",
        price: "\u20AC20",
        renewal: "Sedan 11.99/m\xE5n.",
        features: [
          "Gratis dom\xE4n",
          "5 webbplatser",
          "Webbplatsbyggare",
          "30 e-postkonton",
          "100 GB SSD-lagring",
          "Daglig backup",
          "SSL-certifikat",
          "Enklicksinstallerare"
        ]
      },
      {
        name: "Entrepreneur",
        description: "V\xE5r Entrepreneur-plan ger den professionella grund som ditt v\xE4xande f\xF6retag kr\xE4ver. Den \xE4r balanserad f\xF6r prestanda och tillf\xF6rlitlighet, vilket ger dig den edge du beh\xF6ver f\xF6r att sticka ut p\xE5 en konkurrensutsatt marknad.",
        save_badge: "Du sparar 75%",
        price: "\u20AC50",
        renewal: "Sedan 16.99/m\xE5n.",
        features: [
          "Gratis dom\xE4n",
          "20 webbplatser",
          "Webbplatsbyggare",
          "50 e-postkonton",
          "200 GB SSD-lagring",
          "Daglig backup",
          "SSL-certifikat",
          "Enklicksinstallerare"
        ]
      },
      {
        name: "Kraken",
        description: "O\xF6vertr\xE4ffad kraft f\xF6r elitprojekt. Kraken \xE4r byggd f\xF6r h\xF6g trafik och total prestanda. Vi ger verktygen; du ger visionen.",
        save_badge: "Du sparar 75%",
        price: "\u20AC75",
        renewal: "Sedan 19.99/m\xE5n.",
        features: [
          "Gratis dom\xE4n",
          "50 webbplatser",
          "Webbplatsbyggare",
          "Obegr\xE4nsade e-postkonton",
          "250 GB SSD-lagring",
          "Daglig backup",
          "SSL-certifikat",
          "Enklicksinstallerare"
        ]
      }
    ]
  },
  Features: {
    title: "Vi tillhandah\xE5ller delad hosting med oslagbara funktioner och f\xF6rdelar",
    subtitle: "Upplev prestanda som bara kan beskrivas som extraordin\xE4r och delad webbhosting som \xE4r utan like, med dessa exklusiva gratisfunktioner.",
    uptime: {
      title: "99.99% upptid",
      description: "Vi \xE4r s\xE5 confidenta i v\xE5r infrastruktur att vi garanterar 99.99% upptid."
    },
    security_updates_large: {
      title: "S\xE4kerhet och uppdateringar",
      description: "Vi hanterar s\xE4kerheten f\xF6r dina webbplatser. Vi uppdaterar automatiskt dina instanser och deras till\xE4gg till den senaste versionen och patchar mot vanliga s\xE4kerhetsproblem."
    },
    bandwidth: {
      title: "Obegr\xE4nsad bandbredd",
      description: "Det finns inga gr\xE4nser p\xE5 m\xE4ngden trafik din hostade webbplats eller app kan ta emot. Obegr\xE4nsad trafik \xE4r gratis och g\xE4ller b\xE5de inkommande och utg\xE5ende data."
    },
    backups: {
      title: "Gratis backups",
      description: "Alla v\xE5ra delade hosting-kontobackups bearbetas dagligen. Vi beh\xE5ller flera \xE5terst\xE4llningspunkter."
    },
    ssl: {
      title: "Gratis SSL-certifikat",
      description: "Vi tillhandah\xE5ller ett gratis 'Let's Encrypt' SSL-certifikat, som omedelbart f\xF6rb\xE4ttrar SEO med Google."
    },
    security_updates_small: {
      title: "S\xE4kerhet och uppdateringar",
      description: "Vi uppdaterar automatiskt dina instanser och deras till\xE4gg till den senaste versionen och patchar mot vanliga s\xE4kerhetsproblem."
    },
    money_back: {
      title: "Pengarna-tillbaka-garanti",
      description: "Om det inte \xE4r r\xE4tt f\xF6r dig, f\xE5 en fullst\xE4ndig \xE5terbetalning inom 30 dagar."
    },
    plesk: {
      title: "Drivs av Plesk",
      description: "Den mest popul\xE4ra och kraftfulla webbhosting-kontrollpanelen f\xF6r Windows och Linux"
    },
    storage: {
      title: "Blixtrande snabb lagring",
      description: "Din delade serverplan \xE4r hostad p\xE5 v\xE5ra NVMe SSD-lagringar som levererar p\xE5litlig datalagring."
    },
    monitoring: {
      title: "Proaktiv \xF6vervakning",
      description: "Vi \xF6vervakar din server 24/7 och kommer att svara omedelbart p\xE5 vad du \xE4n beh\xF6ver."
    }
  },
  SupportSection: {
    title: "Tr\xF6tt p\xE5 att v\xE4nta p\xE5 din hosting-support?",
    description: "Konstanta f\xF6rseningar och repetitiva chattrobotar kan vara en allvarlig flaskhals f\xF6r ditt f\xF6retag. Vi f\xF6rst\xE5r frustrationen \xF6ver att inte f\xE5 de svar du beh\xF6ver n\xE4r du beh\xF6ver dem.",
    benefits: [
      "Byt till en hosting-partner som prioriterar din upptid",
      "Riktig m\xE4nsklig expertis: Skippa robotarna och prata direkt med v\xE5rt kompetenta tekniska team.",
      "Snabba responstider: F\xE5 snabba, handlingsbara l\xF6sningar utan att v\xE4nta.",
      "S\xF6ml\xF6s migrering: Vi hanterar \xF6verg\xE5ngen s\xE5 att du kan fokusera p\xE5 ditt arbete.",
      "Upplev den serviceniv\xE5 ditt f\xF6retag f\xF6rtj\xE4nar."
    ],
    migration_title: "Migrera till Krakenhosting.io gratis!",
    migration_description: "Din webbplats kan nu flyttas gratis till Krakenhosting.io. Allt som \xE4r associerat med din webbplats kopieras perfekt, installeras om och konfigureras om p\xE5 din nya server.",
    cta_button: "V\xE4lj en plan >",
    guarantee: "30 dagars pengarna-tillbaka-garanti"
  },
  AppDeployment: {
    title: "Delad hosting med snabb OS- och app-distribution",
    description: "P\xE5litlig cPanel ut\xF6kad till din kundzon, delad webbhosting som \xE4r utformad f\xF6r att f\xE5 ut det b\xE4sta av din webbplats. En cPanel-licens \xE4r inkluderad med alla v\xE5ra planer med en 1-klick-installation f\xF6r de flesta popul\xE4ra webbapplikationer, som phpBB, Joomla, WordPress och m\xE5nga andra.",
    tabs: {
      applications: "Applikationer"
    },
    applications: [
      "Laravel",
      "Woo Commerce",
      "Docker",
      "N8N",
      "VS Code",
      "Git Lab",
      "Wordpress",
      "OpenVPN"
    ]
  },
  DetailedFeatures: {
    migration: {
      title: "Gratis migreringstj\xE4nster",
      description: "Din webbplats kan nu flyttas gratis till Kraken Hosting. Du kommer att f\xE5 individualiserad service fr\xE5n v\xE5r personal. Med minsta m\xF6jliga st\xF6rning p\xE5 din webbplats och e-posttj\xE4nster, kopieras allt som \xE4r associerat med din webbplats perfekt, installeras om och konfigureras om p\xE5 din nya server.",
      bubble_text: "Wow det var enkelt..."
    },
    support: {
      title: "24/7 live-support",
      description: "K\xE4mpar du? V\xE5ra hosting-proffs finns tillg\xE4ngliga f\xF6r att hj\xE4lpa dig via live-chatt. Oavsett om det \xE4r f\xF6rsta g\xE5ngen du st\xE4ller in eller om ett problem beh\xF6ver l\xF6sas, kan vi hj\xE4lpa med alla delade hosting-krav som kan uppst\xE5. Kontakta oss nu och l\xE5t oss g\xF6ra webbhosting-processen enkel!"
    }
  },
  SharedVisionSection: {
    title: 'Sl\xE4pp loss din vision. <span class="text-white">Vi sk\xF6ter resten.</span>',
    description: "Vi vet att s\xE4kerhet och integritet \xE4r viktigt f\xF6r dig. Det \xE4r d\xE4rf\xF6r Kraken Hosting har t\xE4nkt p\xE5 absolut allt, s\xE5 att du, v\xE5r kund, kan fokusera p\xE5 det du g\xF6r b\xE4st: din vision, dina f\xF6rs\xE4ljningar, ditt budskap. L\xE5t oss ta hand om din webbplats, webbhosting och allt d\xE4remellan.",
    cta: {
      title: "Migrera till den perfekta delade hosting gratis!",
      description: "Allt som \xE4r associerat med din webbplats kopieras perfekt, installeras om och konfigureras om p\xE5 din nya server, med minsta m\xF6jliga p\xE5verkan p\xE5 dina webbplats- och e-posttj\xE4nster.",
      button: "V\xE4lj plan",
      guarantee: "30 dagars pengarna-tillbaka-garanti"
    }
  },
  FAQ: {
    title: 'Vanliga fr\xE5gor om <span class="text-[#bff747]">delad hosting</span>',
    questions: [
      {
        question: "Var finns servarna fysiskt?",
        answer: "V\xE5ra servrar finns i toppmoderna datacenter i Tyskland, vilket s\xE4kerst\xE4ller utm\xE4rkt anslutning och l\xE5g latens f\xF6r anv\xE4ndare \xF6ver hela Europa och bortom."
      },
      {
        question: "Vilken kontrollpanel anv\xE4nder krakenhosting.io?",
        answer: "Vi anv\xE4nder cPanel, branschstandarden f\xF6r kontrollpaneler, som ger ett anv\xE4ndarv\xE4nligt gr\xE4nssnitt f\xF6r att hantera dina webbplatser, e-postmeddelanden, databaser och filer."
      },
      {
        question: "Vilka verktyg eller programvara kan jag anv\xE4nda f\xF6r att bygga min webbplats?",
        answer: "Du kan anv\xE4nda ett brett utbud av verktyg inklusive WordPress, Joomla, Drupal och andra CMS-plattformar. Vi erbjuder ocks\xE5 en webbplatsbyggare f\xF6r enkel drag-and-drop-webbplatsskapelse."
      },
      {
        question: "Inkluderar ni SSL-certifikat i alla era delade hostingplaner?",
        answer: "Ja, vi inkluderar gratis Let's Encrypt SSL-certifikat med alla v\xE5ra delade hostingplaner f\xF6r att s\xE4kerst\xE4lla att din webbplats \xE4r s\xE4ker och betrodd av bes\xF6kare."
      },
      {
        question: "Kan jag uppgradera till en kraftfullare hostingplan senare?",
        answer: "Absolut! Du kan enkelt uppgradera din plan n\xE4r som helst via din kundzon n\xE4r din webbplats v\xE4xer och kr\xE4ver mer resurser."
      },
      {
        question: "Vad \xE4r delad hosting?",
        answer: "Delad hosting \xE4r en webbhostingtj\xE4nst d\xE4r flera webbplatser fungerar som 'hyresg\xE4ster' p\xE5 en enda server. Det \xE4r en prisv\xE4rd och popul\xE4r l\xF6sning f\xF6r personliga bloggar och sm\xE5f\xF6retags webbplatser."
      },
      {
        question: "Varf\xF6r ska jag b\xF6rja med delad hosting?",
        answer: "Delad hosting \xE4r kostnadseffektiv och enkel att hantera, vilket g\xF6r det till den perfekta ing\xE5ngspunkten f\xF6r nyb\xF6rjare. Den hanterar serverunderh\xE5llet s\xE5 att du kan fokusera p\xE5 att bygga din webbplats."
      },
      {
        question: "Vad delas exakt i delad webbhosting?",
        answer: "I delad hosting delas serverresurser som CPU, RAM och diskutrymme mellan alla konton p\xE5 servern, vilket m\xF6jligg\xF6r betydligt l\xE4gre kostnader j\xE4mf\xF6rt med dedikerade alternativ."
      },
      {
        question: "Hur kan jag k\xF6pa en dom\xE4n med min webbhostingplan?",
        answer: "Du kan registrera en ny dom\xE4n eller \xF6verf\xF6ra en befintlig direkt under kassan n\xE4r du k\xF6per din hostingplan."
      },
      {
        question: "Kan jag f\xE5 ett professionellt f\xF6retags-e-postkonto med en webbhostingplan?",
        answer: "Ja, alla v\xE5ra delade hostingplaner l\xE5ter dig skapa professionella e-postadresser med ditt dom\xE4nnamn (t.ex. dittnamn@din-dom\xE4n.com)."
      },
      {
        question: "Hur mycket trafik kan webbhosting hantera?",
        answer: "V\xE5ra delade hostingplaner \xE4r optimerade f\xF6r att hantera betydande trafik f\xF6r sm\xE5 till medelstora webbplatser. F\xF6r webbplatser med h\xF6g trafik rekommenderar vi v\xE5ra VPS eller specialiserade hostingplaner."
      }
    ]
  }
};

// translations/sla/en.json
var en_default20 = {
  SLA: {
    title: "Service Level Agreement",
    revised: "Revised: 12.12.2025",
    sections: {
      "1": {
        title: "1. Purpose and Scope",
        content: "This SLA outlines the service-performance targets, remedies, and limitations applicable to all KrakenHosting offshore services, including VPS, dedicated servers, cloud environments, and custom hosting solutions."
      },
      "2": {
        title: "2. Uptime Guarantee",
        content: "Uptime is calculated monthly and represents network accessibility from our infrastructure to upstream backbone providers.",
        list: [
          {
            term: "Standard Hosting:",
            definition: "99.9 % monthly uptime"
          },
          {
            term: "Premium Hosting:",
            definition: "99.99 % monthly uptime"
          }
        ]
      },
      "3": {
        title: "3. Key Definitions",
        definitions: [
          {
            term: "Network Downtime:",
            definition: "Period during which Customer cannot reach the server because of a failure in KrakenHosting\u2019s network, verified by our monitoring."
          },
          {
            term: "Excluded Unavailability:",
            definition: "Scheduled maintenance, customer mis-configuration, third-party software failure, DDoS or other hostile traffic, force-majeure events, upstream outages, or any issue outside KrakenHosting\u2019s direct control."
          }
        ],
        support: {
          term: "Support Response Time:",
          definition: "Time between ticket creation and first human acknowledgement (not resolution).",
          list: [
            "Standard SLA: \u2264 120 min",
            "Premium SLA: \u2264 30 min"
          ]
        }
      },
      "4": {
        title: "4. Remedies \u2013 Service Credits",
        content: "If we fail to meet the monthly uptime target you may request Service Credits:",
        credits: [
          {
            condition: "< 99.9 %",
            value: "10 % of monthly fee"
          },
          {
            condition: "< 99.0 %",
            value: "25 % of monthly fee"
          },
          {
            condition: "< 95.0 %",
            value: "50 % of monthly fee (maximum)"
          }
        ],
        footer: "Credits are applied to future invoices, cannot be exchanged for cash, and are your sole remedy for SLA violations."
      },
      "5": {
        title: "5. Claiming Service Credits",
        list: [
          "Open a support ticket within 48 h of the incident start.",
          "Include account details and a clear description of the outage.",
          "Allow us to verify the event with our internal monitoring."
        ],
        footer: "Claims received after 48 h may be denied."
      },
      "6": {
        title: "6. Scheduled Maintenance",
        content: "We may perform maintenance to preserve performance, security, or compliance. Maintenance windows are excluded from uptime calculations and, whenever possible, announced in advance."
      },
      "7": {
        title: "7. Hardware Replacement",
        content: "If a dedicated-server component fails we will replace it within two (2) hours of confirmed diagnosis. The timer starts when we acknowledge the ticket and ends when the new part is installed and powered on."
      },
      "8": {
        title: "8. Monitoring & Verification",
        content: "Only KrakenHosting\u2019s internal monitoring data is used to determine downtime for SLA purposes. External monitors may be consulted but are not authoritative."
      },
      "9": {
        title: "9. SLA Exclusions",
        content: "This SLA does not cover interruptions caused by:",
        list: [
          "Terms & Conditions or AUP violations",
          "Customer-installed software or scripts",
          "Malware or customer-side security breaches",
          "DDoS attacks directed at your service",
          "Configuration changes made by you",
          "Force-majeure events (natural disasters, war, sanctions, etc.)",
          "Upstream provider outages outside our control"
        ]
      },
      "10": {
        title: "10. Changes to this SLA",
        content: "We may update this SLA at any time; the revised version takes effect immediately upon publication on our website. Continued use of the Services after publication constitutes acceptance of the updated SLA."
      },
      "11": {
        title: "11. Contact",
        content: "Questions or credit requests, please contact:"
      }
    }
  }
};

// translations/sla/sv.json
var sv_default20 = {
  SLA: {
    title: "Serviceniv\xE5avtal",
    revised: "Reviderad: 12.12.2025",
    sections: {
      "1": {
        title: "1. Syfte och omfattning",
        content: "Detta SLA beskriver serviceniv\xE5m\xE5l, ers\xE4ttningar och begr\xE4nsningar som g\xE4ller f\xF6r alla KrakenHostings offshore-tj\xE4nster, inklusive VPS, dedikerade servrar, molnmilj\xF6er och anpassade hostingl\xF6sningar."
      },
      "2": {
        title: "2. Upptidsgaranti",
        content: "Upptid ber\xE4knas m\xE5nadsvis och representerar n\xE4tverkstillg\xE4nglighet fr\xE5n v\xE5r infrastruktur till uppstr\xF6ms-backbone-leverant\xF6rer.",
        list: [
          {
            term: "Standard hosting:",
            definition: "99,9 % m\xE5nadsupptid"
          },
          {
            term: "Premium hosting:",
            definition: "99,99 % m\xE5nadsupptid"
          }
        ]
      },
      "3": {
        title: "3. Viktiga definitioner",
        definitions: [
          {
            term: "Nertid:",
            definition: "Period under vilken Kunden inte kan n\xE5 servern p\xE5 grund av ett fel i KrakenHostings n\xE4tverk, verifierat av v\xE5r \xF6vervakning."
          },
          {
            term: "Utesluten otillg\xE4nglighet:",
            definition: "Schemalagt underh\xE5ll, kundfelkonfiguration, tredje parts programvarufel, DDoS eller annan fientlig trafik, force majeure-h\xE4ndelser, uppstr\xF6ms-avbrott eller eventuella problem utanf\xF6r KrakenHostings direkta kontroll."
          }
        ],
        support: {
          term: "Supportresponstid:",
          definition: "Tid mellan skapande av ticket och f\xF6rsta m\xE4nskliga bekr\xE4ftelse (inte l\xF6sning).",
          list: [
            "Standard SLA: \u2264 120 min",
            "Premium SLA: \u2264 30 min"
          ]
        }
      },
      "4": {
        title: "4. \xC5tg\xE4rder \u2013 Servicekrediter",
        content: "Om vi inte uppfyller det m\xE5natliga upptidsm\xE5let kan du beg\xE4ra servicekrediter:",
        credits: [
          {
            condition: "< 99,9 %",
            value: "10 % av m\xE5nadsavgiften"
          },
          {
            condition: "< 99,0 %",
            value: "25 % av m\xE5nadsavgiften"
          },
          {
            condition: "< 95,0 %",
            value: "50 % av m\xE5nadsavgiften (maximum)"
          }
        ],
        footer: "Krediter appliceras p\xE5 framtida fakturor, kan inte bytas mot kontanter och \xE4r din enda ers\xE4ttning f\xF6r SLA-\xF6vertr\xE4delser."
      },
      "5": {
        title: "5. Beg\xE4ran om servicekrediter",
        list: [
          "\xD6ppna en supportticket inom 48 timmar fr\xE5n incidentens start.",
          "Inkludera kontouppgifter och en tydlig beskrivning av avbrottet.",
          "L\xE5t oss verifiera h\xE4ndelsen med v\xE5r interna \xF6vervakning."
        ],
        footer: "Beg\xE4ran mottagna efter 48 timmar kan nekas."
      },
      "6": {
        title: "6. Schemalagt underh\xE5ll",
        content: "Vi kan utf\xF6ra underh\xE5ll f\xF6r att bevara prestanda, s\xE4kerhet eller efterlevnad. Underh\xE5llsf\xF6nster utesluts fr\xE5n upptidsber\xE4kningar och, n\xE4r det \xE4r m\xF6jligt, tillk\xE4nnages i f\xF6rv\xE4g."
      },
      "7": {
        title: "7. H\xE5rdvaruers\xE4ttning",
        content: "Om en dedikerad serverkomponent misslyckas kommer vi att ers\xE4tta den inom tv\xE5 (2) timmar efter bekr\xE4ftad diagnos. Timern startar n\xE4r vi bekr\xE4ftar tickern och slutar n\xE4r den nya delen \xE4r installerad och p\xE5slagen."
      },
      "8": {
        title: "8. \xD6vervakning och verifiering",
        content: "Endast KrakenHostings interna \xF6vervakningsdata anv\xE4nds f\xF6r att fastst\xE4lla nertid f\xF6r SLA-\xE4ndam\xE5l. Externa \xF6vervakare kan konsulteras men \xE4r inte auktoritativa."
      },
      "9": {
        title: "9. SLA-undantag",
        content: "Detta SLA t\xE4cker inte avbrott orsakade av:",
        list: [
          "Allm\xE4nna villkor eller AUP-\xF6vertr\xE4delser",
          "Kundinstallerad programvara eller skript",
          "Skadlig programvara eller s\xE4kerhetsintr\xE5ng p\xE5 kundsidan",
          "DDoS-attacker riktade mot din tj\xE4nst",
          "Konfigurations\xE4ndringar gjorda av dig",
          "Force majeure-h\xE4ndelser (naturkatastrofer, krig, sanktioner, etc.)",
          "Uppstr\xF6msleverant\xF6rsavbrott utanf\xF6r v\xE5r kontroll"
        ]
      },
      "10": {
        title: "10. \xC4ndringar av detta SLA",
        content: "Vi kan uppdatera detta SLA n\xE4r som helst; den reviderade versionen tr\xE4der i kraft omedelbart vid publicering p\xE5 v\xE5r webbplats. Fortsatt anv\xE4ndning av Tj\xE4nsterna efter publicering utg\xF6r godk\xE4nnande av det uppdaterade SLA."
      },
      "11": {
        title: "11. Kontakt",
        content: "Fr\xE5gor eller kreditbeg\xE4randen, v\xE4nligen kontakta:"
      }
    }
  }
};

// translations/ssl/en.json
var en_default21 = {
  SslMetadata: {
    title: "Sectigo SSL Certificates - Kraken Hosting",
    description: "Secure your website with Sectigo SSL/TLS certificates. Enhanced security, better SEO, and increased trust."
  },
  SslHero: {
    title: "Fast and secure website with Sectigo SSL",
    description: "Upgrade your website with an SSL/TLS certificate from Sectigo and enhance your site's security \u2013 and gain increased trust from your visitors in the process!",
    features: {
      security: {
        title: "Higher security"
      },
      seo: {
        title: "Better SEO"
      },
      padlock: {
        title: "Padlock icon in the browser"
      }
    }
  },
  SslBenefits: {
    title: "3 benefits of Sectigo SSL/TLS",
    blocks: {
      brand_trust: {
        title: "Enhanced Brand Trust and Credibility",
        description: "Sectigo is one of the most recognized names in web security. Displaying a Sectigo trust seal and the browser padlock icon immediately signals to your visitors that your business is legitimate and their data is handled by a global leader in encryption."
      },
      encryption: {
        title: "Advanced Data Encryption and Integrity",
        description: "Sectigo SSL/TLS certificates provide high-level 256-bit encryption, protecting sensitive information like login credentials, personal data, and credit card numbers. This ensures that data remains private and cannot be intercepted or altered during transit."
      },
      seo: {
        title: "Improved SEO Rankings",
        description: "Search engines like Google prioritize secure websites (HTTPS) in their search results. By using a Sectigo certificate, you not only secure your site but also improve your visibility, making it easier for potential clients to find your services."
      }
    }
  },
  SslInstallation: {
    title: "Install SSL with krakenhosting.io in 3 simple steps",
    steps: {
      order: {
        title: "1. Order",
        description: "We will issue your SSL certificate as soon as you have paid for your order."
      },
      install: {
        title: "2. Install",
        description: "We automatically install the certificate for you if you have web hosting with us. If you are using a different web host instead, you will need to copy the certificate information in your control panel."
      },
      redirect: {
        title: "3. Redirect",
        description: "You can easily redirect your website to your new HTTPS address in your control panel. Done!"
      }
    },
    pricing: {
      title: "Sectigo SSL Wildcard",
      subtitle: "Secure your website with trusted Sectigo SSL/TLS certificates.",
      from: "From",
      price: "\u20AC140",
      duration: "12 month - \u20AC140",
      button: "Order now"
    }
  }
};

// translations/ssl/sv.json
var sv_default21 = {
  SslMetadata: {
    title: "Sectigo SSL-certifikat - Kraken Hosting",
    description: "S\xE4kra din webbplats med Sectigo SSL/TLS-certifikat. F\xF6rb\xE4ttrad s\xE4kerhet, b\xE4ttre SEO och \xF6kat f\xF6rtroende."
  },
  SslHero: {
    title: "Snabb och s\xE4ker webbplats med Sectigo SSL",
    description: "Uppgradera din webbplats med ett SSL/TLS-certifikat fr\xE5n Sectigo och f\xF6rb\xE4ttra din webbplats s\xE4kerhet \u2013 och f\xE5 \xF6kat f\xF6rtroende fr\xE5n dina bes\xF6kare!",
    features: {
      security: {
        title: "H\xF6gre s\xE4kerhet"
      },
      seo: {
        title: "B\xE4ttre SEO"
      },
      padlock: {
        title: "H\xE4ngl\xE5sikon i webbl\xE4saren"
      }
    }
  },
  SslBenefits: {
    title: "3 f\xF6rdelar med Sectigo SSL/TLS",
    blocks: {
      brand_trust: {
        title: "F\xF6rb\xE4ttrat varum\xE4rkesf\xF6rtroende och trov\xE4rdighet",
        description: "Sectigo \xE4r ett av de mest erk\xE4nda namnen inom webs\xE4kerhet. Att visa ett Sectigo-f\xF6rtroendeemblem och h\xE4ngl\xE5sikonen signalerar omedelbart till dina bes\xF6kare att ditt f\xF6retag \xE4r legitimt och att deras data hanteras av en global ledare inom kryptering."
      },
      encryption: {
        title: "Avancerad datakryptering och integritet",
        description: "Sectigo SSL/TLS-certifikat ger h\xF6g krypteringsniv\xE5 p\xE5 256 bitar, vilket skyddar k\xE4nslig information som inloggningsuppgifter, personuppgifter och kreditkortsnummer. Det s\xE4kerst\xE4ller att data f\xF6rblir privat och inte kan avlyssnas eller \xE4ndras under \xF6verf\xF6ring."
      },
      seo: {
        title: "F\xF6rb\xE4ttrade SEO-rankningar",
        description: "S\xF6kmotorer som Google prioriterar s\xE4kra webbplatser (HTTPS) i sina s\xF6kresultat. Genom att anv\xE4nda ett Sectigo-certifikat s\xE4kerheter du inte bara din webbplats utan f\xF6rb\xE4ttrar ocks\xE5 din synlighet, vilket g\xF6r det l\xE4ttare f\xF6r potentiella kunder att hitta dina tj\xE4nster."
      }
    }
  },
  SslInstallation: {
    title: "Installera SSL med krakenhosting.io i 3 enkla steg",
    steps: {
      order: {
        title: "1. Best\xE4ll",
        description: "Vi utf\xE4rdar ditt SSL-certifikat s\xE5 snart du har betalat f\xF6r din best\xE4llning."
      },
      install: {
        title: "2. Installera",
        description: "Vi installerar automatiskt certifikatet \xE5t dig om du har webbhosting hos oss. Om du anv\xE4nder en annan webbhostingleverant\xF6r beh\xF6ver du kopiera certifikatinformationen i din kontrollpanel."
      },
      redirect: {
        title: "3. Omdirigera",
        description: "Du kan enkelt omdirigera din webbplats till din nya HTTPS-adress i din kontrollpanel. Klart!"
      }
    },
    pricing: {
      title: "Sectigo SSL Wildcard",
      subtitle: "S\xE4kra din webbplats med betrodda Sectigo SSL/TLS-certifikat.",
      from: "Fr\xE5n",
      price: "\u20AC140",
      duration: "12 m\xE5nader - \u20AC140",
      button: "Best\xE4ll nu"
    }
  }
};

// translations/terms/en.json
var en_default22 = {
  Terms: {
    title: "Terms & Conditions",
    revised: "Revised: 12.12.2025",
    overview: {
      title: "Overview",
      content: 'READ THIS AGREEMENT CAREFULLY BEFORE USING ANY KRAKEN SERVICE. THIS IS A LEGALLY BINDING AGREEMENT BETWEEN CUSTOMER (referred to herein as "Customer") AND KRAKEN.',
      agreement: "Kraken agrees to provide and furnish services to the Customer, subject to the following Terms of Service. Use of the Kraken service constitutes acceptance and agreement to our Terms of Service. We reserve the right to make changes to the provided Terms of Service as needed, without notice to our clients."
    },
    sections: {
      "1": {
        title: "1. Service Nature",
        content: "KrakenHosting provides privacy-focused and jurisdictionally distributed hosting services. Server locations may vary across multiple countries, and infrastructure may change without prior notice. All Services are provided \u201Cas-is\u201D, without warranties, and with the understanding that offshore hosting operates under different legal expectations than domestic hosting providers."
      },
      "2": {
        title: "2. Account Registration",
        content: "To create an account, you must provide accurate and up-to-date information. We reserve the right to refuse service, request verification, or terminate accounts at our discretion. You are responsible for all activity conducted through your account."
      },
      "3": {
        title: "3. Acceptable Use Policy (AUP)",
        content: "Customers must not use the Services for:",
        list: [
          "Child sexual abuse material (zero tolerance)",
          "Malware, ransomware, botnets",
          "Phishing, identity theft, or financial fraud schemes",
          "Sending unsolicited bulk email (SPAM)",
          "Activities that intentionally cause harm to networks or third parties",
          "Hosting content illegal under universally recognized international standards"
        ],
        footer: "Grey-area or high-risk content (IPTV, adult content, crypto services, privacy tools, proxies, etc.) is allowed as long as it does not violate the laws of the hosting jurisdiction and does not threaten infrastructure stability. We reserve the right to decide what constitutes abuse."
      },
      "4": {
        title: "4. Customer Responsibilities",
        content: "You are solely responsible for:",
        list: [
          "The content you host",
          "The security and configuration of your server",
          "Maintaining backups",
          "Ensuring compliance with all applicable laws relevant to your use",
          "Responding to forwarded complaints"
        ],
        footer: "KrakenHosting is not liable for data loss, misconfiguration, breaches caused by weak credentials, or failure to secure your environment."
      },
      "5": {
        title: "5. Payment Terms",
        list: [
          "Payments must be completed before service activation.",
          "Late or missing payments result in automatic suspension.",
          "We do not restore data from expired services.",
          "Crypto payments are final and non-refundable due to blockchain immutability.",
          "Refunds (if any) are given solely at KrakenHosting\u2019s discretion."
        ],
        footer: "Chargebacks result in immediate account termination."
      },
      "6": {
        title: "6. Service Level Agreement (SLA)",
        content: "We target 99.9% uptime monthly, excluding:",
        list: [
          "Scheduled maintenance",
          "External network outages",
          "Cyberattacks (e.g., DDoS)",
          "Force majeure events",
          "Customer-caused configuration issues"
        ],
        footer: "If uptime falls below SLA, customers may request service credits. Service credits are the sole remedy for downtime."
      },
      "7": {
        title: "7. Abuse & Notice Handling",
        content: "KrakenHosting is an offshore provider. We do not automatically enforce foreign legal notices. However:",
        list: [
          "Valid complaints may be forwarded to the customer",
          "Only complaints based on the hosting jurisdiction\u2019s laws may require action",
          "Repeated, severe abuse affecting network health can result in suspension"
        ],
        footer: "KrakenHosting does not monitor customer content and is not liable for hosted material."
      },
      "8": {
        title: "8. Intellectual Property Rights",
        list: [
          "You retain ownership of all content you upload.",
          "You grant KrakenHosting a non-exclusive license to store, transmit, and process data solely for delivering the Services.",
          "KrakenHosting owns all operational software, backend systems, branding, infrastructure, and intellectual property related to the Service."
        ]
      },
      "9": {
        title: "9. Privacy & Data Protection",
        content: "KrakenHosting follows strict internal privacy principles:",
        list: [
          "We do not sell customer data.",
          "We do not monitor customer activity.",
          "We do not retain logs unless required by the hosting jurisdiction.",
          "We do not respond to foreign government requests unless legally required under applicable local law."
        ],
        footer: "For EU clients, KrakenHosting adheres to GDPR principles, but is not an EU-based entity. See our Privacy Policy for full details."
      },
      "10": {
        title: "10. Suspension & Termination",
        content: "We may suspend or terminate service if:",
        list: [
          "Payments are late",
          "AUP is violated",
          "Repeated abuse complaints threaten operational stability",
          "Fraudulent, false, or misleading information is provided",
          "Activities present legal or technical risks"
        ],
        footer: "No refund is provided in cases of violation or termination."
      },
      "11": {
        title: "11. Limitation of Liability",
        content: "To the fullest extent permitted by international commercial standards:",
        list: [
          "Services are provided without warranties of any kind",
          "KrakenHosting is not responsible for:\n  \u2013 Lost profits\n  \u2013 Business interruption\n  \u2013 Data loss\n  \u2013 Security breaches caused by user negligence\n  \u2013 Third-party actions",
          "Our total liability is strictly limited to the amount paid by the customer in the last 12 months."
        ]
      },
      "12": {
        title: "12. Indemnification",
        content: "You agree to indemnify and hold KrakenHosting harmless against any claims, damages, or liabilities arising from:",
        list: [
          "Your content",
          "Your activities using the Services",
          "Legal disputes involving your hosted material",
          "Violations of these Terms"
        ]
      },
      "13": {
        title: "13. Force Majeure",
        content: "We are not liable for delays or failures caused by circumstances outside our reasonable control, including:",
        list: [
          "Natural disasters",
          "Cyberattacks",
          "Political instability",
          "Power or global network failures",
          "War, sanctions, or regulatory actions"
        ],
        footer: "Services may be partially or fully unavailable during such events."
      },
      "14": {
        title: "14. Governing Law & Dispute Resolution (International / Multi-Jurisdictional)",
        content: "This Agreement is governed by general principles of international commercial law and cross-border digital service norms. Because KrakenHosting operates servers in multiple jurisdictions, and because locations may change over time, no single national laws shall exclusively govern this Agreement.\n\nAny dispute, claim, or controversy shall be resolved exclusively through binding arbitration, conducted:",
        list: [
          "In English",
          "By a neutral arbitrator mutually agreed upon",
          "Either remotely via secure online platform, or",
          "At a mutually agreed physical location"
        ],
        footer: "Arbitration decisions are final and binding. Class actions and group litigation are not permitted. Each party bears its own legal costs unless the arbitrator decides otherwise."
      },
      "15": {
        title: "15. Modifications to Terms",
        content: "We may update or modify these Terms at any time. Updated Terms take effect immediately upon publication. Continued use of the Services constitutes acceptance of the updated Agreement."
      },
      "16": {
        title: "16. Corporate Entity Information",
        content: "This website and the services offered are operated by Northlayer Web Services LLC. PixelPilot Holdings LLC acts as the parent holding company."
      },
      "17": {
        title: "17. Contact",
        content: "KrakenHosting Legal & Support"
      }
    }
  }
};

// translations/terms/sv.json
var sv_default22 = {
  Terms: {
    title: "Allm\xE4nna villkor",
    revised: "Reviderad: 12.12.2025",
    overview: {
      title: "\xD6versikt",
      content: 'L\xC4S DETTA AVTAL NOGGRANT INNAN DU ANV\xC4NDER N\xC5GON KRAKEN-TJ\xC4NST. DETTA \xC4R ETT JURIDISKT BINDANDE AVTAL MELLAN KUNDEN (h\xE4ri kallad "Kunden") OCH KRAKEN.',
      agreement: "Kraken \xE5tar sig att tillhandah\xE5lla och leverera tj\xE4nster till Kunden, med f\xF6rbeh\xE5ll f\xF6r f\xF6ljande Tj\xE4nstevillkor. Anv\xE4ndning av Kraken-tj\xE4nsten utg\xF6r accept och godk\xE4nnande av v\xE5ra Allm\xE4nna villkor. Vi f\xF6rbeh\xE5ller oss r\xE4tten att g\xF6ra \xE4ndringar i de tillhandah\xE5llna Tj\xE4nstevillkoren efter behov, utan meddelande till v\xE5ra kunder."
    },
    sections: {
      "1": {
        title: "1. Tj\xE4nstens natur",
        content: 'KrakenHosting tillhandah\xE5ller integritetsfokuserade och jurisdiktionellt distribuerade hostingtj\xE4nster. Serverplatser kan variera \xF6ver flera l\xE4nder, och infrastruktur kan \xE4ndras utan f\xF6reg\xE5ende meddelande. Alla Tj\xE4nster tillhandah\xE5lls "i befintligt skick", utan garantier, och med f\xF6rst\xE5elsen f\xF6r att offshore-hosting opererar under andra juridiska f\xF6rv\xE4ntningar \xE4n inhemska hostingleverant\xF6rer.'
      },
      "2": {
        title: "2. Kontoregistrering",
        content: "F\xF6r att skapa ett konto m\xE5ste du tillhandah\xE5lla korrekt och uppdaterad information. Vi f\xF6rbeh\xE5ller oss r\xE4tten att v\xE4gra tj\xE4nst, beg\xE4ra verifiering eller avsluta konton efter eget gottfinnande. Du \xE4r ansvarig f\xF6r all aktivitet som genomf\xF6rs genom ditt konto."
      },
      "3": {
        title: "3. Policy f\xF6r acceptabel anv\xE4ndning (AUP)",
        content: "Kunder f\xE5r inte anv\xE4nda Tj\xE4nsterna f\xF6r:",
        list: [
          "Sexuellt utnyttjande av barn (nolltolerans)",
          "Skadlig programvara, utpressningsprogram, botn\xE4t",
          "Phishing, identitetsst\xF6ld eller finansbedr\xE4gerischeman",
          "Skicka oombedda massmejl (SPAM)",
          "Aktiviteter som avsiktligt orsakar skada p\xE5 n\xE4tverk eller tredje parter",
          "V\xE4rdskap av inneh\xE5ll som \xE4r olagligt enligt allm\xE4nt erk\xE4nda internationella standarder"
        ],
        footer: "Gr\xE5zons- eller h\xF6griskinneh\xE5ll (IPTV, vuxet inneh\xE5ll, kryptotj\xE4nster, integritetsverktyg, proxies, etc.) \xE4r till\xE5tet s\xE5 l\xE4nge det inte kr\xE4nker lagarna i v\xE4rdlandet och inte hotar infrastrukturstabiliteten. Vi f\xF6rbeh\xE5ller oss r\xE4tten att avg\xF6ra vad som utg\xF6r missbruk."
      },
      "4": {
        title: "4. Kundens ansvar",
        content: "Du \xE4r ensamt ansvarig f\xF6r:",
        list: [
          "Inneh\xE5llet du \xE4r v\xE4rd f\xF6r",
          "S\xE4kerheten och konfigurationen av din server",
          "Underh\xE5ll av s\xE4kerhetskopior",
          "S\xE4kerst\xE4llande av efterlevnad av alla till\xE4mpliga lagar relevanta f\xF6r din anv\xE4ndning",
          "Svara p\xE5 vidarebefordrade klagom\xE5l"
        ],
        footer: "KrakenHosting \xE4r inte ansvarigt f\xF6r dataf\xF6rlust, felkonfiguration, intr\xE5ng orsakade av svaga autentiseringsuppgifter eller misslyckande med att s\xE4kra din milj\xF6."
      },
      "5": {
        title: "5. Betalningsvillkor",
        list: [
          "Betalning m\xE5ste slutf\xF6ras f\xF6re tj\xE4nsteaktivering.",
          "F\xF6rsenade eller uteblivna betalningar resulterar i automatisk suspension.",
          "Vi \xE5terst\xE4ller inte data fr\xE5n utg\xE5ngna tj\xE4nster.",
          "Kryptobetalningar \xE4r slutgiltiga och \xE5terbetalas inte p\xE5 grund av blockchainens of\xF6r\xE4nderlighet.",
          "\xC5terbetalningar (om n\xE5gra) ges endast efter KrakenHostings eget gottfinnande."
        ],
        footer: "Chargebacks resulterar i omedelbart kontoupph\xF6rande."
      },
      "6": {
        title: "6. Serviceniv\xE5avtal (SLA)",
        content: "Vi siktar p\xE5 99,9% upptid m\xE5nadsvis, exklusive:",
        list: [
          "Schemalagt underh\xE5ll",
          "Extern n\xE4tverksavbrott",
          "Cyberattacker (t.ex. DDoS)",
          "Force majeure-h\xE4ndelser",
          "Kundorsakade konfigurationsproblem"
        ],
        footer: "Om upptiden faller under SLA kan kunder beg\xE4ra servicekrediter. Servicekrediter \xE4r den enda ers\xE4ttningen f\xF6r avbrott."
      },
      "7": {
        title: "7. Missbruks- och meddelandehantering",
        content: "KrakenHosting \xE4r en offshore-leverant\xF6r. Vi verkst\xE4ller inte utl\xE4ndska r\xE4ttsliga meddelanden automatiskt. Dock:",
        list: [
          "Giltiga klagom\xE5l kan vidarebefordras till kunden",
          "Endast klagom\xE5l baserade p\xE5 v\xE4rdlandets lagar kan kr\xE4va \xE5tg\xE4rd",
          "Upprepade, allvarliga missbruk som p\xE5verkar n\xE4tverksh\xE4lsan kan resultera i suspension"
        ],
        footer: "KrakenHosting \xF6vervakar inte kundinneh\xE5ll och \xE4r inte ansvarigt f\xF6r v\xE4rdat material."
      },
      "8": {
        title: "8. Immateriella r\xE4ttigheter",
        list: [
          "Du beh\xE5ller \xE4gandet av allt inneh\xE5ll du laddar upp.",
          "Du ger KrakenHosting en icke-exklusiv licens att lagra, \xF6verf\xF6ra och bearbeta data uteslutande f\xF6r leverans av Tj\xE4nsterna.",
          "KrakenHosting \xE4ger all operativ programvara, backend-system, varum\xE4rke, infrastruktur och immateriella r\xE4ttigheter relaterade till Tj\xE4nsten."
        ]
      },
      "9": {
        title: "9. Integritet och dataskydd",
        content: "KrakenHosting f\xF6ljer strikta interna integritetsprinciper:",
        list: [
          "Vi s\xE4ljer inte kunddata.",
          "Vi \xF6vervakar inte kundaktivitet.",
          "Vi beh\xE5ller inte loggar om det inte kr\xE4vs av v\xE4rdlandets lagstiftning.",
          "Vi svarar inte p\xE5 utl\xE4ndska statliga beg\xE4ran om det inte \xE4r lagligt kr\xE4vt enligt till\xE4mplig lokal lagstiftning."
        ],
        footer: "F\xF6r EU-kunder f\xF6ljer KrakenHosting GDPR-principerna, men \xE4r inte ett EU-registrerat f\xF6retag. Se v\xE5r Integritetspolicy f\xF6r fullst\xE4ndiga detaljer."
      },
      "10": {
        title: "10. Suspension och upps\xE4gning",
        content: "Vi kan suspendera eller s\xE4ga upp tj\xE4nst om:",
        list: [
          "Betalningar \xE4r f\xF6rsenade",
          "AUP \xF6vertr\xE4ds",
          "Upprepade missbruksklagom\xE5l hotar operativ stabilitet",
          "Bedr\xE4glig, falsk eller vilseledande information tillhandah\xE5lls",
          "Aktiviteter presenterar juridiska eller tekniska risker"
        ],
        footer: "Ingen \xE5terbetalning tillhandah\xE5lls vid \xF6vertr\xE4delse eller upps\xE4gning."
      },
      "11": {
        title: "11. Begr\xE4nsning av ansvar",
        content: "Till den omfattning som till\xE5ts av internationella kommersiella standarder:",
        list: [
          "Tj\xE4nster tillhandah\xE5lls utan garantier av n\xE5got slag",
          "KrakenHosting \xE4r inte ansvarigt f\xF6r:\n  \u2013 F\xF6rlorade vinster\n  \u2013 Aff\xE4rsavbrott\n  \u2013 Dataf\xF6rlust\n  \u2013 S\xE4kerhetsintr\xE5ng orsakade av anv\xE4ndarens oaktsamhet\n  \u2013 Tredje parts \xE5tg\xE4rder",
          "V\xE5rt totala ansvar \xE4r strikt begr\xE4nsat till det belopp som betalats av kunden under de senaste 12 m\xE5naderna."
        ]
      },
      "12": {
        title: "12. Skadesl\xF6shet",
        content: "Du samtycker till att h\xE5lla KrakenHosting skadesl\xF6st mot eventuella anspr\xE5k, skador eller skulder som uppst\xE5r fr\xE5n:",
        list: [
          "Ditt inneh\xE5ll",
          "Dina aktiviteter vid anv\xE4ndning av Tj\xE4nsterna",
          "R\xE4ttsliga tvister som involverar ditt v\xE4rdinneh\xE5ll",
          "\xD6vertr\xE4delser av dessa Villkor"
        ]
      },
      "13": {
        title: "13. Force majeure",
        content: "Vi \xE4r inte ansvariga f\xF6r f\xF6rseningar eller fel orsakade av omst\xE4ndigheter utanf\xF6r v\xE5r rimliga kontroll, inklusive:",
        list: [
          "Naturkatastrofer",
          "Cyberattacker",
          "Politisk instabilitet",
          "Str\xF6m- eller globala n\xE4tverksfel",
          "Krig, sanktioner eller regulatoriska \xE5tg\xE4rder"
        ],
        footer: "Tj\xE4nster kan vara delvis eller helt otillg\xE4ngliga under s\xE5dana h\xE4ndelser."
      },
      "14": {
        title: "14. Lagval och tvistl\xF6sning (Internationell/multijurisdiktionell)",
        content: "Detta Avtal regleras av allm\xE4nna principer f\xF6r internationell kommersiell lagstiftning och gr\xE4ns\xF6verskridande digitala servicenormer. Eftersom KrakenHosting driver servrar i flera jurisdiktioner, och eftersom platser kan \xE4ndras \xF6ver tid, ska ingen enskild nationell lag uteslutande reglera detta Avtal.\n\nVarje tvist, anspr\xE5k eller kontrovers ska uteslutande l\xF6sas genom bindande medling, genomf\xF6rd:",
        list: [
          "P\xE5 engelska",
          "Av en neutral medlare som parterna gemensamt kommer \xF6verens om",
          "Antingen remot via s\xE4ker online-plattform, eller",
          "P\xE5 en gemensamt \xF6verenskommen fysisk plats"
        ],
        footer: "Medlingsbeslut \xE4r slutgiltiga och bindande. Klass\xE5tg\xE4rder och grupptvister \xE4r inte till\xE5tna. Varje part b\xE4r sina egna r\xE4ttsliga kostnader om inte medlaren beslutar annorlunda."
      },
      "15": {
        title: "15. \xC4ndringar av villkoren",
        content: "Vi kan uppdatera eller modifiera dessa Villkor n\xE4r som helst. Uppdaterade Villkor tr\xE4der i kraft omedelbart vid publicering. Fortsatt anv\xE4ndning av Tj\xE4nsterna utg\xF6r godk\xE4nnande av det uppdaterade Avtalet."
      },
      "16": {
        title: "16. F\xF6retagsinformation",
        content: "Denna webbplats och de tj\xE4nster som erbjuds drivs av Northlayer Web Services LLC. PixelPilot Holdings LLC agerar som moderbolag."
      },
      "17": {
        title: "17. Kontakt",
        content: "KrakenHosting Juridik och Support"
      }
    }
  }
};

// translations/vpn/en.json
var en_default23 = {
  VPNMetadata: {
    title: "Kraken Secure VPN - Anonymous & Secure",
    description: "Protect your digital identity with Kraken Secure VPN. Enterprise-grade encryption, zero logs, and total freedom."
  },
  VPNHero: {
    title: "Kraken Secure VPN",
    description: "Reclaim your digital freedom. Kraken Secure VPN encrypts your connection, masks your identity, and provides a secure tunnel through the chaotic depths of the internet. Surf without boundaries, browse without footprints.",
    features: {
      security: {
        title: "Ironclad Security",
        description: "Enterprise-grade encryption protecting your every packet."
      },
      privacy: {
        title: "Total Privacy",
        description: "Your data is yours alone. We ensure no one else sees it."
      },
      simplicity: {
        title: "Instant Protection",
        description: "Secure your connection with a single, intuitive click."
      }
    }
  },
  WhatIsVpn: {
    banner_title: "What is Business VPN?",
    content_title: "what you get",
    content_description: "Hybrid work is here to stay, and so are the non-compliance risks and cyber threats it creates. That\u2019s why every modern business needs a Virtual Private Network (VPN).",
    bullets: {
      point_1: "Encrypts sensitive data in transit",
      point_2: "Secures remote access",
      point_3: "Strengthens compliance"
    },
    pricing_card: {
      card_title: "Business VPN Plan",
      card_description: "Secure your entire team with one simple plan.",
      price_prefix: "From",
      price_value: "\u20AC9.99",
      price_suffix: "/user/mo",
      dropdown_label: "12 month - \u20AC9.99/user",
      button: "Start Free Trial"
    }
  },
  WhoIsVpnFor: {
    title: "Who is a Business VPN for?",
    startups: {
      title: "Startups",
      description: "Affordable enterprise-grade security that scales as you grow"
    },
    smbs: {
      title: "SMBs",
      description: "Simple, fast-to-deploy protection for remote teams and hybrid work"
    },
    enterprises: {
      title: "Enterprises",
      description: "Seamless site-to-site connectivity that keeps global teams secure"
    }
  },
  WhyKrakenVpn: {
    title: "Why Kraken VPN is the best for business out there",
    fast: {
      title: "One of the fastest VPN",
      description: "A new-generation VPN protocol that offers an improved connection, faster speeds, and better security measures than other VPN protocols."
    },
    secure: {
      title: "Secures companies of any size",
      description: "NordLayer can integrate seamlessly with your current suite of applications and resources without disruption to your workforce. This makes NordLayer a great choice as a VPN for small business or a VPN for corporate network."
    }
  }
};

// translations/vpn/sv.json
var sv_default23 = {
  VPNMetadata: {
    title: "Kraken Secure VPN - Anonym och s\xE4ker",
    description: "Skydda din digitala identitet med Kraken Secure VPN. F\xF6retagsklassad kryptering, noll loggar och total frihet."
  },
  VPNHero: {
    title: "Kraken Secure VPN",
    description: "\xC5terer\xF6vra din digitala frihet. Kraken Secure VPN krypterar din anslutning, maskerar din identitet och ger en s\xE4ker tunnel genom internetts kaosa. Surfa utan gr\xE4nser, bl\xE4ddra utan sp\xE5r.",
    features: {
      security: {
        title: "St\xE5lh\xE4rdad s\xE4kerhet",
        description: "F\xF6retagsklassad kryptering som skyddar varje paket."
      },
      privacy: {
        title: "Total integritet",
        description: "Dina data \xE4r bara dina. Vi s\xE4kerst\xE4ller att ingen annan ser dem."
      },
      simplicity: {
        title: "Omedelbart skydd",
        description: "S\xE4kra din anslutning med en enda intuitiv klickning."
      }
    }
  },
  WhatIsVpn: {
    banner_title: "Vad \xE4r f\xF6retags-VPN?",
    content_title: "vad du f\xE5r",
    content_description: "Hybridarbete \xE4r h\xE4r f\xF6r att stanna, och detsamma g\xE4ller f\xF6r de risker och cyberhot det skapar. Det \xE4r d\xE4rf\xF6r varje modernt f\xF6retag beh\xF6ver ett virtuellt privat n\xE4tverk (VPN).",
    bullets: {
      point_1: "Krypterar k\xE4nslig data under transport",
      point_2: "S\xE4krar fj\xE4rr\xE5tkomst",
      point_3: "St\xE4rker efterlevnaden"
    },
    pricing_card: {
      card_title: "F\xF6retags-VPN-plan",
      card_description: "S\xE4kra hela ditt team med en enkel plan.",
      price_prefix: "Fr\xE5n",
      price_value: "\u20AC9.99",
      price_suffix: "/anv\xE4ndare/m\xE5n",
      dropdown_label: "12 m\xE5nader - \u20AC9.99/anv\xE4ndare",
      button: "Starta gratis provperiod"
    }
  },
  WhoIsVpnFor: {
    title: "Vem \xE4r f\xF6retags-VPN f\xF6r?",
    startups: {
      title: "Startups",
      description: "Prisv\xE4rd f\xF6retagsklassad s\xE4kerhet som v\xE4xer med dig"
    },
    smbs: {
      title: "SM-f\xF6retag",
      description: "Enkelt, snabbutplacerat skydd f\xF6r fj\xE4rrteam och hybridarbete"
    },
    enterprises: {
      title: "F\xF6retag",
      description: "S\xF6ml\xF6s plats-till-plats-anslutning som h\xE5ller globala team s\xE4kra"
    }
  },
  WhyKrakenVpn: {
    title: "Varf\xF6r Kraken VPN \xE4r det b\xE4sta f\xF6r f\xF6retag",
    fast: {
      title: "En av de snabbaste VPN",
      description: "Ett VPN-protokoll av ny generation som erbjuder f\xF6rb\xE4ttrad anslutning, snabbare hastigheter och b\xE4ttre s\xE4kerhets\xE5tg\xE4rder \xE4n andra VPN-protokoll."
    },
    secure: {
      title: "S\xE4krar f\xF6retag av alla storlekar",
      description: "NordLayer kan s\xF6ml\xF6st integrera med din nuvarande svit av applikationer och resurser utan st\xF6rningar f\xF6r din arbetsstyrka. Detta g\xF6r NordLayer till ett utm\xE4rkt val som VPN f\xF6r sm\xE5 f\xF6retag eller VPN f\xF6r f\xF6retagsn\xE4tverk."
    }
  }
};

// translations/vps/en.json
var en_default24 = {
  VPSHero: {
    title: "VPS Hosting",
    subtitle: "Run your apps on next-generation VPS hosting with high-speed performance, flexible scaling, and root-level control. Ideal for developers and growing businesses.",
    features: [
      "99.99% Uptime Guarantee",
      "Free Real-Time Snapshot",
      "Free DDoS Protection",
      "24/7 Expert Support"
    ],
    starting_at: "Starting at",
    price: "\u20AC9.90",
    period: "/mo*",
    cta_button: "View plans",
    bottom_features: {
      bandwidth: "Unlimited Bandwidth & Databases",
      ddos: "Free DDoS Protection",
      managed: "Managed servers"
    }
  },
  VPSPricing: {
    title: "Best VPS Hosting Plans for Every Project",
    subtitle: "Get the ideal mix of performance, reliability, and value with our fully managed VPS hosting for all your projects.",
    managed_server: "Managed server",
    order_now: "Order now",
    plans: {
      basic: {
        name: "VPS Basic",
        description: "Perfect affordable hosting for beginners.",
        price: "\u20AC9.90",
        period: "/mo",
        model: "Kraken-KVM-NVMe-2",
        original_price: "\u20AC9.90 - 1 month",
        features: [
          "1 vCore @ 4.20+ GHz",
          "2GB RAM DDR5",
          "50 GB NVMe SSD",
          "1 IPv4 Dedicated IP",
          "Free SSL Certificate(s)",
          "Free 30-Days Money-Back"
        ],
        bandwidth: "Unmetered Bandwidth 10 Gbit/s"
      },
      business: {
        name: "VPS Business",
        description: "Strong hosting built for medium businesses.",
        price: "\u20AC12.99",
        period: "/mo",
        model: "Kraken-KVM-NVMe-3",
        original_price: "\u20AC13.00 - 1 month",
        features: [
          "2 vCores @ 4.20+ GHz",
          "3GB RAM DDR5",
          "75 GB NVMe SSD",
          "1 IPv4 Dedicated IP",
          "Free SSL Certificate(s)",
          "Free 30-Days Money-Back"
        ],
        bandwidth: "Unmetered Bandwidth 10 Gbit/s"
      },
      growster: {
        name: "VPS Growster",
        description: "Advanced resources for expanding projects.",
        price: "\u20AC17.99",
        period: "/mo",
        model: "Kraken-KVM-NVMe-4",
        original_price: "\u20AC17.99 - 1 month",
        features: [
          "2 vCores @ 4.20+ GHz",
          "4GB RAM DDR5",
          "100 GB NVMe SSD",
          "1 IPv4 Dedicated IP",
          "Free SSL Certificate(s)",
          "Free 30-Days Money-Back"
        ],
        bandwidth: "Unmetered Bandwidth 10 Gbit/s"
      },
      kraken_one: {
        name: "VPS Kraken one",
        description: "The ultimate VPS tier with maximum resources",
        price: "\u20AC32.00",
        period: "/mo",
        model: "Kraken-KVM-NVMe-8",
        original_price: "\u20AC32.00 - 1 month",
        features: [
          "4 vCores @ 4.20+ GHz",
          "8GB RAM DDR5",
          "200 GB NVMe SSD",
          "1 IPv4 Dedicated IP",
          "Free SSL Certificate(s)",
          "Free 30-Days Money-Back"
        ],
        bandwidth: "Unmetered Bandwidth 10 Gbit/s"
      }
    },
    bottom_cta: {
      title: "Need more power? Check our Dedicated Servers",
      subtitle: "Upgrade to dedicated VM performance with high-clock 4.3 GHz CPUs and more resources for heavier workloads.",
      button: "Dedicated Servers"
    }
  },
  VPSFeatures: {
    title: "Scale Globally with High-Performance VPS Hosting",
    subtitle: "Achieve worldwide reach with infrastructure engineered for maximum speed and uncompromising reliability. Our flexible VPS solutions ensure a seamless digital experience for your users, no matter where they are located.",
    cards: [
      {
        title: "Enterprise-Grade Performance.",
        description: "Deploy workloads on powerful VPS infrastructure built for consistency, speed, and high availability.",
        image: "/images/vps/VPS (1).svg",
        alt: "Enterprise-Grade Performance"
      },
      {
        title: "Boost Your SEO Performance",
        description: "Faster servers mean better SEO rankings, improved user experience, and more global traffic.",
        image: "/images/vps/VPS (2).svg",
        alt: "Boost SEO"
      },
      {
        title: "Unlimited Bandwidth",
        description: "There are no limits on the amount of traffic your hosted site or app can receive. All we ask is that you comply with our unlimited policy.",
        image: "/images/vps/VPS (3).svg",
        alt: "Unlimited Bandwidth"
      },
      {
        title: "Blazing WordPress Performance and Speed",
        description: "Get a comprehensive WordPress performance solution that dramatically speeds up your sites. powerful caching, PHP version control & more!",
        image: "/images/vps/VPS (4).svg",
        alt: "Blazing Performance"
      },
      {
        title: "Free SSL Certificate",
        description: "We provide a free 'Let's Encrypt' SSL certificate, instantly boosting SEO with Google.",
        image: "/images/vps/ssl.svg",
        alt: "Free SSL"
      },
      {
        title: "Security & Updates",
        description: "We automatically update your instances & their plugins to the latest version & patch against common exploits.",
        image: "/images/vps/security.svg",
        alt: "Security"
      },
      {
        title: "Money Back Guarantee",
        description: "Try our hosting risk-free. If it's not right for you, get a full refund within 30 days.",
        image: "/images/vps/money-back.svg",
        alt: "Money Back"
      }
    ]
  },
  VPSDetailedFeatures: {
    migration: {
      floating_text: "Wow that was easy...",
      title: "Free Migration Services",
      description: "Your website can now be moved for free to Kraken Hosting. You will receive individualized service from our staff. With the least amount of disruption to your website and email services, everything related to your website is flawlessly replicated, reinstalled, and reconfigured on your new server."
    },
    support: {
      title: "24/7 Live Support",
      description: "Struggling? Our hosting professionals are readily available to help you through Live Chat. No matter if it's your first time setting up or an issue needs resolving, we can assist with any VPS Hosting requirement that may arise. Reach out now and let us make the web hosting process easy!"
    }
  },
  VPSVisionSection: {
    title: "Unleash Your Vision. We Handle the Rest.",
    subtitle: "We know security and integrity are important to you. That's why Kraken Hosting has thought of absolutely everything, so you, our client, can focus on what you do best: your vision, your sales, your message. Let us take care of your website, web hosting and everything in between.",
    banner: {
      title: "Migrate to the Perfect VPS Hosting for Free!",
      description: "Everything associated with your website is perfectly copied, re-installed, and re-configured on your new server, With the least impact to your website and email services.",
      cta_button: "Choose Plan",
      guarantee: "30 Day Money-back Guarantee"
    }
  },
  VPSFAQ: {
    title: 'Frequently Asked Questions About <span class="text-[#bff747]">VPS</span>',
    items: [
      {
        question: "What is a VPS (Virtual Private Server)?",
        answer: "A VPS is a virtualized server that acts like a dedicated server within a shared hosting environment. It gives you dedicated resources, root access, and more control than shared hosting, at a fraction of the cost of a dedicated server."
      },
      {
        question: "Should I choose VPS or shared hosting?",
        answer: "Choose VPS if you need more power, control, and dedicated resources. VPS is ideal for growing websites, resource-intensive applications, or when you need root access. Shared hosting is better for small websites with low traffic."
      },
      {
        question: "What are the advantages of a VPS over a shared hosting?",
        answer: "VPS offers dedicated resources, better performance, improved security, root access, custom software installation, and greater scalability compared to shared hosting."
      },
      {
        question: "Why should I choose a VPS over setting up my own private dedicated server?",
        answer: "VPS is more cost-effective, easier to manage, and requires no hardware maintenance. You get similar benefits to a dedicated server without the high costs and technical complexity."
      },
      {
        question: "How much does VPS hosting cost?",
        answer: "VPS hosting at Kraken Hosting starts at competitive prices and scales based on the resources you need. Check our pricing page for current plans and special offers."
      },
      {
        question: "Is monthly management included in the plan?",
        answer: "Yes! Our managed VPS plans include server monitoring, security updates, regular backups, and 24/7 technical support to keep your server running smoothly."
      },
      {
        question: "What type of VPS management does Kraken Hosting provide?",
        answer: "We offer fully managed VPS hosting which includes server setup, security hardening, software updates, monitoring, and proactive issue resolution."
      },
      {
        question: "Can I install custom software on my virtual server hosting?",
        answer: "Absolutely! With root access on your VPS, you can install and configure any software, applications, or control panels that your project requires."
      },
      {
        question: "What makes Kraken hosting the best VPS hosting provider?",
        answer: "We offer high-performance NVMe storage, enterprise-grade hardware, 99.9% uptime guarantee, free migration, 24/7 expert support, and competitive pricing."
      },
      {
        question: "What additional features should I look for in VPS providers?",
        answer: "Look for SSD/NVMe storage, scalability options, backup solutions, DDoS protection, multiple data center locations, and quality customer support."
      },
      {
        question: "What is KVM? What are the benefits of KVM?",
        answer: "KVM (Kernel-based Virtual Machine) provides full virtualization with dedicated resources, better isolation, and the ability to run any operating system. It offers superior performance and security compared to container-based virtualization."
      },
      {
        question: "Is Port 25 Open on Kraken Hosting VPS Hosting Plans?",
        answer: "For security reasons, Port 25 is blocked by default to prevent spam. If you need it for legitimate email services, contact our support team to discuss options."
      }
    ]
  },
  VPSDeployment: {
    title: "Virtual Private Server with Fast OS & App Deployment",
    subtitle: "Install your preferred operating system, pre-configured apps, or control panels, or upload your own ISO for complete flexibility in just a few clicks.",
    tabs: {
      applications: "Applications",
      plain_os: "Plain OS",
      control_panel: "Control Panel"
    },
    applications: [
      { name: "Laravel", icon: "https://cdn.simpleicons.org/laravel/FF2D20" },
      { name: "Woo Commerce", icon: "https://cdn.simpleicons.org/woocommerce/96588A" },
      { name: "Docker", icon: "https://cdn.simpleicons.org/docker/2496ED" },
      { name: "N8N", icon: "https://cdn.simpleicons.org/n8n/EA4B71" },
      { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
      { name: "Git Lab", icon: "https://cdn.simpleicons.org/gitlab/FC6D26" },
      { name: "Wordpress", icon: "https://cdn.simpleicons.org/wordpress/21759B" },
      { name: "Discourse", icon: "https://cdn.simpleicons.org/discourse/FFF9AE" }
    ],
    plain_os: [
      { name: "Ubuntu", icon: "https://cdn.simpleicons.org/ubuntu/E95420" },
      { name: "Debian", icon: "https://cdn.simpleicons.org/debian/A81D33" },
      { name: "CentOS", icon: "https://cdn.simpleicons.org/centos/262577" },
      { name: "Fedora", icon: "https://cdn.simpleicons.org/fedora/51A2DA" },
      { name: "Rocky Linux", icon: "https://cdn.simpleicons.org/rockylinux/10B981" },
      { name: "Alma Linux", icon: "https://cdn.simpleicons.org/almalinux/0F4266" },
      { name: "Arch Linux", icon: "https://cdn.simpleicons.org/archlinux/1793D1" },
      { name: "OpenSUSE", icon: "https://cdn.simpleicons.org/opensuse/73BA25" }
    ],
    control_panel: [
      { name: "cPanel", icon: "https://cdn.simpleicons.org/cpanel/FF6C2C" },
      { name: "Plesk", icon: "https://cdn.simpleicons.org/plesk/52BBE6" },
      { name: "DirectAdmin", icon: "https://cdn.simpleicons.org/directus/64F" },
      { name: "CyberPanel", icon: "https://cdn.simpleicons.org/cpanel/00D4AA" },
      { name: "Webmin", icon: "https://cdn.simpleicons.org/webmin/7DA0D0" },
      { name: "CloudPanel", icon: "https://cdn.simpleicons.org/icloud/3693F3" },
      { name: "VirtualMin", icon: "https://cdn.simpleicons.org/v/8B5CF6" },
      { name: "HestiaCP", icon: "https://cdn.simpleicons.org/homeassistant/A855F7" }
    ]
  }
};

// translations/vps/sv.json
var sv_default24 = {
  VPSHero: {
    title: "VPS-hosting",
    subtitle: "K\xF6r dina appar p\xE5 n\xE4sta generations VPS-hosting med h\xF6ghastighetsprestanda, flexibel skalning och root-niv\xE5-kontroll. Idealisk f\xF6r utvecklare och v\xE4xande f\xF6retag.",
    features: [
      "99.99% upptidsgaranti",
      "Gratis realtids\xF6gonblicksbild",
      "Gratis DDoS-skydd",
      "24/7 experthj\xE4lp"
    ],
    starting_at: "Fr\xE5n",
    price: "\u20AC9.90",
    period: "/m\xE5n*",
    cta_button: "Se planer",
    bottom_features: {
      bandwidth: "Obegr\xE4nsad bandbredd och databaser",
      ddos: "Gratis DDoS-skydd",
      managed: "Hanterade servrar"
    }
  },
  VPSPricing: {
    title: "B\xE4sta VPS-hostingplaner f\xF6r varje projekt",
    subtitle: "F\xE5 den ideala mixen av prestanda, tillf\xF6rlitlighet och v\xE4rde med v\xE5r fullt hanterade VPS-hosting f\xF6r alla dina projekt.",
    managed_server: "Hanterad server",
    order_now: "Best\xE4ll nu",
    plans: {
      basic: {
        name: "VPS Basic",
        description: "Perfekt prisv\xE4rd hosting f\xF6r nyb\xF6rjare.",
        price: "\u20AC9.90",
        period: "/m\xE5n",
        model: "Kraken-KVM-NVMe-2",
        original_price: "\u20AC9.90 - 1 m\xE5nad",
        features: [
          "1 vCore @ 4.20+ GHz",
          "2GB RAM DDR5",
          "50 GB NVMe SSD",
          "1 IPv4 dedikerad IP",
          "Gratis SSL-certifikat",
          "Gratis 30-dagars pengarna-tillbaka"
        ],
        bandwidth: "Obegr\xE4nsad bandbredd 10 Gbit/s"
      },
      business: {
        name: "VPS Business",
        description: "Kraftfull hosting byggd f\xF6r medelstora f\xF6retag.",
        price: "\u20AC12.99",
        period: "/m\xE5n",
        model: "Kraken-KVM-NVMe-3",
        original_price: "\u20AC13.00 - 1 m\xE5nad",
        features: [
          "2 vCores @ 4.20+ GHz",
          "3GB RAM DDR5",
          "75 GB NVMe SSD",
          "1 IPv4 dedikerad IP",
          "Gratis SSL-certifikat",
          "Gratis 30-dagars pengarna-tillbaka"
        ],
        bandwidth: "Obegr\xE4nsad bandbredd 10 Gbit/s"
      },
      growster: {
        name: "VPS Growster",
        description: "Avancerade resurser f\xF6r expanderande projekt.",
        price: "\u20AC17.99",
        period: "/m\xE5n",
        model: "Kraken-KVM-NVMe-4",
        original_price: "\u20AC17.99 - 1 m\xE5nad",
        features: [
          "2 vCores @ 4.20+ GHz",
          "4GB RAM DDR5",
          "100 GB NVMe SSD",
          "1 IPv4 dedikerad IP",
          "Gratis SSL-certifikat",
          "Gratis 30-dagars pengarna-tillbaka"
        ],
        bandwidth: "Obegr\xE4nsad bandbredd 10 Gbit/s"
      },
      kraken_one: {
        name: "VPS Kraken one",
        description: "Den ultimata VPS-niv\xE5n med maximala resurser",
        price: "\u20AC32.00",
        period: "/m\xE5n",
        model: "Kraken-KVM-NVMe-8",
        original_price: "\u20AC32.00 - 1 m\xE5nad",
        features: [
          "4 vCores @ 4.20+ GHz",
          "8GB RAM DDR5",
          "200 GB NVMe SSD",
          "1 IPv4 dedikerad IP",
          "Gratis SSL-certifikat",
          "Gratis 30-dagars pengarna-tillbaka"
        ],
        bandwidth: "Obegr\xE4nsad bandbredd 10 Gbit/s"
      }
    },
    bottom_cta: {
      title: "Beh\xF6ver du mer kraft? Kolla in v\xE5ra dedikerade servrar",
      subtitle: "Uppgradera till dedikerad VM-prestanda med h\xF6ghastighets 4.3 GHz CPUer och fler resurser f\xF6r tunga arbetsbelastningar.",
      button: "Dedikerade Servrar"
    }
  },
  VPSFeatures: {
    title: "Skala globalt med h\xF6gpresterande VPS-hosting",
    subtitle: "Uppn\xE5 v\xE4rldsomsp\xE4nnande r\xE4ckvidd med infrastruktur engineerad f\xF6r maximal hastighet och kompromissl\xF6s tillf\xF6rlitlighet. V\xE5ra flexibla VPS-l\xF6sningar s\xE4kerst\xE4ller en s\xF6ml\xF6s digital upplevelse f\xF6r dina anv\xE4ndare, oavsett var de befinner sig.",
    cards: [
      {
        title: "F\xF6retagsklassad prestanda.",
        description: "Distribuera arbetsbelastningar p\xE5 kraftfull VPS-infrastruktur byggd f\xF6r konsistens, hastighet och h\xF6g tillg\xE4nglighet.",
        image: "/images/vps/VPS (1).svg",
        alt: "F\xF6retagsklassad prestanda"
      },
      {
        title: "Boosta din SEO-prestanda",
        description: "Snabbare servrar betyder b\xE4ttre SEO-rankningar, f\xF6rb\xE4ttrad anv\xE4ndarupplevelse och mer global trafik.",
        image: "/images/vps/VPS (2).svg",
        alt: "Boosta SEO"
      },
      {
        title: "Obegr\xE4nsad bandbredd",
        description: "Det finns inga gr\xE4nser p\xE5 m\xE4ngden trafik din hostade webbplats eller app kan ta emot. Allt vi ber om \xE4r att du f\xF6ljer v\xE5r obegr\xE4nsade policy.",
        image: "/images/vps/VPS (3).svg",
        alt: "Obegr\xE4nsad bandbredd"
      },
      {
        title: "Blixtrande WordPress-prestanda och hastighet",
        description: "F\xE5 en omfattande WordPress-prestandal\xF6sning som dramatiskt snabbar upp dina webbplatser. Kraftfull caching, PHP-versionskontroll och mer!",
        image: "/images/vps/VPS (4).svg",
        alt: "Blixtrande prestanda"
      },
      {
        title: "Gratis SSL-certifikat",
        description: "Vi tillhandah\xE5ller ett gratis 'Let's Encrypt' SSL-certifikat, som omedelbart f\xF6rb\xE4ttrar SEO med Google.",
        image: "/images/vps/ssl.svg",
        alt: "Gratis SSL"
      },
      {
        title: "S\xE4kerhet och uppdateringar",
        description: "Vi uppdaterar automatiskt dina instanser och deras till\xE4gg till den senaste versionen och patchar mot vanliga s\xE4kerhetsproblem.",
        image: "/images/vps/security.svg",
        alt: "S\xE4kerhet"
      },
      {
        title: "Pengarna-tillbaka-garanti",
        description: "Prova v\xE5r hosting riskfritt. Om det inte \xE4r r\xE4tt f\xF6r dig, f\xE5 en fullst\xE4ndig \xE5terbetalning inom 30 dagar.",
        image: "/images/vps/money-back.svg",
        alt: "Pengarna-tillbaka"
      }
    ]
  },
  VPSDetailedFeatures: {
    migration: {
      floating_text: "Wow det var enkelt...",
      title: "Gratis migreringstj\xE4nster",
      description: "Din webbplats kan nu flyttas gratis till Kraken Hosting. Du kommer att f\xE5 individualiserad service fr\xE5n v\xE5r personal. Med minsta m\xF6jliga st\xF6rning p\xE5 din webbplats och e-posttj\xE4nster kopieras allt som \xE4r associerat med din webbplats perfekt, installeras om och konfigureras om p\xE5 din nya server."
    },
    support: {
      title: "24/7 live-support",
      description: "K\xE4mpar du? V\xE5ra hosting-proffs finns tillg\xE4ngliga f\xF6r att hj\xE4lpa dig via live-chatt. Oavsett om det \xE4r f\xF6rsta g\xE5ngen du st\xE4ller in eller om ett problem beh\xF6ver l\xF6sas, kan vi hj\xE4lpa med alla VPS-hosting-krav som kan uppst\xE5. Kontakta oss nu och l\xE5t oss g\xF6ra webbhosting-processen enkel!"
    }
  },
  VPSVisionSection: {
    title: "Sl\xE4pp loss din vision. Vi sk\xF6ter resten.",
    subtitle: "Vi vet att s\xE4kerhet och integritet \xE4r viktigt f\xF6r dig. Det \xE4r d\xE4rf\xF6r Kraken Hosting har t\xE4nkt p\xE5 absolut allt, s\xE5 att du, v\xE5r kund, kan fokusera p\xE5 det du g\xF6r b\xE4st: din vision, dina f\xF6rs\xE4ljningar, ditt budskap. L\xE5t oss ta hand om din webbplats, webbhosting och allt d\xE4remellan.",
    banner: {
      title: "Migrera till den perfekta VPS-hostingen gratis!",
      description: "Allt som \xE4r associerat med din webbplats kopieras perfekt, installeras om och konfigureras om p\xE5 din nya server, med minsta m\xF6jliga p\xE5verkan p\xE5 dina webbplats- och e-posttj\xE4nster.",
      cta_button: "V\xE4lj plan",
      guarantee: "30 dagars pengarna-tillbaka-garanti"
    }
  },
  VPSFAQ: {
    title: 'Vanliga fr\xE5gor om <span class="text-[#bff747]">VPS</span>',
    items: [
      {
        question: "Vad \xE4r en VPS (Virtual Private Server)?",
        answer: "En VPS \xE4r en virtualiserad server som fungerar som en dedikerad server i en delad hosting-milj\xF6. Den ger dig dedikerade resurser, root-\xE5tkomst och mer kontroll \xE4n delad hosting, till en br\xE5kdel av kostnaden f\xF6r en dedikerad server."
      },
      {
        question: "Ska jag v\xE4lja VPS eller delad hosting?",
        answer: "V\xE4lj VPS om du beh\xF6ver mer kraft, kontroll och dedikerade resurser. VPS \xE4r idealiskt f\xF6r v\xE4xande webbplatser, resurskr\xE4vande applikationer, eller n\xE4r du beh\xF6ver root-\xE5tkomst. Delad hosting \xE4r b\xE4ttre f\xF6r sm\xE5 webbplatser med l\xE5g trafik."
      },
      {
        question: "Vilka \xE4r f\xF6rdelarna med VPS j\xE4mf\xF6rt med delad hosting?",
        answer: "VPS erbjuder dedikerade resurser, b\xE4ttre prestanda, f\xF6rb\xE4ttrad s\xE4kerhet, root-\xE5tkomst, anpassad mjukvaruinstallation och st\xF6rre skalbarhet j\xE4mf\xF6rt med delad hosting."
      },
      {
        question: "Varf\xF6r ska jag v\xE4lja VPS ist\xE4llet f\xF6r att s\xE4tta upp min egen privata dedikerade server?",
        answer: "VPS \xE4r mer kostnadseffektivt, enklare att hantera och kr\xE4ver inget h\xE5rdvaruunderh\xE5ll. Du f\xE5r liknande f\xF6rdelar som en dedikerad server utan de h\xF6ga kostnaderna och den tekniska komplexiteten."
      },
      {
        question: "Hur mycket kostar VPS-hosting?",
        answer: "VPS-hosting hos Kraken Hosting b\xF6rjar till konkurrenskraftiga priser och skalas baserat p\xE5 de resurser du beh\xF6ver. Kolla v\xE5r prissida f\xF6r aktuella planer och specialerbjudanden."
      },
      {
        question: "Ing\xE5r m\xE5natligt hantering i planen?",
        answer: "Ja! V\xE5ra hanterade VPS-planer inkluderar server\xF6vervakning, s\xE4kerhetsuppdateringar, regelbundna backups och 24/7 teknisk support f\xF6r att h\xE5lla din server ig\xE5ng smidigt."
      },
      {
        question: "Vilken typ av VPS-hantering tillhandah\xE5ller Kraken Hosting?",
        answer: "Vi erbjuder fullt hanterad VPS-hosting som inkluderar serverinstallation, s\xE4kerhetsh\xE4rdning, mjukvaruuppdateringar, \xF6vervakning och proaktiv probleml\xF6sning."
      },
      {
        question: "Kan jag installera anpassad programvara p\xE5 min virtuella serverhosting?",
        answer: "Absolut! Med root-\xE5tkomst p\xE5 din VPS kan du installera och konfigurera all programvara, applikationer eller kontrollpaneler som ditt projekt kr\xE4ver."
      },
      {
        question: "Vad g\xF6r Kraken hosting till den b\xE4sta VPS-hostingleverant\xF6ren?",
        answer: "Vi erbjuder h\xF6gpresterande NVMe-lagring, f\xF6retagsklassad h\xE5rdvara, 99.9% upptidsgaranti, gratis migrering, 24/7 experthj\xE4lp och konkurrenskraftiga priser."
      },
      {
        question: "Vilka ytterligare funktioner b\xF6r jag leta efter hos VPS-leverant\xF6rer?",
        answer: "Leta efter SSD/NVMe-lagring, skalningsalternativ, backup-l\xF6sningar, DDoS-skydd, flera datacenterplatser och kunnig kundsupport."
      },
      {
        question: "Vad \xE4r KVM? Vilka \xE4r f\xF6rdelarna med KVM?",
        answer: "KVM (Kernel-based Virtual Machine) ger full virtualisering med dedikerade resurser, b\xE4ttre isolering och m\xF6jlighet att k\xF6ra valfritt operativsystem. Det erbjuder \xF6verl\xE4gsen prestanda och s\xE4kerhet j\xE4mf\xF6rt med containerbaserad virtualisering."
      },
      {
        question: "\xC4r port 25 \xF6ppen p\xE5 Kraken Hosting VPS-hostingplaner?",
        answer: "Av s\xE4kerhetssk\xE4l \xE4r port 25 blockerad som standard f\xF6r att f\xF6rhindra skr\xE4ppost. Om du beh\xF6ver det f\xF6r legitima e-posttj\xE4nster, kontakta v\xE5rt supportteam f\xF6r att diskutera alternativ."
      }
    ]
  },
  VPSDeployment: {
    title: "Virtuell privat server med snabb OS- och app-distribution",
    subtitle: "Installera ditt f\xF6redragna operativsystem, f\xF6rkonfigurerade appar eller kontrollpaneler, eller ladda upp din egen ISO f\xF6r fullst\xE4ndig flexibilitet med bara n\xE5gra klick.",
    tabs: {
      applications: "Applikationer",
      plain_os: "Vanligt OS",
      control_panel: "Kontrollpanel"
    },
    applications: [
      { name: "Laravel", icon: "https://cdn.simpleicons.org/laravel/FF2D20" },
      { name: "Woo Commerce", icon: "https://cdn.simpleicons.org/woocommerce/96588A" },
      { name: "Docker", icon: "https://cdn.simpleicons.org/docker/2496ED" },
      { name: "N8N", icon: "https://cdn.simpleicons.org/n8n/EA4B71" },
      { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
      { name: "Git Lab", icon: "https://cdn.simpleicons.org/gitlab/FC6D26" },
      { name: "Wordpress", icon: "https://cdn.simpleicons.org/wordpress/21759B" },
      { name: "Discourse", icon: "https://cdn.simpleicons.org/discourse/FFF9AE" }
    ],
    plain_os: [
      { name: "Ubuntu", icon: "https://cdn.simpleicons.org/ubuntu/E95420" },
      { name: "Debian", icon: "https://cdn.simpleicons.org/debian/A81D33" },
      { name: "CentOS", icon: "https://cdn.simpleicons.org/centos/262577" },
      { name: "Fedora", icon: "https://cdn.simpleicons.org/fedora/51A2DA" },
      { name: "Rocky Linux", icon: "https://cdn.simpleicons.org/rockylinux/10B981" },
      { name: "Alma Linux", icon: "https://cdn.simpleicons.org/almalinux/0F4266" },
      { name: "Arch Linux", icon: "https://cdn.simpleicons.org/archlinux/1793D1" },
      { name: "OpenSUSE", icon: "https://cdn.simpleicons.org/opensuse/73BA25" }
    ],
    control_panel: [
      { name: "cPanel", icon: "https://cdn.simpleicons.org/cpanel/FF6C2C" },
      { name: "Plesk", icon: "https://cdn.simpleicons.org/plesk/52BBE6" },
      { name: "DirectAdmin", icon: "https://cdn.simpleicons.org/directus/64F" },
      { name: "CyberPanel", icon: "https://cdn.simpleicons.org/cpanel/00D4AA" },
      { name: "Webmin", icon: "https://cdn.simpleicons.org/webmin/7DA0D0" },
      { name: "CloudPanel", icon: "https://cdn.simpleicons.org/icloud/3693F3" },
      { name: "VirtualMin", icon: "https://cdn.simpleicons.org/v/8B5CF6" },
      { name: "HestiaCP", icon: "https://cdn.simpleicons.org/homeassistant/A855F7" }
    ]
  }
};

// translations/website-security/en.json
var en_default25 = {
  WebsiteSecurityMetadata: {
    title: "Website Security - Kraken Hosting",
    description: "Protect your server with BitNinja AI-Powered Security."
  },
  WebsiteSecurityHero: {
    title: "BitNinja AI-Powered Security For",
    description: "Cloud, VPS, and Dedicated Servers. Monitors and protects your server 24/7 from DDoS, malware, attacks, and other threats to your website!",
    features: {
      complete_security: {
        title: "Complete Server Security",
        description: "Manage your entire server's security from BitNinja's simple control panel"
      },
      total_control: {
        title: "Total Control",
        description: "Monitor blacklisted and whitelisted IP addresses in real-time and easily add your own."
      },
      full_visibility: {
        title: "Full Visibility and Control",
        description: "View logs for all attacks, intrusion attempts, and more on your server"
      },
      simple_interface: {
        title: "Simple interface",
        description: "The simple and sleek interface allows you to master Patchman in no time at all"
      }
    }
  },
  HowItWorks: {
    title: "How does BitNinja work?",
    blocks: {
      easy_start: {
        title: "Easy to get started",
        description: "BitNinja starts protecting your server immediately without the need for any complicated setup procedures. As soon as it is installed, it will eliminate 99% of all attacks, brute force attempts, and DDoS threats that your server is exposed to daily."
      },
      integrated_products: {
        title: "Integrated products",
        description: "This user-friendly security suite provides the most comprehensive set of tools to keep malware, DDoS, spam, XSS, script injection, enumeration, brute force, automated attacks, and viruses at bay. This full-stack product line will protect your cloud, virtual, and dedicated servers against all internal and external threats."
      },
      smart_system: {
        title: "A smart security system for your server",
        description: "BitNinja increases your server\u2019s protection capacity through machine learning. With BitNinja installed on servers all over the world, these systems learn from each other and automatically patch their own services continuously. This creates a global defense network that constantly updates and improves itself. Consequently, this doesn\u2019t just protect your server\u2014it also helps make other servers around the world more secure."
      }
    }
  },
  WhyChoose: {
    title: "Stop worrying about cyber threats and start focusing on your business.",
    description: "In today\u2019s digital landscape, it\u2019s not a matter of if your server will be targeted, but when. BitNinja offers a powerful, 'all-in-one' defense system that provides your server with the ultimate protection it deserves. By combining advanced machine learning with a global network of security data, BitNinja stays one step ahead of hackers 24/7.",
    subtitle: "Why choose BitNinja for your server?",
    bullets: [
      "Instant Peace of Mind: From the moment of installation, BitNinja begins neutralizing 99% of all automated attacks, brute force attempts, and DDoS threats.",
      "Global Intelligence: Benefit from a worldwide defense network. When a new threat is detected on one server, the entire network is instantly immunized.",
      "Effortless Management: No complex configurations or security expertise required. Everything is managed through a sleek, intuitive control panel.",
      "Performance First: Powerful security doesn\u2019t have to be heavy. BitNinja is optimized to protect your server without compromising on speed or reliability."
    ],
    closing: "Don\u2019t leave your data to chance. Get started with BitNinja today and join a global community dedicated to making the internet a safer place.",
    pricing_card: {
      header: "Get Started Now \u2013 Maximum Security for Only \u20AC12 /month",
      title: "BitNinja",
      subtitle: "Ultimate security for your Linux server.",
      price_prefix: "From.",
      price_value: "\u20AC13",
      dropdown_label: "1 month - \u20AC13",
      button: "Order now"
    }
  }
};

// translations/website-security/sv.json
var sv_default25 = {
  WebsiteSecurityMetadata: {
    title: "Webbplatss\xE4kerhet - Kraken Hosting",
    description: "Skydda din server med BitNinja AI-driven s\xE4kerhet."
  },
  WebsiteSecurityHero: {
    title: "BitNinja AI-driven s\xE4kerhet f\xF6r",
    description: "Moln, VPS och dedikerade servrar. \xD6vervakar och skyddar din server 24/7 fr\xE5n DDoS, skadlig programvara, attacker och andra hot till din webbplats!",
    features: {
      complete_security: {
        title: "Komplett servers\xE4kerhet",
        description: "Hantera hela din servers s\xE4kerhet fr\xE5n BitNinjas enkla kontrollpanel"
      },
      total_control: {
        title: "Full kontroll",
        description: "\xD6vervaka svartlistade och vitlistade IP-adresser i realtid och l\xE4gg enkelt till dina egna."
      },
      full_visibility: {
        title: "Full synlighet och kontroll",
        description: "Visa loggar f\xF6r alla attacker, intr\xE5ngsf\xF6rs\xF6k och mer p\xE5 din server"
      },
      simple_interface: {
        title: "Enkelt gr\xE4nssnitt",
        description: "Det enkla och eleganta gr\xE4nssnittet l\xE5ter dig bem\xE4stra Patchman p\xE5 nolltid"
      }
    }
  },
  HowItWorks: {
    title: "Hur fungerar BitNinja?",
    blocks: {
      easy_start: {
        title: "L\xE4tt att komma ig\xE5ng",
        description: "BitNinja b\xF6rjar skydda din server omedelbart utan behov av komplicerade installationsprocedurer. S\xE5 snart det \xE4r installerat kommer det att eliminera 99% av alla attacker, brute force-f\xF6rs\xF6k och DDoS-hot som din server uts\xE4tts f\xF6r dagligen."
      },
      integrated_products: {
        title: "Integrerade produkter",
        description: "Denna anv\xE4ndarv\xE4nliga s\xE4kerhetssvit ger det mest omfattande verktygset f\xF6r att h\xE5lla skadlig programvara, DDoS, spam, XSS, script-injektion, enumering, brute force, automatiserade attacker och virus borta. Denna fullstackproduktlinje kommer att skydda dina moln, virtuella och dedikerade servrar mot alla interna och externa hot."
      },
      smart_system: {
        title: "Ett smart s\xE4kerhetssystem f\xF6r din server",
        description: "BitNinja \xF6kar din servers skyddskapacitet genom maskininl\xE4rning. Med BitNinja installerat p\xE5 servrar \xF6ver hela v\xE4rlden l\xE4r sig dessa system av varandra och patchar kontinuerligt sina egna tj\xE4nster automatiskt. Detta skapar ett globalt f\xF6rsvarsn\xE4tverk som st\xE4ndigt uppdaterar och f\xF6rb\xE4ttrar sig sj\xE4lv. F\xF6ljaktligen skyddar detta inte bara din server \u2013 det hj\xE4lper ocks\xE5 till att g\xF6ra andra servrar runt om i v\xE4rlden s\xE4krare."
      }
    }
  },
  WhyChoose: {
    title: "Sluta oroa dig f\xF6r cyberhot och b\xF6rja fokusera p\xE5 ditt f\xF6retag.",
    description: "I dagens digitala landskap \xE4r det inte en fr\xE5ga om din server kommer att bli attackerad, utan n\xE4r. BitNinja erbjuder ett kraftfullt, 'allt-i-ett' f\xF6rsvarssystem som ger din server det ultimata skyddet den f\xF6rtj\xE4nar. Genom att kombinera avancerad maskininl\xE4rning med ett globalt n\xE4tverk av s\xE4kerhetsdata, ligger BitNinja alltid ett steg f\xF6re hackare 24/7.",
    subtitle: "Varf\xF6r v\xE4lja BitNinja f\xF6r din server?",
    bullets: [
      "Omedelbar trygghet: Fr\xE5n installations\xF6gonblicket b\xF6rjar BitNinja neutralisera 99% av alla automatiserade attacker, brute force-f\xF6rs\xF6k och DDoS-hot.",
      "Global intelligens: Dra nytta av ett v\xE4rldsomsp\xE4nnande f\xF6rsvarsn\xE4tverk. N\xE4r ett nytt hot uppt\xE4cks p\xE5 en server immuniseras omedelbart hela n\xE4tverket.",
      "Enkelt hantering: Inga komplexa konfigurationer eller s\xE4kerhetsexpertis kr\xE4vs. Allt hanteras via en elegant, intuitiv kontrollpanel.",
      "Prestanda f\xF6rst: Kraftfull s\xE4kerhet beh\xF6ver inte vara tung. BitNinja \xE4r optimerat f\xF6r att skydda din server utan att kompromissa med hastighet eller tillf\xF6rlitlighet."
    ],
    closing: "L\xE4mna inte dina data \xE5t slumpen. Kom ig\xE5ng med BitNinja idag och g\xE5 med i ett globalt samh\xE4lle dedikerat till att g\xF6ra internet till en s\xE4krare plats.",
    pricing_card: {
      header: "Kom ig\xE5ng nu \u2013 Maximal s\xE4kerhet f\xF6r endast \u20AC12 /m\xE5nad",
      title: "BitNinja",
      subtitle: "Ultimata s\xE4kerheten f\xF6r din Linux-server.",
      price_prefix: "Fr\xE5n.",
      price_value: "\u20AC13",
      dropdown_label: "1 m\xE5nad - \u20AC13",
      button: "Best\xE4ll nu"
    }
  }
};

// translations/wordpress-hosting/en.json
var en_default26 = {
  WordPressMetadata: {
    title: "Managed WordPress Hosting - Kraken Hosting",
    description: "Experience 5x faster loading times with our LiteSpeed WordPress Hosting."
  },
  Hero: {
    title: 'Managed WordPress <span class="bg-gradient-to-r from-[#89d957] to-[#c9e265] bg-clip-text text-transparent">Hosting</span>',
    subtitle: "Take your website to the next level with our LiteSpeed WordPress Hosting plans and experience our 5x faster loading times than competing services. our WP hosting solutions are precisely built to maximize speed and performance.",
    cta_primary: "View plans",
    features: [
      "99.99% Uptime Guarantee",
      "Enjoy Unlimited Bandwidth",
      "Free DDoS Protection",
      "24/7 Expert Support"
    ],
    starting_at: "Starting at",
    bottom_icons: {
      bandwidth: "Unlimited Bandwidth & Databases",
      ddos: "Free DDoS Protection",
      wordpress: "Free WordPress Manager & SSL"
    }
  },
  WordPressPackages: {
    title: "Included in all WordPress Packages",
    features: [
      "WordPress is the easiest CMS in the world",
      "Over 10.000 free themes to choose from",
      "Install WordPress with only 1 click",
      "Perfect tool for your blog site",
      "Mobile responsive for both mobile and tablet device",
      "Customize WordPress with your own code and HTML"
    ],
    badges: {
      one_click: {
        title: "Install WordPress With",
        subtitle: "Only 1 Click"
      },
      five_seconds: {
        title: "Install WordPress in",
        subtitle: "5 Seconds"
      }
    }
  },
  PricingPlans: {
    title: "Choose the Best Managed WordPress Hosting Plan",
    subtitle: "Grow your business with WordPress's hassle-free, reliable performance.",
    managed_server: "Managed server",
    order_now: "Order now",
    plan_subtitles: [
      "The ideal starting point into WordPress hosting!",
      "Strong hosting built for medium businesses.",
      "Advanced resources for expanding projects.",
      "For those who demand peak performance \u2013 unleash the Kraken in your hosting."
    ],
    plans: {
      webhosting_basic: {
        name: "Webhosting Basic",
        description: "The ideal starting point into WordPress hosting!",
        price: "\u20AC1.00 per year",
        original_price: "\u20AC54.00 per year",
        features: [
          "5 Website",
          "30 GB NVMe SSD",
          "Free WordPress Manager",
          "10 Email Accounts",
          "WordPress Acceleration",
          "WP-CLI",
          "2 Databases"
        ]
      },
      webhosting_starter: {
        name: "Webhosting Starter",
        description: "Strong hosting built for medium businesses.",
        price: "\u20AC5.00 per year",
        original_price: "\u20AC110.00 per year",
        features: [
          "50 Websites",
          "100 GB NVMe SSD",
          "Free WordPress Manager",
          "Free Emails",
          "WordPress Acceleration",
          "WordPress Multisite",
          "WP-CLI",
          "Unlimited Databases"
        ]
      },
      webhosting_growster: {
        name: "Webhosting Growster",
        description: "Advanced resources for expanding projects.",
        price: "\u20AC32.00 per year",
        original_price: "\u20AC220.00 per year",
        features: [
          "100 Websites",
          "500 GB NVMe SSD",
          "Free WordPress Manager",
          "Free Emails",
          "WordPress Acceleration",
          "WordPress Multisite",
          "WP-CLI",
          "Unlimited Databases"
        ]
      },
      webhosting_kraken: {
        name: "Webhosting Kraken",
        description: "For those who demand peak performance \u2013 unleash the Kraken in your hosting.",
        price: "\u20AC32.00 per year",
        original_price: "\u20AC220.00 per year",
        features: [
          "300 Websites",
          "500 GB NVMe SSD",
          "Free WordPress Manager",
          "Free Emails",
          "WordPress Acceleration",
          "WordPress Multisite",
          "WP-CLI",
          "Unlimited Databases"
        ]
      }
    }
  },
  WordPressFeatures: {
    title: "Powerful Managed WordPress Hosting Features",
    subtitle: "We're a powerful, yet simple, hosting provider. Start your WordPress blog on our easy-to-use WordPress plan. Our 30-day money-back guarantee gives you peace of mind!",
    cards: [
      {
        title: "Instant WordPress Setup",
        description: "We install WordPress for you! Take advantage of our automated WordPress installation and our unique and powerful servers.",
        image: "/images/wordpress-hosting/features/setup.svg",
        alt: "Instant WordPress Setup"
      },
      {
        title: "Automated Backups",
        description: "Kraken Hosting makes backups easy, We create backups of your WordPress website daily.",
        image: "/images/wordpress-hosting/features/backups.svg",
        alt: "Automated Backups"
      },
      {
        title: "Unlimited Bandwidth",
        description: "There are no limits on the amount of traffic your hosted site or app can receive. All we ask is that you comply with our unlimited policy.",
        image: "/images/wordpress-hosting/features/bandwidth.svg",
        alt: "Unlimited Bandwidth"
      },
      {
        title: "Blazing WordPress Performance and Speed",
        description: "Get a comprehensive WordPress performance solution that dramatically speeds up your sites. powerful caching, PHP version control & more!",
        image: "/images/wordpress-hosting/features/speed.svg",
        alt: "Blazing Performance"
      },
      {
        title: "Free SSL Certificate",
        description: "We provide a free 'Let's Encrypt' SSL certificate, instantly boosting SEO with Google.",
        image: "/images/wordpress-hosting/features/ssl.svg",
        alt: "Free SSL"
      },
      {
        title: "Security & Updates",
        description: "We automatically update your instances & their plugins to the latest version & patch against common exploits.",
        image: "/images/wordpress-hosting/features/security.svg",
        alt: "Security"
      },
      {
        title: "Money Back Guarantee",
        description: "Try our hosting risk-free. If it's not right for you, get a full refund within 30 days.",
        image: "/images/wordpress-hosting/features/money-back.svg",
        alt: "Money Back"
      }
    ]
  },
  WordPressDetailedFeatures: {
    app_installs: [
      {
        title: "Instant WordPress Setup",
        description: "We install WordPress for you! Take advantage of our automated WordPress installation and our unique and powerful servers."
      },
      {
        title: "Automated Backups",
        description: "Kraken Hosting makes backups easy, We create backups of your WordPress website daily."
      },
      {
        title: "Unlimited Bandwidth",
        description: "There are no limits on the amount of traffic your hosted site or app can receive. All we ask is that you comply with our unlimited policy."
      }
    ],
    migration: {
      floating_text: "Wow that was easy...",
      title: "Free Migration Services",
      description: "Your website can now be moved for free to Kraken Hosting. You will receive individualized service from our staff. With the least amount of disruption to your website and email services, everything related to your website is flawlessly replicated, reinstalled, and reconfigured on your new server."
    },
    support: {
      title: "24/7 Live Support",
      description: "Struggling? Our hosting professionals are readily available to help you through Live Chat. No matter if it's your first time setting up or an issue needs resolving, we can assist with any Shared Hosting requirement that may arise. Reach out now and let us make the web hosting process easy!"
    }
  },
  WordPressVisionSection: {
    title: "Unleash Your Vision. We Handle the Rest.",
    subtitle: "We know security and integrity are important to you. That's why Kraken Hosting has thought of absolutely everything, so you, our client, can focus on what you do best: your vision, your sales, your message. Let us take care of your website, web hosting and everything in between.",
    banner: {
      title: "Migrate to the Perfect WordPress Hosting for Free!",
      description: "Everything associated with your website is perfectly copied, re-installed, and re-configured on your new server, With the least impact to your website and email services.",
      cta_button: "Choose Plan",
      guarantee: "30 Day Money-back Guarantee"
    }
  },
  WordPressFAQ: {
    title: 'Frequently Asked Questions About <span class="text-[#bff747]">WordPress</span>',
    items: [
      {
        question: "Which WordPress Hosting Plan Should I Buy",
        answer: "The best plan depends on your specific needs. If you're just starting out, our starter plan is perfect. For high-traffic sites or e-commerce stores, we deliver more resources and power with our higher-tier plans."
      },
      {
        question: "Who is WordPress most suited to?",
        answer: "WordPress is perfect for everyone! From bloggers and small businesses to large enterprises and e-commerce stores, its flexibility makes it the world's most popular CMS."
      },
      {
        question: "How do I get WordPress help?",
        answer: "Our support team is available 24/7. You can also access our extensive knowledge base or join the vibrant WordPress community forums for assistance."
      },
      {
        question: "What is the difference between Web Hosting and WordPress hosting?",
        answer: "WordPress hosting is specifically optimized for WordPress sites giving you better performance and security. It often includes features like one-click installs and automatic updates that regular web hosting might not offer."
      },
      {
        question: "Why should I choose WordPress hosting?",
        answer: "Choosing WordPress hosting ensures your site runs on servers tuned for WordPress performance, providing faster load times, better security, and specialized support."
      },
      {
        question: "What are the benefits of using managed WordPress hosting?",
        answer: "Managed WordPress hosting takes care of the technical side of things - updates, backups, and security - so you can focus on creating content and growing your business."
      },
      {
        question: "Can I use WordPress hosting for e-commerce website?",
        answer: "Absolutely! WordPress with WooCommerce is a powerful combination for building online stores. Our hosting is optimized to handle the demands of e-commerce traffic."
      },
      {
        question: "What is UltaPress and how does it work?",
        answer: "UltaPress is our proprietary optimization engine designed to accelerate WordPress sites, ensuring lightning-fast load times and superior performance."
      },
      {
        question: "How does UltaPress help with design?",
        answer: "UltaPress includes tools and themes that streamline the design process, making it easier than ever to build professional-looking websites without coding knowledge."
      },
      {
        question: "What is WordPress hosting?",
        answer: "WordPress hosting is a form of web hosting specifically optimized to run WordPress websites, offering features and performance tweaks tailored to the platform."
      }
    ]
  }
};

// translations/wordpress-hosting/sv.json
var sv_default26 = {
  WordPressMetadata: {
    title: "Hanterad WordPress-hosting - Kraken Hosting",
    description: "Upplev 5x snabbare laddningstider med v\xE5r LiteSpeed WordPress-hosting."
  },
  Hero: {
    title: 'Hanterad WordPress <span class="bg-gradient-to-r from-[#89d957] to-[#c9e265] bg-clip-text text-transparent">hosting</span>',
    subtitle: "Ta din webbplats till n\xE4sta niv\xE5 med v\xE5ra LiteSpeed WordPress-hostingplaner och upplev v\xE5ra 5x snabbare laddningstider \xE4n konkurrerande tj\xE4nster. V\xE5ra WP-hostingl\xF6sningar \xE4r precisionsbyggda f\xF6r att maximera hastighet och prestanda.",
    cta_primary: "Se planer",
    features: [
      "99.99% upptidsgaranti",
      "Njut av obegr\xE4nsad bandbredd",
      "Gratis DDoS-skydd",
      "24/7 experthj\xE4lp"
    ],
    pricing: {
      first_year: "F\xF6rsta \xE5ret",
      price: "\u20AC11.00",
      period: "per \xE5r",
      original_price: "\u20AC54.00 per \xE5r"
    },
    bottom_icons: {
      bandwidth: "Obegr\xE4nsad bandbredd och databaser",
      ddos: "Gratis DDoS-skydd",
      wordpress: "Gratis WordPress Manager och SSL"
    }
  },
  WordPressPackages: {
    title: "Ing\xE5r i alla WordPress-paket",
    features: [
      "WordPress \xE4r det enklaste CMS:et i v\xE4rlden",
      "\xD6ver 10 000 gratis teman att v\xE4lja mellan",
      "Installera WordPress med bara 1 klick",
      "Perfekt verktyg f\xF6r din bloggwebbplats",
      "Mobilresponsiv f\xF6r b\xE5de mobil och surfplatta",
      "Anpassa WordPress med din egen kod och HTML"
    ],
    badges: {
      one_click: {
        title: "Installera WordPress med",
        subtitle: "Bara 1 klick"
      },
      five_seconds: {
        title: "Installera WordPress p\xE5",
        subtitle: "5 sekunder"
      }
    }
  },
  PricingPlans: {
    title: "V\xE4lj den b\xE4sta hanterade WordPress-hostingplanen",
    subtitle: "Utveckla ditt f\xF6retag med WordPress problemfri, tillf\xF6rlitlig prestanda.",
    managed_server: "Hanterad server",
    order_now: "Best\xE4ll nu",
    plan_subtitles: [
      "Den idealiska utg\xE5ngspunkten f\xF6r WordPress-hosting!",
      "Kraftfull hosting byggd f\xF6r medelstora f\xF6retag.",
      "Avancerade resurser f\xF6r expanderande projekt.",
      "F\xF6r de som kr\xE4ver topprestanda \u2013 v\xE4cka Kraken i din hosting."
    ],
    plans: {
      webhosting_basic: {
        name: "Webhosting Basic",
        description: "Den idealiska utg\xE5ngspunkten f\xF6r WordPress-hosting!",
        price: "\u20AC1.00 per \xE5r",
        original_price: "\u20AC54.00 per \xE5r",
        first_year: "F\xF6rsta \xE5ret",
        features: [
          "5 webbplatser",
          "30 GB NVMe SSD",
          "Gratis WordPress Manager",
          "10 e-postkonton",
          "WordPress-acceleration",
          "WP-CLI",
          "2 databaser"
        ]
      },
      webhosting_starter: {
        name: "Webhosting Starter",
        description: "Kraftfull hosting byggd f\xF6r medelstora f\xF6retag.",
        price: "\u20AC5.00 per \xE5r",
        original_price: "\u20AC110.00 per \xE5r",
        first_year: "F\xF6rsta \xE5ret",
        features: [
          "50 webbplatser",
          "100 GB NVMe SSD",
          "Gratis WordPress Manager",
          "Gratis e-post",
          "WordPress-acceleration",
          "WordPress Multisite",
          "WP-CLI",
          "Obegr\xE4nsade databaser"
        ]
      },
      webhosting_growster: {
        name: "Webhosting Growster",
        description: "Avancerade resurser f\xF6r expanderande projekt.",
        price: "\u20AC32.00 per \xE5r",
        original_price: "\u20AC220.00 per \xE5r",
        first_year: "F\xF6rsta \xE5ret",
        features: [
          "100 webbplatser",
          "500 GB NVMe SSD",
          "Gratis WordPress Manager",
          "Gratis e-post",
          "WordPress-acceleration",
          "WordPress Multisite",
          "WP-CLI",
          "Obegr\xE4nsade databaser"
        ]
      },
      webhosting_kraken: {
        name: "Webhosting Kraken",
        description: "F\xF6r de som kr\xE4ver topprestanda \u2013 v\xE4cka Kraken i din hosting.",
        price: "\u20AC32.00 per \xE5r",
        original_price: "\u20AC220.00 per \xE5r",
        first_year: "F\xF6rsta \xE5ret",
        features: [
          "300 webbplatser",
          "500 GB NVMe SSD",
          "Gratis WordPress Manager",
          "Gratis e-post",
          "WordPress-acceleration",
          "WordPress Multisite",
          "WP-CLI",
          "Obegr\xE4nsade databaser"
        ]
      }
    }
  },
  WordPressFeatures: {
    title: "Kraftfulla hanterade WordPress-hostingfunktioner",
    subtitle: "Vi \xE4r en kraftfull, men enkel hostingleverant\xF6r. Starta din WordPress-blogg p\xE5 v\xE5r l\xE4ttanv\xE4nda WordPress-plan. V\xE5r 30-dagars pengarna-tillbaka-garanti ger dig trygghet!",
    cards: [
      {
        title: "Omedelbar WordPress-installation",
        description: "Vi installerar WordPress \xE5t dig! Dra nytta av v\xE5r automatiserade WordPress-installation och v\xE5ra unika och kraftfulla servrar.",
        image: "/images/wordpress-hosting/features/setup.svg",
        alt: "Omedelbar WordPress-installation"
      },
      {
        title: "Automatiserade backups",
        description: "Kraken Hosting g\xF6r backups enkelt, vi skapar backups av din WordPress-webbplats dagligen.",
        image: "/images/wordpress-hosting/features/backups.svg",
        alt: "Automatiserade backups"
      },
      {
        title: "Obegr\xE4nsad bandbredd",
        description: "Det finns inga gr\xE4nser p\xE5 m\xE4ngden trafik din hostade webbplats eller app kan ta emot. Allt vi ber om \xE4r att du f\xF6ljer v\xE5r obegr\xE4nsade policy.",
        image: "/images/wordpress-hosting/features/bandwidth.svg",
        alt: "Obegr\xE4nsad bandbredd"
      },
      {
        title: "Blixtrande WordPress-prestanda och hastighet",
        description: "F\xE5 en omfattande WordPress-prestandal\xF6sning som dramatiskt snabbar upp dina webbplatser. Kraftfull caching, PHP-versionskontroll och mer!",
        image: "/images/wordpress-hosting/features/speed.svg",
        alt: "Blixtrande prestanda"
      },
      {
        title: "Gratis SSL-certifikat",
        description: "Vi tillhandah\xE5ller ett gratis 'Let's Encrypt' SSL-certifikat, som omedelbart f\xF6rb\xE4ttrar SEO med Google.",
        image: "/images/wordpress-hosting/features/ssl.svg",
        alt: "Gratis SSL"
      },
      {
        title: "S\xE4kerhet och uppdateringar",
        description: "Vi uppdaterar automatiskt dina instanser och deras till\xE4gg till den senaste versionen och patchar mot vanliga s\xE4kerhetsproblem.",
        image: "/images/wordpress-hosting/features/security.svg",
        alt: "S\xE4kerhet"
      },
      {
        title: "Pengarna-tillbaka-garanti",
        description: "Prova v\xE5r hosting riskfritt. Om det inte \xE4r r\xE4tt f\xF6r dig, f\xE5 en fullst\xE4ndig \xE5terbetalning inom 30 dagar.",
        image: "/images/wordpress-hosting/features/money-back.svg",
        alt: "Pengarna-tillbaka"
      }
    ]
  },
  WordPressDetailedFeatures: {
    app_installs: [
      {
        title: "Omedelbar WordPress-installation",
        description: "Vi installerar WordPress \xE5t dig! Dra nytta av v\xE5r automatiserade WordPress-installation och v\xE5ra unika och kraftfulla servrar."
      },
      {
        title: "Automatiserade backups",
        description: "Kraken Hosting g\xF6r backups enkelt, vi skapar backups av din WordPress-webbplats dagligen."
      },
      {
        title: "Obegr\xE4nsad bandbredd",
        description: "Det finns inga gr\xE4nser p\xE5 m\xE4ngden trafik din hostade webbplats eller app kan ta emot. Allt vi ber om \xE4r att du f\xF6ljer v\xE5r obegr\xE4nsade policy."
      }
    ],
    migration: {
      floating_text: "Wow det var enkelt...",
      title: "Gratis migreringstj\xE4nster",
      description: "Din webbplats kan nu flyttas gratis till Kraken Hosting. Du kommer att f\xE5 individualiserad service fr\xE5n v\xE5r personal. Med minsta m\xF6jliga st\xF6rning p\xE5 din webbplats och e-posttj\xE4nster kopieras allt som \xE4r associerat med din webbplats perfekt, installeras om och konfigureras om p\xE5 din nya server."
    },
    support: {
      title: "24/7 live-support",
      description: "K\xE4mpar du? V\xE5ra hosting-proffs finns tillg\xE4ngliga f\xF6r att hj\xE4lpa dig via live-chatt. Oavsett om det \xE4r f\xF6rsta g\xE5ngen du st\xE4ller in eller om ett problem beh\xF6ver l\xF6sas, kan vi hj\xE4lpa med alla delade hosting-krav som kan uppst\xE5. Kontakta oss nu och l\xE5t oss g\xF6ra webbhosting-processen enkel!"
    }
  },
  WordPressVisionSection: {
    title: "Sl\xE4pp loss din vision. Vi sk\xF6ter resten.",
    subtitle: "Vi vet att s\xE4kerhet och integritet \xE4r viktigt f\xF6r dig. Det \xE4r d\xE4rf\xF6r Kraken Hosting har t\xE4nkt p\xE5 absolut allt, s\xE5 att du, v\xE5r kund, kan fokusera p\xE5 det du g\xF6r b\xE4st: din vision, dina f\xF6rs\xE4ljningar, ditt budskap. L\xE5t oss ta hand om din webbplats, webbhosting och allt d\xE4remellan.",
    banner: {
      title: "Migrera till den perfekta WordPress-hostingen gratis!",
      description: "Allt som \xE4r associerat med din webbplats kopieras perfekt, installeras om och konfigureras om p\xE5 din nya server, med minsta m\xF6jliga p\xE5verkan p\xE5 dina webbplats- och e-posttj\xE4nster.",
      cta_button: "V\xE4lj plan",
      guarantee: "30 dagars pengarna-tillbaka-garanti"
    }
  },
  WordPressFAQ: {
    title: 'Vanliga fr\xE5gor om <span class="text-[#bff747]">WordPress</span>',
    items: [
      {
        question: "Vilken WordPress-hostingplan ska jag k\xF6pa?",
        answer: "Den b\xE4sta planen beror p\xE5 dina specifika behov. Om du precis b\xF6rjar \xE4r v\xE5r starter-plan perfekt. F\xF6r webbplatser med h\xF6g trafik eller e-handelsbutiker levererar vi mer resurser och kraft med v\xE5ra h\xF6gre niv\xE5ers planer."
      },
      {
        question: "Vem passar WordPress b\xE4st f\xF6r?",
        answer: "WordPress \xE4r perfekt f\xF6r alla! Fr\xE5n bloggare och sm\xE5f\xF6retag till stora f\xF6retag och e-handelsbutiker, dess flexibilitet g\xF6r det till v\xE4rldens mest popul\xE4ra CMS."
      },
      {
        question: "Hur f\xE5r jag WordPress-hj\xE4lp?",
        answer: "V\xE5rt supportteam \xE4r tillg\xE4ngligt 24/7. Du kan ocks\xE5 komma \xE5t v\xE5r omfattande kunskapsbas eller g\xE5 med i de livliga WordPress-communityforumen f\xF6r hj\xE4lp."
      },
      {
        question: "Vad \xE4r skillnaden mellan webbhosting och WordPress-hosting?",
        answer: "WordPress-hosting \xE4r specifikt optimerat f\xF6r WordPress-webbplatser och ger dig b\xE4ttre prestanda och s\xE4kerhet. Det inkluderar ofta funktioner som en-klicks-installation och automatiska uppdateringar som vanlig webbhosting kanske inte erbjuder."
      },
      {
        question: "Varf\xF6r ska jag v\xE4lja WordPress-hosting?",
        answer: "Att v\xE4lja WordPress-hosting s\xE4kerst\xE4ller att din webbplats k\xF6rs p\xE5 servrar optimerade f\xF6r WordPress-prestanda, vilket ger snabbare laddningstider, b\xE4ttre s\xE4kerhet och specialiserat st\xF6d."
      },
      {
        question: "Vilka \xE4r f\xF6rdelarna med hanterad WordPress-hosting?",
        answer: "Hanterad WordPress-hosting tar hand om det tekniska - uppdateringar, backups och s\xE4kerhet - s\xE5 att du kan fokusera p\xE5 att skapa inneh\xE5ll och v\xE4xa ditt f\xF6retag."
      },
      {
        question: "Kan jag anv\xE4nda WordPress-hosting f\xF6r e-handelswebbplatser?",
        answer: "Absolut! WordPress med WooCommerce \xE4r en kraftfull kombination f\xF6r att bygga onlinebutiker. V\xE5r hosting \xE4r optimerad f\xF6r att hantera e-handelstrafikens krav."
      },
      {
        question: "Vad \xE4r UltaPress och hur fungerar det?",
        answer: "UltaPress \xE4r v\xE5r propriet\xE4ra optimeringsmotor utformad f\xF6r att accelerera WordPress-webbplatser, vilket s\xE4kerst\xE4ller blixtsnabba laddningstider och \xF6verl\xE4gsen prestanda."
      },
      {
        question: "Hur hj\xE4lper UltaPress med design?",
        answer: "UltaPress inkluderar verktyg och teman som effektiviserar designprocessen, vilket g\xF6r det enklare \xE4n n\xE5gonsin att bygga professionellt utseende webbplatser utan kodningskunskaper."
      },
      {
        question: "Vad \xE4r WordPress-hosting?",
        answer: "WordPress-hosting \xE4r en form av webbhosting specifikt optimerad f\xF6r att k\xF6ra WordPress-webbplatser, med funktioner och prestandaf\xF6rb\xE4ttringar skr\xE4ddarsydda f\xF6r plattformen."
      }
    ]
  }
};

// tina/config.ts
var branch = process.env.GITHUB_BRANCH || process.env.VERCEL_GIT_COMMIT_REF || process.env.HEAD || "master";
var toLabel = (value) => value.replace(/[_-]+/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());
var translationSamples = {
  // English translations (for schema generation)
  "about-us": en_default,
  all: en_default2,
  "anonymous-hosting": en_default3,
  aup: en_default4,
  "client-area": en_default5,
  contact: en_default6,
  copyright: en_default7,
  dedicated: en_default8,
  domain: en_default9,
  footer: en_default10,
  home: en_default11,
  "kraken-secure-web": en_default12,
  "managed-server": en_default13,
  "media-servers": en_default14,
  navbar: en_default15,
  patchman: en_default16,
  privacy: en_default17,
  products: en_default18,
  "shared-hosting": en_default19,
  sla: en_default20,
  ssl: en_default21,
  terms: en_default22,
  vpn: en_default23,
  vps: en_default24,
  "website-security": en_default25,
  "wordpress-hosting": en_default26,
  // Swedish translations (for editing)
  "about-us_sv": sv_default,
  all_sv: sv_default2,
  "anonymous-hosting_sv": sv_default3,
  aup_sv: sv_default4,
  "client-area_sv": sv_default5,
  contact_sv: sv_default6,
  copyright_sv: sv_default7,
  dedicated_sv: sv_default8,
  domain_sv: sv_default9,
  footer_sv: sv_default10,
  home_sv: sv_default11,
  "kraken-secure-web_sv": sv_default12,
  "managed-server_sv": sv_default13,
  "media-servers_sv": sv_default14,
  navbar_sv: sv_default15,
  patchman_sv: sv_default16,
  privacy_sv: sv_default17,
  products_sv: sv_default18,
  "shared-hosting_sv": sv_default19,
  sla_sv: sv_default20,
  ssl_sv: sv_default21,
  terms_sv: sv_default22,
  vpn_sv: sv_default23,
  vps_sv: sv_default24,
  "website-security_sv": sv_default25,
  "wordpress-hosting_sv": sv_default26
};
var ensureValidFieldName = (name, usedNames) => {
  let safeName = name.replace(/[^A-Za-z0-9_]/g, "_");
  if (!safeName) {
    safeName = "field";
  }
  if (!/^[A-Za-z_]/.test(safeName)) {
    safeName = `k_${safeName}`;
  }
  if (!usedNames) {
    return safeName;
  }
  let uniqueName = safeName;
  let suffix = 1;
  while (usedNames.has(uniqueName)) {
    uniqueName = `${safeName}_${suffix++}`;
  }
  usedNames.add(uniqueName);
  return uniqueName;
};
var mergeObjectArray = (items) => {
  const merged = {};
  for (const item of items) {
    if (item && typeof item === "object" && !Array.isArray(item)) {
      Object.assign(merged, item);
    }
  }
  return merged;
};
var buildField = (key, value, usedNames) => {
  const name = ensureValidFieldName(key, usedNames);
  const label = toLabel(key);
  if (Array.isArray(value)) {
    if (value.length === 0) {
      return { type: "string", name, label, list: true };
    }
    const everyObject = value.every(
      (item) => item && typeof item === "object" && !Array.isArray(item)
    );
    if (everyObject) {
      const mergedObject = mergeObjectArray(value);
      const childUsedNames = /* @__PURE__ */ new Set();
      return {
        type: "object",
        name,
        label,
        list: true,
        fields: Object.entries(mergedObject).map(
          ([childKey, childValue]) => buildField(childKey, childValue, childUsedNames)
        )
      };
    }
    const everyNumber = value.every((item) => typeof item === "number");
    if (everyNumber) {
      return { type: "number", name, label, list: true };
    }
    const everyBoolean = value.every((item) => typeof item === "boolean");
    if (everyBoolean) {
      return { type: "boolean", name, label, list: true };
    }
    return { type: "string", name, label, list: true };
  }
  if (value && typeof value === "object") {
    const childUsedNames = /* @__PURE__ */ new Set();
    return {
      type: "object",
      name,
      label,
      fields: Object.entries(value).map(
        ([childKey, childValue]) => buildField(childKey, childValue, childUsedNames)
      )
    };
  }
  if (typeof value === "number") {
    return { type: "number", name, label };
  }
  if (typeof value === "boolean") {
    return { type: "boolean", name, label };
  }
  return { type: "string", name, label };
};
var getTranslationCollections = () => {
  return Object.entries(translationSamples).sort(([a], [b]) => a.localeCompare(b)).map(([folderName, sampleJson]) => {
    if (!sampleJson || typeof sampleJson !== "object" || Array.isArray(sampleJson)) {
      const isSwedish2 = folderName.endsWith("_sv");
      const expectedFile = isSwedish2 ? "sv.json" : "en.json";
      throw new Error(`translations/${folderName.replace("_sv", "")}/${expectedFile} must be a JSON object at root`);
    }
    const isSwedish = folderName.endsWith("_sv");
    const baseFolderName = isSwedish ? folderName.replace("_sv", "") : folderName;
    const translationsPath = isSwedish ? `${baseFolderName}/sv.json` : `${folderName}/en.json`;
    const translationsFolder = baseFolderName;
    const rootUsedNames = /* @__PURE__ */ new Set();
    return {
      name: ensureValidFieldName(folderName.replace(/-/g, "_")),
      label: `${toLabel(baseFolderName)} Translations${isSwedish ? " (Swedish)" : ""}`,
      path: `translations/${translationsFolder}`,
      format: "json",
      match: {
        include: isSwedish ? "sv" : "en"
      },
      ui: {
        allowedActions: {
          create: false,
          delete: false
        },
        filename: {
          readonly: true
        }
      },
      fields: Object.entries(sampleJson).map(
        ([key, value]) => buildField(key, value, rootUsedNames)
      )
    };
  });
};
var config_default = defineConfig({
  branch,
  clientId: "b441d2a6-e716-4d87-b4af-83d28e18cd81",
  token: false ? process.env.TINA_TOKEN : process.env.TINA_TOKEN || null,
  build: {
    outputFolder: "tina-admin",
    publicFolder: "public"
  },
  media: {
    tina: {
      mediaRoot: "",
      publicFolder: "public"
    }
  },
  schema: {
    collections: getTranslationCollections()
  }
});
export {
  config_default as default
};
