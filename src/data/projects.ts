import { Project } from '@/types';

// Real Raytrix Energy installations only. Never add illustrative or sample projects here.
// Photos are added to `images` once they are processed into public/images/projects/<id>/.
export const projects: Project[] = [
  {
    id: 'dlf-phase-1-solar-pergola',
    title: '10 kW On-Grid Solar Pergola',
    area: 'DLF Phase 1, Gurugram',
    serviceArea: 'gurgaon',
    systemSize: '10 KW',
    systemType: 'on-grid',
    images: ['/images/projects/dlf-phase-1-solar-pergola/dlf-phase-1-solar-pergola-1.webp'],
    description:
      'A 10 kW solar pergola over the terrace: it powers the home and gives a shaded, usable space underneath. DHBVN net metering handled end to end.',
  },
  {
    id: 'jharoda-kalan-3x5kw',
    title: '3 × 5 kW On-Grid Systems on One Roof',
    area: 'Jharoda Kalan, Najafgarh, Delhi',
    serviceArea: 'delhi',
    systemSize: '15 KW (3 × 5 KW)',
    systemType: 'on-grid',
    images: ['/images/projects/jharoda-kalan-3x5kw/jharoda-kalan-3x5kw-1.webp'],
    description:
      'Three floors, each with its own electricity connection: three separate 5 kW systems on one shared roof, and each connection received its own subsidy. BSES Rajdhani net metering.',
  },
  {
    id: 'sangam-vihar-3kw',
    title: '3 kW On-Grid Home System',
    area: 'Sangam Vihar, South Delhi',
    serviceArea: 'delhi',
    systemSize: '3 KW',
    systemType: 'on-grid',
    images: ['/images/projects/sangam-vihar-3kw/sangam-vihar-3kw-1.webp'],
    description:
      'A 3 kW system on a raised frame 8.5–10 ft high, so the family can still use the roof underneath. Close to our Sangam Vihar office, with BSES Rajdhani net metering.',
  },
];
