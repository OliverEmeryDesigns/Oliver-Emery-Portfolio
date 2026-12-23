/**
 * Project portfolio data sourced directly from Portfolio 22.12.26.pdf.
 *
 * KeyShot videos (optional homepage stage media):
 * Drop exported .mp4 videos into `public/media/` matching `videoSrc` below.
 * Optional poster stills can be placed at `posterSrc`.
 */
export const projects = [
  {
    id: '01',
    slug: '01',
    path: '/projects/01',
    number: '01',
    category: 'Audio',
    title: 'Amazon Stack',
    subtitle: 'Smart Speaker — A Modular Smart Speaker',
    description:
      'Growing levels of electronic waste are driven by products that are difficult to repair. Amazon Stack addresses this through a modular architecture, guided diagnostics and user-replaceable components.',
    videoSrc: '/media/01-audio.mp4',
    posterSrc: '/media/01-audio.jpg',
    placeholder: 'speaker',
    summary: [
      { label: 'Focus', value: 'Modular Architecture & DFMA' },
      { label: 'Commercial', value: '£27.20 BOM · £80 Target RRP' },
      { label: 'Manufacture', value: '8 Injection Moulded Parts' },
      { label: 'Dimensions', value: '100.20 × 134.42 mm' },
    ],
    slides: [
      {
        src: '/portfolio/01-amazon-stack/slide-01.webp',
        label: 'Title & Context',
        alt: 'Amazon Stack Smart Speaker title page: A Modular Smart Speaker addressing electronic waste with a modular architecture, guided diagnostics and user-replaceable components.',
      },
      {
        src: '/portfolio/01-amazon-stack/slide-02.webp',
        label: 'Product Overview',
        alt: 'Amazon Stack Product Overview showing the outer shell, button module, acoustic diffusion plate, power and waveguide base, pogo pin modular connection, dedicated functions, fault detection, and guided replacement.',
      },
      {
        src: '/portfolio/01-amazon-stack/slide-03.webp',
        label: 'Initial Ideas',
        alt: 'Amazon Stack Initial Ideas sketch exploration of geometric forms highlighting modularity and an aperture in the outer shell.',
      },
      {
        src: '/portfolio/01-amazon-stack/slide-04.webp',
        label: 'Diagnostic App',
        alt: 'Amazon Stack Diagnostic App user interface flow, research insight showing 82% of users struggled to identify failed internal components, and user benefits.',
      },
      {
        src: '/portfolio/01-amazon-stack/slide-05.webp',
        label: 'Exploded View & DFMA',
        alt: 'Amazon Stack Exploded View and Design for Manufacture and Assembly detailing 8 injection moulded parts, draft angle, surface finish, snap-fit and alignment details, BOM £27.20, Target RRP £80, and overall dimensions 100.20 × 134.42 mm.',
      },
      {
        type: 'diagnostic-app',
        label: 'Interactive Diagnostic App',
        alt: 'Interactive Amazon Stack Diagnostic App prototype running inside an iPhone frame.',
      },
    ],
  },
  {
    id: '02',
    slug: '02',
    path: '/projects/02',
    number: '02',
    category: 'Healthcare',
    title: 'NOURIXA',
    subtitle: 'Enteral Feeding Pump — Solo Project',
    description:
      'A compact feeding pump designed to improve usability, reliability and manufacturing efficiency.',
    videoSrc: '/media/02-healthcare.mp4',
    posterSrc: '/media/02-healthcare.jpg',
    placeholder: 'nourika',
    summary: [
      { label: 'Project Type', value: 'Solo Project' },
      { label: 'Focus', value: 'User-Centred Design & DFM' },
      { label: 'Commercial', value: '£102.55 Mfg · £299.99 RRP' },
      { label: 'Key Spec', value: 'Dual-Use · PICAP + USB-C' },
    ],
    slides: [
      {
        src: '/portfolio/02-nourixa/slide-01.webp',
        label: 'Product Overview',
        alt: 'NOURIXA Enteral Feeding Pump title page: Solo Project overview, design process, individual project scope, and design for manufacture.',
      },
      {
        src: '/portfolio/02-nourixa/slide-02.webp',
        label: 'Research Trends',
        alt: 'NOURIXA Research Trends covering Noise, Discretion, Intuitive Controls, and Dual-Use hospital and home environments.',
      },
      {
        src: '/portfolio/02-nourixa/slide-03.webp',
        label: 'Story Board',
        alt: 'NOURIXA user Story Board illustrating daily setup and operation of the enteral feeding pump.',
      },
      {
        src: '/portfolio/02-nourixa/slide-04.webp',
        label: 'Development',
        alt: 'NOURIXA Development sketches and CAD exploration examining overall form and shell construction.',
      },
      {
        src: '/portfolio/02-nourixa/slide-05.webp',
        label: 'Key Features',
        alt: 'NOURIXA Key Features including stackable low-profile design, PICAP touchscreen and physical controls, antimicrobial polycarbonate additive, over-moulded rubberized buttons, USB-C charging, and £102.55 manufacturing cost / £299.99 RRP.',
      },
      {
        src: '/portfolio/02-nourixa/slide-06.webp',
        label: 'Technical Detail',
        alt: 'NOURIXA Technical Detail orthographic and isometric CAD wireframes showing internal component layout and hinged top enclosure.',
      },
    ],
  },
  {
    id: '03',
    slug: '03',
    path: '/projects/03',
    number: '03',
    category: 'Outdoor',
    title: 'Alpkit',
    subtitle: 'Sustainable Sleep Solutions — Air Pump & Mat · Group Design Sprint',
    description:
      'In collaboration with Alpkit, we redesigned a sleeping mat and air pump. The aim was to increase the functionality while improving the sustainability of the product by addressing a wide variety of problems.',
    videoSrc: '/media/03-outdoor.mp4',
    posterSrc: '/media/03-outdoor.jpg',
    placeholder: 'outdoor',
    summary: [
      { label: 'Project Type', value: 'Group Design Sprint' },
      { label: 'Focus', value: 'Circular Design & LCA' },
      { label: 'CO₂ Impact', value: '−30.45% Mat · −10% Pump' },
      { label: 'Key Spec', value: '100 × 45 × 45 mm · 20D Nylon + TPU' },
    ],
    slides: [
      {
        src: '/portfolio/03-alpkit/slide-01.webp',
        label: 'Title & Background',
        alt: 'Alpkit Sustainable Sleep Solutions — Air Pump & Mat Group Design Sprint title page with product renders and project background.',
      },
      {
        src: '/portfolio/03-alpkit/slide-02.webp',
        label: 'User Priorities',
        alt: 'Alpkit User Priorities and User Persona covering Recycled Materials, Circular Design, Multi Functioning, and Durability.',
      },
      {
        src: '/portfolio/03-alpkit/slide-03.webp',
        label: 'Story Board',
        alt: 'Alpkit Story Board illustrating ultra-light portability, valve access, handheld pump inflation, bag-to-pillow conversion, and modular Velcro mat linking.',
      },
      {
        src: '/portfolio/03-alpkit/slide-04.webp',
        label: 'Air Pump Improvements',
        alt: 'Alpkit Air Pump Improvements detailing water-resistant airflow separation, 100 × 45 × 45 mm dimensions, rubber vent seals, two-way airflow, and injection moulded ABS shell.',
      },
      {
        src: '/portfolio/03-alpkit/slide-05.webp',
        label: 'Technical Detail',
        alt: 'Alpkit Technical Detail exploded CAD assembly of top vent, waterproof cap, main body, bottom vent, Type C cover, power button, and 10% CO2 reduction (2176.42 g).',
      },
      {
        src: '/portfolio/03-alpkit/slide-06.webp',
        label: 'Sleeping Mat Improvements',
        alt: 'Alpkit Sleeping Mat Improvements detailing pillow bag, Velcro modular linking, 20D Nylon + 0.07 mm TPU insulation, magnet pump attachment, and 30.45% CO2 reduction (3649.77 g).',
      },
    ],
  },
];

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug);
}
