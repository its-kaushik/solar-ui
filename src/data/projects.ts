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
      'An elevated solar pergola that powers the home and keeps the terrace usable underneath. DHBVN net metering handled end to end.',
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
      'One family, three electricity connections, three separate 5 kW systems on a shared roof — each connection received its own subsidy. BSES Rajdhani net metering.',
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
      'A rooftop system for a family home close to our Sangam Vihar office, with BSES Rajdhani net metering.',
  },
];
