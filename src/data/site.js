import services from './services.json';

export { services };

export const site = {
  name: 'SignAdz Studios',
  url: 'https://signadzstudios.com',
  phone: '+91 90190 86169',
  phoneHref: 'tel:+919019086169',
  whatsapp: 'https://wa.me/919019086169',
  email: 'signadzstudios@gmail.com',
  address: {
    line1: 'Innov8 Pranava Business Park, 7th Floor',
    locality: 'Kondapur',
    city: 'Hyderabad',
    region: 'Telangana',
    postal: '500084',
    country: 'IN',
  },
  hours: 'Mon–Sat, 10 AM–7 PM',
  founded: '2019',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Innov8+Pranava+Business+Park+Kondapur+Hyderabad',
  socials: {
    instagram: 'https://www.instagram.com/signadzstudios',
    linkedin: 'https://www.linkedin.com/company/signadz-studios/',
    facebook: 'https://www.facebook.com/signadzstudios',
  },
  // Contact form delivery. Set PUBLIC_FORM_ENDPOINT (e.g. a Web3Forms or Formspree URL) at build time.
  // Without it, the form hands the enquiry to WhatsApp so no lead is ever lost.
  formEndpoint: import.meta.env.PUBLIC_FORM_ENDPOINT || '',
  formAccessKey: import.meta.env.PUBLIC_FORM_ACCESS_KEY || '',
};

export const stats = [
  { value: 49, suffix: '+', label: 'brands grown' },
  { value: 2019, suffix: '', label: 'in business since', from: 2000 },
  { value: 90, suffix: '%', label: 'clients who stay' },
];

export const coreServices = services.filter((s) => s.group !== 'technology');

const B = 'https://mir-s3-cdn-cf.behance.net/project_modules/';

