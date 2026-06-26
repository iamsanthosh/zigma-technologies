import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const contentEntries = [
  // Global / navigation
  { key: "site.name", value: "Zigma Technologies", page: "global", section: "brand", label: "Site name", type: "text" },
  { key: "site.tagline", value: "Powering India's energy & automation future", page: "global", section: "brand", label: "Site tagline", type: "text" },
  { key: "nav.home", value: "Home", page: "global", section: "navigation", label: "Nav: Home", type: "text" },
  { key: "nav.services", value: "Services", page: "global", section: "navigation", label: "Nav: Services", type: "text" },
  { key: "nav.about", value: "About", page: "global", section: "navigation", label: "Nav: About", type: "text" },
  { key: "nav.projects", value: "Projects", page: "global", section: "navigation", label: "Nav: Projects", type: "text" },
  { key: "nav.contact", value: "Contact", page: "global", section: "navigation", label: "Nav: Contact", type: "text" },
  { key: "nav.cta", value: "Get a Quote", page: "global", section: "navigation", label: "Nav CTA button", type: "text" },
  { key: "global.cta.enquire", value: "Enquire →", page: "global", section: "cta", label: "Service card enquire link", type: "text" },

  // Footer
  { key: "footer.description", value: "Since 2006, Zigma Technologies delivers end-to-end power, solar, EV, and industrial automation solutions with 100% customer satisfaction across India.", page: "global", section: "footer", label: "Footer description", type: "textarea" },
  { key: "footer.copyright", value: "© {year} Zigma Technologies. All rights reserved.", page: "global", section: "footer", label: "Footer copyright", type: "text" },
  { key: "footer.quickLinks.title", value: "Quick Links", page: "global", section: "footer", label: "Footer quick links title", type: "text" },
  { key: "footer.services.title", value: "Core Services", page: "global", section: "footer", label: "Footer services title", type: "text" },
  { key: "footer.contact.title", value: "Contact", page: "global", section: "footer", label: "Footer contact title", type: "text" },

  // Home hero
  { key: "home.hero.badge", value: "Trusted since 2006 · Pan India", page: "home", section: "hero", label: "Hero badge", type: "text" },
  { key: "home.hero.title", value: "Engineering excellence for solar, power & automation", page: "home", section: "hero", label: "Hero title", type: "text" },
  { key: "home.hero.subtitle", value: "From solar EPC and AMC field services to EV charging integration and industrial automation — Zigma delivers reliable outcomes with 100% customer satisfaction.", page: "home", section: "hero", label: "Hero subtitle", type: "textarea" },
  { key: "home.hero.primaryCta", value: "Explore Services", page: "home", section: "hero", label: "Hero primary CTA", type: "text" },
  { key: "home.hero.secondaryCta", value: "Talk to an Expert", page: "home", section: "hero", label: "Hero secondary CTA", type: "text" },

  // Home stats section
  { key: "home.stats.title", value: "Built on trust, measured in results", page: "home", section: "stats", label: "Stats section title", type: "text" },
  { key: "home.stats.subtitle", value: "Nearly two decades of delivering mission-critical power and automation solutions.", page: "home", section: "stats", label: "Stats section subtitle", type: "textarea" },

  // Home services preview
  { key: "home.services.badge", value: "What we do best", page: "home", section: "services", label: "Services preview badge", type: "text" },
  { key: "home.services.title", value: "Priority verticals driving India's clean energy transition", page: "home", section: "services", label: "Services preview title", type: "text" },
  { key: "home.services.subtitle", value: "Solar EPC, AMC field services, EV integration, and industrial automation — delivered with precision and long-term support.", page: "home", section: "services", label: "Services preview subtitle", type: "textarea" },
  { key: "home.services.viewAll", value: "View all services", page: "home", section: "services", label: "View all services link", type: "text" },

  // Home why zigma
  { key: "home.why.badge", value: "Why Zigma", page: "home", section: "why", label: "Why Zigma badge", type: "text" },
  { key: "home.why.title", value: "100% customer satisfaction across every vertical", page: "home", section: "why", label: "Why Zigma title", type: "text" },
  { key: "home.why.subtitle", value: "We combine deep technical expertise with responsive field support — so your systems stay online, efficient, and future-ready.", page: "home", section: "why", label: "Why Zigma subtitle", type: "textarea" },
  { key: "home.why.point1.title", value: "End-to-end delivery", page: "home", section: "why", label: "Why point 1 title", type: "text" },
  { key: "home.why.point1.body", value: "Design, install, commission, and maintain — one accountable partner from project kickoff to AMC.", page: "home", section: "why", label: "Why point 1 body", type: "textarea" },
  { key: "home.why.point2.title", value: "Pan-India field teams", page: "home", section: "why", label: "Why point 2 title", type: "text" },
  { key: "home.why.point2.body", value: "Responsive AMC and O&M coverage with certified technicians across industrial and commercial sites.", page: "home", section: "why", label: "Why point 2 body", type: "textarea" },
  { key: "home.why.point3.title", value: "Multi-brand expertise", page: "home", section: "why", label: "Why point 3 title", type: "text" },
  { key: "home.why.point3.body", value: "ABB, Hitachi, Schneider Electric, Amaron, Exide — authorized service and integration across leading brands.", page: "home", section: "why", label: "Why point 3 body", type: "textarea" },

  // Home testimonials
  { key: "home.testimonials.badge", value: "Client voices", page: "home", section: "testimonials", label: "Testimonials badge", type: "text" },
  { key: "home.testimonials.title", value: "Partners who trust Zigma", page: "home", section: "testimonials", label: "Testimonials title", type: "text" },

  // Home CTA
  { key: "home.cta.title", value: "Ready to power your next project?", page: "home", section: "cta", label: "Home CTA title", type: "text" },
  { key: "home.cta.subtitle", value: "Tell us about your solar, EV, UPS, or automation requirements. Our experts respond within one business day.", page: "home", section: "cta", label: "Home CTA subtitle", type: "textarea" },
  { key: "home.cta.button", value: "Start your enquiry", page: "home", section: "cta", label: "Home CTA button", type: "text" },

  // Services page
  { key: "services.hero.badge", value: "Our services", page: "services", section: "hero", label: "Services hero badge", type: "text" },
  { key: "services.hero.title", value: "Comprehensive energy & automation solutions", page: "services", section: "hero", label: "Services hero title", type: "text" },
  { key: "services.hero.subtitle", value: "Priority verticals are featured first — solar EPC, AMC field contracts, EV integration, and industrial automation backed by decades of power systems expertise.", page: "services", section: "hero", label: "Services hero subtitle", type: "textarea" },
  { key: "services.priority.veryHigh", value: "Very High Priority", page: "services", section: "labels", label: "Very high priority label", type: "text" },
  { key: "services.priority.high", value: "High Priority", page: "services", section: "labels", label: "High priority label", type: "text" },
  { key: "services.priority.good", value: "Good Priority", page: "services", section: "labels", label: "Good priority label", type: "text" },
  { key: "services.priority.average", value: "Additional Services", page: "services", section: "labels", label: "Average priority label", type: "text" },
  { key: "services.cta.title", value: "Need a custom solution?", page: "services", section: "cta", label: "Services CTA title", type: "text" },
  { key: "services.cta.subtitle", value: "We design integrated packages combining solar, storage, UPS, and automation for your facility.", page: "services", section: "cta", label: "Services CTA subtitle", type: "textarea" },
  { key: "services.cta.button", value: "Request consultation", page: "services", section: "cta", label: "Services CTA button", type: "text" },

  // About page
  { key: "about.hero.badge", value: "About us", page: "about", section: "hero", label: "About hero badge", type: "text" },
  { key: "about.hero.title", value: "About Zigma Technologies", page: "about", section: "hero", label: "About hero title", type: "text" },
  { key: "about.hero.subtitle", value: "Established in 2006 in Bengaluru, Zigma has evolved from UPS and drives service into a full-stack energy and automation partner.", page: "about", section: "hero", label: "About hero subtitle", type: "textarea" },
  { key: "about.story.title", value: "Our story", page: "about", section: "story", label: "Story title", type: "text" },
  { key: "about.story.body", value: "Zigma Technologies was founded with a mission to provide sales, service, and repair support for UPS, drives, and low-voltage switchgear systems. Over nearly two decades, we have expanded into solar EPC, AMC field contracts, EV charging integration, industrial automation, and electronic board refurbishment — serving clients pan India with a relentless focus on quality and customer satisfaction.\n\nWe work with industry-leading brands including Schneider Electric, ABB, Hitachi, Amaron, and Exide, combining OEM-grade expertise with responsive local support.", page: "about", section: "story", label: "Story body", type: "textarea" },
  { key: "about.mission.title", value: "Our mission", page: "about", section: "mission", label: "Mission title", type: "text" },
  { key: "about.mission.body", value: "Deliver reliable, sustainable power and automation solutions that keep businesses running — with transparent communication and 100% customer satisfaction.", page: "about", section: "mission", label: "Mission body", type: "textarea" },
  { key: "about.vision.title", value: "Our vision", page: "about", section: "vision", label: "Vision title", type: "text" },
  { key: "about.vision.body", value: "To be India's most trusted partner for integrated solar, EV, power backup, and industrial automation — setting the standard for field service excellence.", page: "about", section: "vision", label: "Vision body", type: "textarea" },
  { key: "about.facts.nature", value: "Supplier, Service Provider & System Integrator", page: "about", section: "facts", label: "Nature of business", type: "text" },
  { key: "about.facts.employees", value: "51–200", page: "about", section: "facts", label: "Number of employees", type: "text" },
  { key: "about.facts.established", value: "2006", page: "about", section: "facts", label: "Year established", type: "text" },
  { key: "about.facts.coverage", value: "Pan India", page: "about", section: "facts", label: "Market coverage", type: "text" },
  { key: "about.facts.natureLabel", value: "Nature of Business", page: "about", section: "facts", label: "Nature label", type: "text" },
  { key: "about.facts.employeesLabel", value: "Team Size", page: "about", section: "facts", label: "Employees label", type: "text" },
  { key: "about.facts.establishedLabel", value: "Established", page: "about", section: "facts", label: "Established label", type: "text" },
  { key: "about.facts.coverageLabel", value: "Coverage", page: "about", section: "facts", label: "Coverage label", type: "text" },

  // Projects page
  { key: "projects.hero.badge", value: "Case studies", page: "projects", section: "hero", label: "Projects hero badge", type: "text" },
  { key: "projects.hero.title", value: "Projects & success stories", page: "projects", section: "hero", label: "Projects hero title", type: "text" },
  { key: "projects.hero.subtitle", value: "Representative engagements across solar, power backup, EV infrastructure, and industrial automation.", page: "projects", section: "hero", label: "Projects hero subtitle", type: "textarea" },

  // Contact page
  { key: "contact.hero.badge", value: "Get in touch", page: "contact", section: "hero", label: "Contact hero badge", type: "text" },
  { key: "contact.hero.title", value: "Contact Zigma Technologies", page: "contact", section: "hero", label: "Contact hero title", type: "text" },
  { key: "contact.hero.subtitle", value: "Share your requirements and our team will respond with the best solution and pricing.", page: "contact", section: "hero", label: "Contact hero subtitle", type: "textarea" },
  { key: "contact.person.label", value: "Contact Person", page: "contact", section: "info", label: "Contact person label", type: "text" },
  { key: "contact.person.name", value: "Mr. Rupesh Malik", page: "contact", section: "info", label: "Contact person name", type: "text" },
  { key: "contact.address.label", value: "Address", page: "contact", section: "info", label: "Address label", type: "text" },
  { key: "contact.address.value", value: "19 & 20 Brindavan Enclaves, DLF City Main Road, 3rd Cross Nyanappana Halli, Off Bannerghatta Road, Bengaluru, Karnataka 560076, India", page: "contact", section: "info", label: "Address value", type: "textarea" },
  { key: "contact.email.label", value: "Email", page: "contact", section: "info", label: "Email label", type: "text" },
  { key: "contact.email.value", value: "rupesh.m@zigma-technologies.com", page: "contact", section: "info", label: "Email value", type: "text" },
  { key: "contact.phone.label", value: "Phone", page: "contact", section: "info", label: "Phone label", type: "text" },
  { key: "contact.phone.value", value: "+91 80 0000 0000", page: "contact", section: "info", label: "Phone value", type: "text" },
  { key: "contact.form.title", value: "Send an enquiry", page: "contact", section: "form", label: "Form title", type: "text" },
  { key: "contact.form.name", value: "Your name", page: "contact", section: "form", label: "Form name placeholder", type: "text" },
  { key: "contact.form.email", value: "Email address", page: "contact", section: "form", label: "Form email placeholder", type: "text" },
  { key: "contact.form.phone", value: "Phone number", page: "contact", section: "form", label: "Form phone placeholder", type: "text" },
  { key: "contact.form.service", value: "Service of interest", page: "contact", section: "form", label: "Form service placeholder", type: "text" },
  { key: "contact.form.message", value: "Tell us about your project", page: "contact", section: "form", label: "Form message placeholder", type: "text" },
  { key: "contact.form.submit", value: "Submit enquiry", page: "contact", section: "form", label: "Form submit button", type: "text" },
  { key: "contact.form.success", value: "Thank you! Your enquiry has been received. We will respond shortly.", page: "contact", section: "form", label: "Form success message", type: "textarea" },

  // SEO
  { key: "seo.home.title", value: "Zigma Technologies | Solar EPC, AMC, EV & Power Solutions", page: "seo", section: "meta", label: "Home SEO title", type: "text" },
  { key: "seo.home.description", value: "Zigma Technologies — solar EPC, AMC field services, EV charging integration, industrial automation, and UPS solutions. Trusted since 2006, pan India.", page: "seo", section: "meta", label: "Home SEO description", type: "textarea" },
  { key: "seo.services.title", value: "Services | Zigma Technologies", page: "seo", section: "meta", label: "Services SEO title", type: "text" },
  { key: "seo.services.description", value: "Explore Zigma's priority services: solar EPC, AMC & O&M, EV charging integration, industrial automation, inverter service, UPS, and consultancy.", page: "seo", section: "meta", label: "Services SEO description", type: "textarea" },
  { key: "seo.about.title", value: "About Us | Zigma Technologies", page: "seo", section: "meta", label: "About SEO title", type: "text" },
  { key: "seo.about.description", value: "Learn about Zigma Technologies — established 2006 in Bengaluru, serving pan India with power, solar, and automation excellence.", page: "seo", section: "meta", label: "About SEO description", type: "textarea" },
  { key: "seo.projects.title", value: "Projects | Zigma Technologies", page: "seo", section: "meta", label: "Projects SEO title", type: "text" },
  { key: "seo.projects.description", value: "Case studies and project highlights from Zigma Technologies across solar, EV, UPS, and industrial automation.", page: "seo", section: "meta", label: "Projects SEO description", type: "textarea" },
  { key: "seo.contact.title", value: "Contact | Zigma Technologies", page: "seo", section: "meta", label: "Contact SEO title", type: "text" },
  { key: "seo.contact.description", value: "Contact Zigma Technologies in Bengaluru for solar EPC, AMC, EV charging, UPS, and automation enquiries.", page: "seo", section: "meta", label: "Contact SEO description", type: "textarea" },
];

