import { Product } from '../types';

export const APPROVED_PRODUCTS: Product[] = [
  // Portable Series
  {
    id: 'thia',
    name: 'Thia',
    category: 'Portable Series',
    tagline: 'Small Hand-Held Solar Generator',
    description: 'Compact hand-held solar power unit engineered for essential handheld devices, light portable power, emergency backup, and remote field work.',
    capabilities: [
      'Small hand-held solar generator',
      'Best for light portable power',
      'Remote locations',
      'Emergency backup'
    ],
    bestFor: 'Light portable power & emergency backup in remote locations',
    idealApplications: ['Camping', 'Handheld Devices', 'Emergency Backup', 'Remote Locations']
  },
  {
    id: 'cleo',
    name: 'Cleo',
    category: 'Portable Series',
    tagline: 'Portable Lithium Solar Generator',
    description: 'Versatile lithium solar generator for dependable home power backup, outdoor camping adventures, and off-grid remote applications.',
    capabilities: [
      'Portable lithium solar generator',
      'Home backup',
      'Camping',
      'Outdoor use',
      'Remote locations'
    ],
    bestFor: 'Home backup, outdoor camping & general remote power',
    idealApplications: ['Home Backup', 'Camping', 'Outdoor Use', 'Remote Locations']
  },
  {
    id: 'minotaur',
    name: 'Minotaur',
    category: 'Portable Series',
    tagline: 'High-Output Portable Power Station',
    description: 'Heavy-duty portable power station designed to run high-powered tools, machinery, heavy equipment, and rugged off-grid worksites.',
    capabilities: [
      'Portable power station',
      'High-powered tools',
      'Equipment',
      'Off-grid work'
    ],
    bestFor: 'High-powered tools, equipment & off-grid job sites',
    idealApplications: ['High-powered Tools', 'Equipment', 'Off-grid Work', 'Construction']
  },
  {
    id: 'ares',
    name: 'Ares',
    category: 'Portable Series',
    tagline: 'Portable Lithium Solar Generator',
    description: 'High-performance lithium solar generator built for robust home backup, outdoor camping, emergency power resilience, and EV recovery support.',
    capabilities: [
      'Portable lithium solar generator',
      'Home backup',
      'Camping',
      'Emergency power',
      'EV recovery'
    ],
    bestFor: 'Emergency home backup, EV recovery & active camping',
    idealApplications: ['Home Backup', 'Camping', 'Emergency Power', 'EV Recovery']
  },
  {
    id: 'helios-5',
    name: 'Helios 5',
    category: 'Portable Series',
    tagline: 'Large Portable Solar Generator',
    description: 'Industrial-grade large portable solar generator serving homes, remote site offices, mining operations, emergency services, and field telemetry.',
    capabilities: [
      'Large portable solar generator',
      'Homes',
      'Site offices',
      'Mining',
      'Emergency services',
      'Industrial field work',
      'Remote monitoring'
    ],
    bestFor: 'Large homes, site offices, mining & industrial field operations',
    idealApplications: ['Homes', 'Site Offices', 'Mining', 'Emergency Services', 'Industrial Field Work', 'Remote Monitoring']
  },

  // Residential & Commercial
  {
    id: 'thor',
    name: 'Thor',
    category: 'Residential & Commercial',
    tagline: 'All-In-One Hybrid Solar System',
    description: 'Flagship all-in-one hybrid solar energy system with expandable energy storage for residential, commercial, office, hotel, factory, and mining backup.',
    capabilities: [
      'All-in-one hybrid solar system',
      'Residential',
      'Commercial',
      'Offices',
      'Hotels',
      'Factories',
      'Malls',
      'Mining',
      'Backup power',
      'Expandable energy storage'
    ],
    bestFor: 'Residential & commercial properties needing expandable hybrid backup',
    idealApplications: ['Residential', 'Commercial', 'Offices', 'Hotels', 'Factories', 'Malls', 'Mining', 'Backup Power']
  },
  {
    id: 'hyperion',
    name: 'Hyperion',
    category: 'Residential & Commercial',
    tagline: 'Scalable Commercial Energy Storage System',
    description: 'Enterprise-grade scalable energy storage system designed for commercial facilities, industrial plants, microgrids, UPS backup, and large facilities.',
    capabilities: [
      'Scalable energy storage system',
      'Commercial',
      'Industrial',
      'UPS backup',
      'Microgrids',
      'Large facilities',
      'Expandable battery storage'
    ],
    bestFor: 'Commercial & industrial facility UPS backup & microgrids',
    idealApplications: ['Commercial', 'Industrial', 'UPS Backup', 'Microgrids', 'Large Facilities']
  },
  {
    id: 'titan',
    name: 'Titan',
    category: 'Residential & Commercial',
    tagline: 'Residential & Commercial Energy Storage',
    description: 'Sleek, high-efficiency grid-connected energy storage system providing continuous backup for homes and commercial offices.',
    capabilities: [
      'Residential & commercial energy storage',
      'Home backup',
      'Office backup',
      'Grid-connected applications'
    ],
    bestFor: 'Home & office grid-connected energy storage',
    idealApplications: ['Home Backup', 'Office Backup', 'Grid-Connected Applications']
  },
  {
    id: 'apollo',
    name: 'Apollo',
    category: 'Residential & Commercial',
    tagline: 'Three-Phase Hybrid Energy System',
    description: 'Heavy-duty three-phase hybrid energy system with remote monitoring for commercial, industrial, and large facility high-capacity backup.',
    capabilities: [
      'Three-phase hybrid energy system',
      'Commercial',
      'Industrial',
      'Large facilities',
      'High-capacity backup',
      'Remote monitoring'
    ],
    bestFor: 'Commercial & industrial sites requiring high-capacity 3-phase power',
    idealApplications: ['Commercial', 'Industrial', 'Large Facilities', 'High-Capacity Backup', 'Remote Monitoring']
  }
];

export function getProductByName(name: string): Product | undefined {
  if (!name) return undefined;
  const lower = name.trim().toLowerCase();
  return APPROVED_PRODUCTS.find(p => p.name.toLowerCase() === lower || lower.includes(p.name.toLowerCase()));
}
