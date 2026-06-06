import {
  Layers,
  Paintbrush,
  Hammer,
  Wrench,
  Stamp,
  Shield,
  Clock,
  Award,
  Users,
  CheckCircle,
  type LucideIcon,
} from 'lucide-react';

export interface ServiceData {
  slug: string;
  icon: LucideIcon;
  image: string;
  title: string;
  shortTitle: string;
  description: string;
  heroSubtitle: string;
  longDescription: string[];
  features: { icon: LucideIcon; title: string; desc: string }[];
  process: { step: number; title: string; desc: string }[];
  faq: { question: string; answer: string }[];
  seoTitle: string;
  seoDescription: string;
  relatedServices: string[];
}

export const services: ServiceData[] = [
  {
    slug: 'drywall-installation',
    icon: Layers,
    image: '/images/service-drywall.png',
    title: 'Drywall Installation & Finishing',
    shortTitle: 'Drywall Installation',
    description:
      'Full-service drywall solutions for residential and commercial properties. From hanging to taping and finishing, we deliver flawless results every time.',
    heroSubtitle: 'Professional Drywall Hanging, Taping & Finishing Services in Anaheim',
    longDescription: [
      'At Adams Interiors Inc., we specialize in complete drywall installation and finishing services for both residential and commercial properties throughout Anaheim and Orange County. With over 25 years of experience, our skilled team delivers flawless results that stand the test of time.',
      'Our comprehensive drywall services include new installations, hang-and-finish packages, and full-service solutions that cover everything from material selection to the final coat. We use only premium-grade gypsum board and compounds from trusted suppliers like USG and National Gypsum.',
      'Whether you\'re building a new home, renovating an office space, or completing a commercial build-out, our team has the expertise to handle projects of any scale. We pride ourselves on clean, efficient work and attention to detail that ensures a perfect finish every time.',
    ],
    features: [
      { icon: Shield, title: 'Premium Materials', desc: 'We use only top-grade gypsum board and joint compounds from USG, National Gypsum, and other trusted manufacturers.' },
      { icon: Users, title: 'Expert Crew', desc: 'Our installation teams average 15+ years of experience, ensuring precision and efficiency on every project.' },
      { icon: Clock, title: 'On-Time Delivery', desc: 'We respect your timeline. Projects are completed on schedule without compromising quality or craftsmanship.' },
      { icon: Award, title: 'Level 5 Finish', desc: 'We offer Level 0 through Level 5 finishing, including smooth Level 5 for premium lighting conditions.' },
      { icon: CheckCircle, title: 'Clean Worksite', desc: 'We maintain a clean, organized workspace and perform thorough cleanup upon project completion.' },
      { icon: Shield, title: 'Warranty Included', desc: 'All our drywall installations come with a workmanship warranty for your peace of mind.' },
    ],
    process: [
      { step: 1, title: 'Free Consultation', desc: 'We visit your site, assess the project scope, and provide a detailed, no-obligation estimate.' },
      { step: 2, title: 'Material Selection', desc: 'We help you choose the right type and thickness of drywall for your specific application.' },
      { step: 3, title: 'Professional Installation', desc: 'Our crew hangs, tapes, and finishes your drywall with precision craftsmanship.' },
      { step: 4, title: 'Quality Inspection', desc: 'We perform a thorough walkthrough to ensure every surface meets our exacting standards.' },
      { step: 5, title: 'Final Cleanup', desc: 'We leave your space spotless and ready for the next phase of your project.' },
    ],
    faq: [
      { question: 'How long does a typical drywall installation take?', answer: 'A standard 12×12 room typically takes 2-3 days for complete hang-and-finish. Larger projects like whole homes or commercial spaces may take 1-3 weeks depending on scope. We provide accurate timelines during our free consultation.' },
      { question: 'What types of drywall do you install?', answer: 'We install all types including standard 1/2" and 5/8" gypsum board, moisture-resistant (green board) for bathrooms, fire-rated (Type X) for garages and commercial spaces, sound-resistant, and abuse-resistant drywall.' },
      { question: 'Do you provide materials or do I need to purchase them?', answer: 'We handle everything! Our estimates include all materials, labor, and cleanup. We source premium materials at contractor pricing, which we pass along to you.' },
      { question: 'What finish levels do you offer?', answer: 'We offer all gypsum board finish levels from Level 0 (unfiinished) through Level 5 (premium smooth). Level 4 is standard for most walls, while Level 5 is recommended for areas with critical lighting conditions.' },
      { question: 'Are you licensed and insured?', answer: 'Yes! Adams Interiors Inc. is a fully licensed California contractor with comprehensive liability insurance and workers\' compensation coverage. Copies of our licenses and insurance certificates are available upon request.' },
    ],
    seoTitle: 'Drywall Installation & Finishing Anaheim | Adams Interiors Inc.',
    seoDescription: 'Professional drywall installation and finishing services in Anaheim, CA. Expert hanging, taping, and finishing for residential & commercial projects. Free estimates. Call (714) 630-3037.',
    relatedServices: ['interior-construction', 'drywall-repair', 'texturing'],
  },
  {
    slug: 'interior-construction',
    icon: Hammer,
    image: '/images/service-interior.png',
    title: 'Interior Construction',
    shortTitle: 'Interior Construction',
    description:
      'Complete interior build-outs and renovations. We transform spaces with expert framing, partitioning, and structural modifications.',
    heroSubtitle: 'Expert Interior Build-Outs & Renovations in Orange County',
    longDescription: [
      'Adams Interiors Inc. delivers comprehensive interior construction services that transform spaces from concept to completion. Our expertise spans commercial build-outs, residential renovations, and tenant improvements throughout Anaheim and the greater Orange County area.',
      'From metal and wood framing to drywall installation and acoustical ceilings, our team handles every aspect of interior construction with precision and professionalism. We work closely with general contractors, property managers, and homeowners to deliver projects on time and within budget.',
      'Our interior construction services include space planning consultation, metal stud framing, drywall partitioning, soffit construction, acoustical ceiling installation, and complete finish work. We\'re experienced in healthcare, retail, office, and residential construction standards.',
    ],
    features: [
      { icon: Hammer, title: 'Metal & Wood Framing', desc: 'Expert structural and non-structural framing for walls, ceilings, and bulkheads using premium materials.' },
      { icon: Users, title: 'Design Coordination', desc: 'We coordinate with architects and designers to ensure accurate execution of your vision.' },
      { icon: Award, title: 'Code Compliant', desc: 'All construction meets or exceeds local building codes and fire safety requirements.' },
      { icon: Clock, title: 'Fast Turnaround', desc: 'Efficient project management ensures your space is ready for occupancy on schedule.' },
      { icon: Shield, title: 'Tenant Improvements', desc: 'Specialized in commercial tenant improvements with minimal disruption to adjacent spaces.' },
      { icon: CheckCircle, title: 'Full Service', desc: 'From framing to final finish, we handle the complete interior construction package.' },
    ],
    process: [
      { step: 1, title: 'Project Review', desc: 'We review your plans, assess the space, and provide a comprehensive scope and estimate.' },
      { step: 2, title: 'Permit Coordination', desc: 'We coordinate with local authorities for necessary permits and inspections.' },
      { step: 3, title: 'Framing & Structure', desc: 'Our team builds out the framing, partitions, and structural elements per plan.' },
      { step: 4, title: 'Drywall & Finish', desc: 'We install and finish drywall, ceilings, and all interior surfaces to specification.' },
      { step: 5, title: 'Final Inspection', desc: 'We conduct a thorough walkthrough and coordinate final inspections for sign-off.' },
    ],
    faq: [
      { question: 'Do you handle commercial tenant improvements?', answer: 'Yes! Tenant improvements are one of our specialties. We have extensive experience working in occupied buildings, coordinating with property managers, and completing projects with minimal disruption to neighboring tenants.' },
      { question: 'Can you work from my architect\'s plans?', answer: 'Absolutely. We regularly work from architectural drawings and can coordinate directly with your architect or designer. We can also provide design-build services for simpler projects.' },
      { question: 'What types of commercial spaces do you work on?', answer: 'We have experience with office build-outs, retail spaces, restaurants, medical offices, dental clinics, warehouses, and more. Each space type has unique requirements that we\'re well-versed in.' },
      { question: 'Do you assist with permits?', answer: 'Yes, we can coordinate the permitting process with the City of Anaheim and surrounding jurisdictions. Our team is familiar with local building codes and inspection requirements.' },
      { question: 'How do you minimize disruption during construction?', answer: 'We use dust containment systems, work during off-hours when needed, maintain clean work areas, and coordinate schedules to minimize impact on your operations. We\'re experienced in phased construction for occupied spaces.' },
    ],
    seoTitle: 'Interior Construction & Build-Outs Anaheim | Adams Interiors Inc.',
    seoDescription: 'Professional interior construction and build-out services in Anaheim, CA. Metal framing, drywall partitioning, acoustical ceilings for commercial & residential. Call (714) 630-3037.',
    relatedServices: ['drywall-installation', 'painting', 'texturing'],
  },
  {
    slug: 'drywall-repair',
    icon: Wrench,
    image: '/images/service-repair.png',
    title: 'Drywall Repair',
    shortTitle: 'Drywall Repair',
    description:
      'Expert patching, crack fixing, and restoration of damaged drywall. We make your walls look brand new again with seamless repairs.',
    heroSubtitle: 'Fast, Seamless Drywall Repair & Patching in Anaheim',
    longDescription: [
      'Damaged drywall doesn\'t have to mean a major renovation. Adams Interiors Inc. provides expert drywall repair services that restore your walls and ceilings to like-new condition. From small nail holes to large-scale water damage, we handle repairs of all sizes with precision craftsmanship.',
      'Our repair team specializes in seamless patching that blends invisibly with your existing walls. We match textures, blend paint, and ensure structural integrity so you\'d never know there was damage. Most repairs can be completed in a single day.',
      'Common repairs we handle include water damage restoration, crack repair, hole patching, corner bead repair, ceiling repair, texture matching, and stress crack remediation. We also address underlying issues to prevent future damage.',
    ],
    features: [
      { icon: Clock, title: 'Same-Day Service', desc: 'Many repairs completed in a single visit. We offer flexible scheduling including emergency service.' },
      { icon: Award, title: 'Invisible Repairs', desc: 'Our patches and repairs blend seamlessly with existing walls — you won\'t see where the damage was.' },
      { icon: CheckCircle, title: 'Texture Matching', desc: 'We expertly match any existing texture pattern: knockdown, orange peel, smooth, skip trowel, and more.' },
      { icon: Shield, title: 'Water Damage Experts', desc: 'We don\'t just patch — we identify and address moisture sources to prevent recurring damage.' },
      { icon: Users, title: 'Insurance Claims', desc: 'We document damage and provide detailed estimates for insurance claim submissions.' },
      { icon: Hammer, title: 'Structural Repair', desc: 'Beyond surface fixes, we ensure the underlying structure is sound and properly supported.' },
    ],
    process: [
      { step: 1, title: 'Damage Assessment', desc: 'We inspect the damage, identify the cause, and recommend the best repair approach.' },
      { step: 2, title: 'Preparation', desc: 'We protect surrounding areas, remove damaged material, and prep the repair zone.' },
      { step: 3, title: 'Expert Repair', desc: 'Our technicians perform precise patching, joint taping, and structural reinforcement.' },
      { step: 4, title: 'Texture Matching', desc: 'We blend the repair area with your existing wall texture for an invisible finish.' },
      { step: 5, title: 'Paint & Cleanup', desc: 'We prime the repaired area and leave your space clean and ready for paint matching.' },
    ],
    faq: [
      { question: 'How much does drywall repair cost?', answer: 'Costs vary based on the extent of damage. Small repairs (nail holes, small cracks) start around $150-$300. Medium repairs (larger holes, water damage patches) range from $300-$800. Extensive damage requires a free on-site estimate. We never charge hidden fees.' },
      { question: 'Can you match my existing wall texture?', answer: 'Yes! Texture matching is our specialty. We can replicate knockdown, orange peel, smooth, skip trowel, swirl, and virtually any texture pattern. Our repairs blend seamlessly with your existing walls.' },
      { question: 'Do you repair popcorn ceilings?', answer: 'Yes, we repair and match popcorn/acoustic ceilings. We can also remove popcorn ceilings if you prefer a modern smooth finish. Note: if your home was built before 1980, we test for asbestos before any removal.' },
      { question: 'How quickly can you start a repair?', answer: 'For most repairs, we can schedule service within 1-3 business days. Emergency water damage repairs can often be addressed same-day or next-day. Call (714) 630-3037 for immediate assistance.' },
      { question: 'Do you help with insurance claims for water damage?', answer: 'Absolutely. We document all damage with photos and detailed descriptions, provide itemized estimates that insurance adjusters accept, and can communicate directly with your insurance company on your behalf.' },
    ],
    seoTitle: 'Drywall Repair Anaheim CA | Seamless Patching & Restoration',
    seoDescription: 'Expert drywall repair in Anaheim — water damage, holes, cracks, texture matching. Same-day service available. Free estimates. Call Adams Interiors (714) 630-3037.',
    relatedServices: ['drywall-installation', 'texturing', 'painting'],
  },
  {
    slug: 'texturing',
    icon: Stamp,
    image: '/images/service-texture.png',
    title: 'Texturing Services',
    shortTitle: 'Texturing',
    description:
      'Custom drywall textures to match existing designs or create new ones. From knockdown to orange peel, we master every texture.',
    heroSubtitle: 'Custom Drywall Texturing & Texture Matching in Anaheim',
    longDescription: [
      'The right texture can transform ordinary walls into design statements. At Adams Interiors Inc., our texturing artisans bring decades of experience in creating and matching drywall textures that enhance the beauty and character of any space.',
      'We offer a complete range of texture applications including knockdown, orange peel, skip trowel, smooth, swirl, comb, and custom patterns. Whether you need to match existing textures in a renovation or want to add visual interest to new construction, we deliver consistent, beautiful results.',
      'Texture matching is an art that requires precise technique and deep experience. Our team can replicate virtually any texture pattern, ensuring seamless integration with your existing walls. This is especially critical for repair work and additions where consistency matters.',
    ],
    features: [
      { icon: Stamp, title: 'All Texture Types', desc: 'Knockdown, orange peel, skip trowel, smooth, swirl, comb, sand, and custom patterns.' },
      { icon: Award, title: 'Texture Matching', desc: 'Expert replication of any existing texture for seamless additions and repairs.' },
      { icon: CheckCircle, title: 'Consistent Application', desc: 'Uniform texture across entire surfaces — no patches, streaks, or inconsistencies.' },
      { icon: Users, title: 'Custom Patterns', desc: 'We can create unique texture patterns to match your design vision.' },
      { icon: Clock, title: 'Efficient Process', desc: 'Professional spray and hand-application techniques for fast, beautiful results.' },
      { icon: Shield, title: 'Proper Prep Work', desc: 'Thorough surface preparation ensures texture adheres properly and lasts for decades.' },
    ],
    process: [
      { step: 1, title: 'Consultation', desc: 'We discuss texture options, show samples, and help you select the perfect finish for your space.' },
      { step: 2, title: 'Surface Preparation', desc: 'We prime and prep surfaces, ensuring proper adhesion and a flawless final result.' },
      { step: 3, title: 'Sample Application', desc: 'We apply a sample area for your approval before proceeding with the full application.' },
      { step: 4, title: 'Professional Application', desc: 'Our skilled team applies your chosen texture using professional techniques and equipment.' },
      { step: 5, title: 'Quality Check', desc: 'We inspect the finish for consistency, make any needed touch-ups, and prep for paint.' },
    ],
    faq: [
      { question: 'What is the most popular drywall texture?', answer: 'Knockdown texture is the most popular choice in Southern California. It provides a subtle, elegant pattern that hides imperfections while being easy to clean and maintain. Orange peel is the second most popular for a lighter texture.' },
      { question: 'Can you texture over existing walls?', answer: 'Yes, in most cases we can apply new texture over existing walls. We first assess the condition of the existing surface, make any needed repairs, and apply proper primer before texturing. This is a great way to update a room without full replacement.' },
      { question: 'Can you remove existing texture?', answer: 'Yes, we can remove popcorn ceilings, heavy textures, and other existing finishes. We use professional techniques to skim-coat or remove texture, creating a smooth surface for a new finish. Pre-1980 popcorn ceilings are tested for asbestos first.' },
      { question: 'How long does texturing take?', answer: 'A typical room (12×12) takes 1-2 days for texturing plus drying time. The texture needs 24 hours to cure before painting. We provide accurate timelines during your free consultation.' },
      { question: 'Do you offer smooth wall finishes?', answer: 'Yes! We offer Level 4 and Level 5 smooth finishes. Level 5 is the premium option — it provides a completely uniform surface that looks flawless even under critical lighting. It\'s the gold standard for modern interiors.' },
    ],
    seoTitle: 'Drywall Texturing Services Anaheim | Knockdown, Orange Peel & More',
    seoDescription: 'Professional drywall texturing in Anaheim — knockdown, orange peel, skip trowel, smooth & custom textures. Expert texture matching. Free estimates. Call (714) 630-3037.',
    relatedServices: ['drywall-installation', 'drywall-repair', 'painting'],
  },
  {
    slug: 'painting',
    icon: Paintbrush,
    image: '/images/service-painting.png',
    title: 'Painting Services',
    shortTitle: 'Painting',
    description:
      'Professional painting to complement our drywall work. Perfect color matching, precise cutting, and flawless finishes.',
    heroSubtitle: 'Professional Interior & Exterior Painting in Anaheim',
    longDescription: [
      'Complete your project with professional painting services from Adams Interiors Inc. Our painting team specializes in interior and exterior painting that perfectly complements our drywall and construction work, giving you a single-source solution for your entire project.',
      'We use premium paints from Sherwin-Williams, Benjamin Moore, and other top brands to deliver beautiful, long-lasting results. Our painters are skilled in precise cutting, smooth rolling, and spray application for any surface type or condition.',
      'From a single accent wall to a complete interior repaint, we approach every project with the same attention to detail. We protect your furnishings, maintain clean work areas, and deliver a flawless finish that transforms your space.',
    ],
    features: [
      { icon: Paintbrush, title: 'Premium Paints', desc: 'We use Sherwin-Williams, Benjamin Moore, and other premium brands for lasting beauty.' },
      { icon: Award, title: 'Color Consultation', desc: 'Free color consultation to help you select the perfect palette for your space.' },
      { icon: CheckCircle, title: 'Precise Cutting', desc: 'Crisp, clean lines at ceilings, trim, and corners — the mark of true professionals.' },
      { icon: Shield, title: 'Surface Prep', desc: 'Thorough preparation including patching, sanding, and priming for perfect adhesion.' },
      { icon: Users, title: 'Interior & Exterior', desc: 'Complete painting services for both interior walls and exterior facades.' },
      { icon: Clock, title: 'Minimal Disruption', desc: 'Efficient scheduling and clean work practices to minimize impact on your daily routine.' },
    ],
    process: [
      { step: 1, title: 'Color Consultation', desc: 'We help you select colors and finishes, providing samples and expert recommendations.' },
      { step: 2, title: 'Surface Preparation', desc: 'We patch imperfections, sand surfaces, and apply primer for optimal paint adhesion.' },
      { step: 3, title: 'Protection', desc: 'We carefully mask and cover all surfaces, furniture, and fixtures to prevent overspray.' },
      { step: 4, title: 'Professional Painting', desc: 'Our team applies paint with precision techniques for a smooth, even, lasting finish.' },
      { step: 5, title: 'Inspection & Cleanup', desc: 'We perform a quality walkthrough, touch up any imperfections, and remove all protection.' },
    ],
    faq: [
      { question: 'What brands of paint do you use?', answer: 'We primarily use Sherwin-Williams and Benjamin Moore premium paints. We can also work with specific brands if requested. We recommend premium lines for their superior coverage, durability, and color retention.' },
      { question: 'How many coats of paint do you apply?', answer: 'We typically apply two coats of paint over properly primed surfaces. In some cases, a third coat may be needed for dark colors or significant color changes. We never cut corners on coverage.' },
      { question: 'Do you provide color consultation?', answer: 'Yes! We offer free color consultation with every painting project. We can provide paint samples, color swatches, and expert recommendations based on your space, lighting, and style preferences.' },
      { question: 'Can you match existing paint colors?', answer: 'Absolutely. We can color-match any existing paint using professional color-matching technology. Whether you need to touch up a single wall or extend an existing color scheme, we ensure a perfect match.' },
      { question: 'How long does paint take to dry?', answer: 'Most interior latex paints are dry to the touch within 1-2 hours and ready for a second coat in 4-6 hours. Full curing takes about 2-4 weeks. We provide specific guidance based on the products used and conditions.' },
    ],
    seoTitle: 'Professional Painting Services Anaheim | Interior & Exterior',
    seoDescription: 'Professional interior and exterior painting in Anaheim, CA. Premium paints, color consultation, precise finishes. Residential & commercial. Free estimates. Call (714) 630-3037.',
    relatedServices: ['drywall-installation', 'interior-construction', 'texturing'],
  },
];

export function getServiceBySlug(slug: string): ServiceData | undefined {
  return services.find((s) => s.slug === slug);
}

export const serviceSlugs = services.map((s) => s.slug);