const services = [
  {
    slug: "solar-epc-installation-amc",
    title: "Solar EPC + Installation + AMC + O&M",
    shortDesc: "Turnkey solar engineering, procurement, construction, and lifecycle maintenance.",
    description: "End-to-end solar EPC services from site assessment and system design to installation, commissioning, and long-term AMC/O&M. We maximize generation, ensure compliance, and keep your assets performing at peak efficiency with proactive monitoring and rapid field response.",
    priority: "very-high",
    icon: "sun",
    features: JSON.stringify(["Site survey & engineering design", "Tier-1 component procurement", "Installation & commissioning", "AMC, O&M & performance monitoring", "Pan-India deployment"]),
    sortOrder: 1,
  },
  {
    slug: "amc-field-service-contracts",
    title: "AMC & Field Service Contracts",
    shortDesc: "Preventive maintenance and rapid on-site support for critical infrastructure.",
    description: "Comprehensive annual maintenance contracts with scheduled preventive visits, emergency breakdown support, spare parts management, and SLA-backed response times — keeping UPS, inverters, drives, and power systems online across commercial and industrial facilities.",
    priority: "very-high",
    icon: "wrench",
    features: JSON.stringify(["Custom SLA tiers", "Preventive maintenance schedules", "24/7 breakdown support", "Certified field technicians", "Multi-brand service capability"]),
    sortOrder: 2,
  },
  {
    slug: "ev-charging-solar-battery",
    title: "EV Charging + Solar + Battery Storage Integration",
    shortDesc: "Integrated clean mobility and microgrid solutions for future-ready campuses.",
    description: "Design and deploy EV charging infrastructure integrated with solar generation and battery storage for optimized energy flow, load management, and cost savings. Ideal for corporates, fleet operators, and public charging hubs.",
    priority: "very-high",
    icon: "zap",
    features: JSON.stringify(["AC/DC charger installation", "Solar + storage coupling", "Load balancing & smart EMS", "Grid-tied and off-grid options", "End-to-end commissioning"]),
    sortOrder: 3,
  },
  {
    slug: "industrial-automation",
    title: "Industrial Automation",
    shortDesc: "PLC, drives, and control systems for smarter manufacturing.",
    description: "Automation solutions leveraging Schneider Electric and ABB platforms — from drive integration and PLC programming to panel design and commissioning for production lines, process plants, and utilities.",
    priority: "high",
    icon: "cpu",
    features: JSON.stringify(["PLC & SCADA integration", "Drive & motor control", "Panel design & fabrication", "Commissioning & training", "Retrofit & modernization"]),
    sortOrder: 4,
  },
  {
    slug: "inverter-service-installation",
    title: "Inverter Service & Installation",
    shortDesc: "Professional inverter installation, repair, and performance optimization.",
    description: "Expert installation and service for solar inverters and power conversion equipment — diagnostics, firmware updates, component replacement, and performance tuning to extend asset life and maximize uptime.",
    priority: "high",
    icon: "settings",
    features: JSON.stringify(["New inverter installation", "Fault diagnosis & repair", "Performance optimization", "Multi-brand support", "Warranty & post-warranty service"]),
    sortOrder: 5,
  },
  {
    slug: "ups-power-backup",
    title: "UPS & Power Backup Solutions",
    shortDesc: "Hitachi, ABB UPS systems and SMF batteries for uninterrupted power.",
    description: "Sales, installation, and service of online UPS systems from Hitachi and ABB, paired with Amaron and Exide SMF batteries. SNMP monitoring cards and complete power backup solutions for data centers, offices, and industrial loads.",
    priority: "good",
    icon: "battery",
    features: JSON.stringify(["Hitachi & ABB online UPS", "Amaron & Exide SMF batteries", "SNMP monitoring cards", "Sizing & installation", "AMC & battery replacement"]),
    sortOrder: 6,
  },
  {
    slug: "consultancy-contract-manufacturing",
    title: "Consultancy & Contract Manufacturing",
    shortDesc: "Technical advisory and electronic board repair & refurbishment.",
    description: "Consulting on power and automation architecture, plus hands-on repair and refurbishment of industrial electronic boards — a legacy strength since 2006 with guaranteed quality repairs for critical components.",
    priority: "average",
    icon: "clipboard",
    features: JSON.stringify(["System design consulting", "Energy audit advisory", "Electronic board repair", "Component refurbishment", "Quality-assured turnaround"]),
    sortOrder: 7,
  },
];