export const work = [
  {
    slug: 'karaari-in',
    client: 'KARAARI',
    title: 'KARAARI: 340% more online revenue in six months',
    card: 'KARAARI: 340% more online revenue',
    industry: 'Handcrafted jewellery · E-commerce',
    category: 'Campaign & Product Visuals',
    services: ['Meta Ads', 'Product photoshoots', 'Retouching', 'A+ content'],
    result: { value: 340, suffix: '%', label: 'increase in online revenue within 6 months' },
    summary: 'Product photoshoots, high-end retouching, premium A+ designs, ad shoots and digital campaign assets for a handcrafted jewellery brand.',
    did: [
      ['Product photoshoots', 'Style shots, collaborations and direction of photography.'],
      ['High-end retouching', 'Image editing and photo manipulation for every product.'],
      ['Premium A+ designs', 'Marketplace content, mockups, typography and illustrations.'],
      ['Ad shoots and videos', 'Promotional shoots, commercial ads, video editing and colour correction.'],
    ],
    images: ['1400_webp/221db5203900189.669fa8723ee03.jpg', '1400_webp/0c2750203900189.669fa896ec122.jpg', '1400_webp/79c647203900189.669fa896ec83a.jpg', '1400_webp/f02063203900189.669fa896ebbe8.jpg', '1400_webp/55f45d203900189.669fa876b8675.jpg', '1400_webp/159ea5203900189.669fa876b8bdb.jpg', '1400_webp/45729b203900189.669fa879ba564.jpg', '1400_webp/068aed203900189.669fa879b4baf.jpg', '1400_webp/866843203900189.669fa87ed8be7.jpg'].map((p) => B + p),
    featured: true,
  },
  {
    slug: 'tambulam',
    client: 'TAMBULAM',
    title: 'TAMBULAM: a new brand and 50K+ followers in three months',
    card: 'TAMBULAM: a new brand, 50K+ followers',
    industry: 'Agarbathies & dhoops · Brand launch',
    category: 'Branding & Identity',
    services: ['Branding', 'Design', 'Social media', 'Ads'],
    result: { value: 50, suffix: 'K+', label: 'followers within 3 months of launch' },
    summary: 'A complete brand identity and launch for an agarbathi and dhoop brand, from logo to social media and ads.',
    did: [
      ['Brand identity', 'Name treatment, logo, colours and packaging direction.'],
      ['Launch content', 'Social media content built for the launch.'],
      ['Paid social', 'Ads to grow the audience from day one.'],
    ],
    images: [],
    featured: true,
  },
  {
    slug: 'sis-dail-group',
    client: 'SIS DAIL GROUP',
    title: 'SIS DAIL GROUP: 2,400+ qualified leads at ₹85 each',
    card: 'SIS DAIL GROUP: 2,400+ qualified leads',
    industry: 'Marketing agency · Lead generation',
    category: 'Performance Marketing',
    services: ['Meta Ads', 'Lead generation'],
    result: { value: 2400, suffix: '+', label: 'qualified leads at ₹85 per lead' },
    summary: 'A Meta Ads lead generation system that delivered more than 2,400 qualified leads at ₹85 per lead.',
    did: [
      ['Audience architecture', 'Custom, lookalike and interest audiences built on intent.'],
      ['Creative testing', 'Several creative directions, rotated before fatigue set in.'],
      ['Weekly optimisation', 'Budgets and bids adjusted every week against cost per lead.'],
    ],
    quote: { text: "SignAdz didn't just run our ads — they built a proper growth system. Our revenue tripled in under six months and the results have held. That's what separates them from every other agency we've tried.", name: 'Ajay', role: 'Founder & CEO, SIS Dail Group' },
    images: [],
    featured: true,
  },
  {
    slug: 'haka-designer-studio',
    client: 'Haka Designer Studio',
    title: 'Haka Designer Studio: a brand identity in motion',
    card: 'Haka Designer Studio: brand identity',
    industry: 'Creative studio · Brand identity',
    category: 'Branding & Identity',
    services: ['Logo design', 'Brand identity', 'Business cards', 'Logo animation'],
    summary: 'A visual identity exploring logo design, business cards and logo animation for a distinctive creative brand.',
    did: [['Logo design', 'The visual identity direction for Haka Designer Studio.'], ['Visual applications', 'The identity extended into business cards and brand materials.'], ['Logo animation', 'A motion reveal of the brand.']],
    images: ['max_1200_webp/4c9be7231136665.68837c8546d13.jpg', 'max_1200_webp/21c6b0231136665.68837c85466c3.jpg'].map((p) => B + p),
  },
  {
    slug: 'arctic-fox-backpack-visual-campaign',
    client: 'Arctic Fox',
    title: 'Arctic Fox: backpack visual campaign',
    card: 'Arctic Fox: backpack visual campaign',
    industry: 'Bags & accessories · Campaign',
    category: 'Campaign & Product Visuals',
    services: ['Product visuals', 'Campaign design', 'Art direction'],
    summary: 'A product-focused visual campaign presenting Arctic Fox backpacks through bold compositions and lifestyle-led imagery.',
    did: [['Product storytelling', 'Visuals focused on product presentation and brand appeal.'], ['Campaign art direction', 'A bold, consistent look across every campaign asset.']],
    images: ['max_1200_webp/69dff8231134025.6883625cb3e18.jpg', 'max_1200_webp/6f30ad231134025.6883625cb2a26.jpg', 'max_1200_webp/3e3d66231134025.6883625cb345b.jpg'].map((p) => B + p),
  },
  {
    slug: 'snitch-campaign-designs',
    client: 'Snitch',
    title: 'Snitch: campaign designs',
    card: 'Snitch: fashion campaign designs',
    industry: 'Fashion · Campaign',
    category: 'Campaign & Product Visuals',
    services: ['Fashion campaigns', 'Campaign design', 'Visual direction'],
    summary: 'A fashion campaign design showcase featuring bold compositions and campaign-focused creative direction.',
    did: [['Campaign creatives', 'Fashion creatives and product-focused compositions.']],
    images: [B + '2800_webp/ef7231191221123.65c88f2db6948.jpg'],
  },
  {
    slug: 'himalaya-soap-packaging',
    client: 'Himalaya',
    title: 'Himalaya: soap packaging design',
    card: 'Himalaya: soap packaging',
    industry: 'Personal care · Packaging',
    category: 'Packaging & Product Design',
    services: ['Packaging design', 'Product design', 'Visual presentation'],
    summary: 'A product packaging showcase highlighting the presentation and visual design of Himalaya soap packaging.',
    did: [['Packaging design', 'Product visuals, colours and typography for the packaging range.']],
    images: [B + '2800_webp/c2369e188870761.65a781e6d7a29.jpg'],
  },
  {
    slug: 'myntra-branding',
    client: 'Myntra',
    title: 'Myntra: branding and fashion campaign visuals',
    card: 'Myntra: branding visuals',
    industry: 'Fashion e-commerce · Branding',
    category: 'Branding & Identity',
    services: ['Branding', 'Fashion campaigns', 'Visual design'],
    summary: 'Branding and fashion campaign visuals from the Myntra project presentation.',
    did: [['Campaign visuals', 'Branding and fashion campaign creatives.']],
    images: ['2800_webp/3c20c8147204035.62bddcf2dcfb8.jpg', '2800_webp/54b8ef147204035.62bddcf2de408.jpg', '2800_webp/4167ff147204035.62bddcf2dda54.jpg'].map((p) => B + p),
  },
  {
    slug: 'audio-branding',
    client: 'Audio Branding',
    title: 'Audio branding and visual identity',
    card: 'Audio branding and identity',
    industry: 'Brand identity · Audio',
    category: 'Branding & Identity',
    services: ['Audio branding', 'Brand identity', 'Creative design'],
    summary: 'A creative project exploring audio branding and its associated visual identity materials.',
    did: [['Identity system', 'Audio branding and the visual identity around it.']],
    images: ['2800_webp/08b05c147204837.62bde02012ded.jpg', '2800_webp/000e27147204837.62bde02013469.jpg'].map((p) => B + p),
  },
  {
    slug: 'andme-ovaboost',
    client: 'Andme',
    title: 'Andme OvaBoost: product and packaging design',
    card: 'Andme OvaBoost: packaging',
    industry: 'Wellness · Packaging',
    category: 'Packaging & Product Design',
    services: ['Product design', 'Packaging', 'Visual presentation'],
    summary: 'A product and packaging design presentation for the Andme OvaBoost range.',
    did: [['Packaging design', 'Product and packaging visuals for the OvaBoost range.']],
    images: ['max_1200_webp/036233184033939.654a7a0d45832.jpg', 'max_1200_webp/f1a10f184033939.654a7a0d44351.jpg', 'max_1200_webp/45c4eb184033939.654a7a0d46133.jpg', 'max_1200_webp/42a4ba184033939.654a7a0d44c6a.jpg'].map((p) => B + p),
  },
];

export const testimonials = [
  { text: "SignAdz didn't just run our ads — they built a proper growth system. Our revenue tripled in under six months and the results have held. That's what separates them from every other agency we've tried.", name: 'Ajay', role: 'Founder & CEO, SIS Dail Group' },
];

export const nav = [
  { href: '/services', label: 'Services' },
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Insights' },
  { href: '/contact', label: 'Contact' },
];