const projects = [
  {
    slug: "commercial-solar-epc-bengaluru",
    title: "500 kW Commercial Solar EPC — Bengaluru",
    description: "Turnkey rooftop solar installation for a commercial campus including structural assessment, tier-1 module deployment, and 5-year AMC with remote monitoring.",
    category: "Solar EPC",
    client: "Commercial Campus",
    outcome: "32% reduction in grid consumption within first year",
    sortOrder: 1,
  },
  {
    slug: "ev-hub-solar-storage",
    title: "EV Charging Hub with Solar + Battery Storage",
    description: "Integrated EV charging station with 150 kW solar array and lithium battery storage for peak shaving and clean mobility.",
    category: "EV Integration",
    client: "Fleet Operator",
    outcome: "24/7 charging availability with 40% lower energy cost",
    sortOrder: 2,
  },
  {
    slug: "industrial-ups-amc",
    title: "Pan-India UPS AMC for Manufacturing",
    description: "Multi-site AMC contract covering 40+ Hitachi and ABB UPS units with SLA-backed 4-hour response across three states.",
    category: "AMC & Field Service",
    client: "Manufacturing Group",
    outcome: "99.7% uptime across critical power systems",
    sortOrder: 3,
  },
  {
    slug: "automation-line-upgrade",
    title: "Production Line Automation Upgrade",
    description: "ABB drive retrofit and PLC integration for an automotive parts line, reducing downtime and improving throughput.",
    category: "Industrial Automation",
    client: "Auto Components",
    outcome: "18% throughput increase post-commissioning",
    sortOrder: 4,
  },
];

const testimonials = [
  {
    name: "Plant Head, Manufacturing",
    role: "Operations Director",
    company: "Industrial Client",
    quote: "Zigma's AMC team responds faster than our previous vendor. Their technicians know ABB and Hitachi systems inside out — zero unplanned downtime in 14 months.",
    sortOrder: 1,
  },
  {
    name: "Facility Manager",
    role: "Infrastructure Lead",
    company: "IT Park, Bengaluru",
    quote: "From solar EPC to ongoing O&M, Zigma handled everything with transparent reporting. Our generation targets have been exceeded every quarter.",
    sortOrder: 2,
  },
  {
    name: "Procurement Lead",
    role: "Supply Chain",
    company: "Logistics Company",
    quote: "The integrated EV charging and solar solution Zigma designed cut our depot energy bills significantly while future-proofing our fleet transition.",
    sortOrder: 3,
  },
];

const stats = [
  { value: "18+", label: "Years of excellence", sortOrder: 1 },
  { value: "100%", label: "Customer satisfaction goal", sortOrder: 2 },
  { value: "Pan India", label: "Service coverage", sortOrder: 3 },
  { value: "51–200", label: "Skilled professionals", sortOrder: 4 },
];

async function main() {
  await prisma.contentEntry.deleteMany();
  await prisma.serviceItem.deleteMany();
  await prisma.projectItem.deleteMany();
  await prisma.testimonialItem.deleteMany();
  await prisma.statItem.deleteMany();

  await prisma.contentEntry.createMany({ data: contentEntries });

  for (const service of services) {
    await prisma.serviceItem.create({ data: service });
  }

  for (const project of projects) {
    await prisma.projectItem.create({ data: project });
  }

  for (const testimonial of testimonials) {
    await prisma.testimonialItem.create({ data: testimonial });
  }

  for (const stat of stats) {
    await prisma.statItem.create({ data: stat });
  }

  const adminEmail = process.env.ADMIN_EMAIL ?? "admin@zigma-technologies.com";
  const adminPassword = process.env.ADMIN_PASSWORD ?? "ZigmaAdmin2026!";
  const hashed = await bcrypt.hash(adminPassword, 12);

  await prisma.adminUser.upsert({
    where: { email: adminEmail },
    update: { password: hashed },
    create: { email: adminEmail, password: hashed },
  });

  console.log("Seed completed successfully.");
  console.log(`Admin login: ${adminEmail}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
