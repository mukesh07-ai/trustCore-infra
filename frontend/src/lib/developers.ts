export interface DeveloperBrand {
  id: string;
  name: 'Gaur' | 'Bhutani' | 'Nirala' | 'M3M';
  fullName: string;
  logoText: string; // Used in place of image logos
  established: string;
  projectsCount: number;
  description: string;
  tagline: string;
}

export const mockDevelopers: DeveloperBrand[] = [
  {
    id: "gaur",
    name: "Gaur",
    fullName: "Gaur Group (Gaursons)",
    logoText: "GAUR",
    established: "1995",
    projectsCount: 65,
    tagline: "Building townships, shaping NCR futures.",
    description: "Gaursons India, founded in 1995, is an architectural legacy in NCR. The builder is renowned for its large-scale residential townships (like Gaur City in Noida Extension) and massive commercial high-streets that foster high customer density."
  },
  {
    id: "bhutani",
    name: "Bhutani",
    fullName: "Bhutani Infra",
    logoText: "BHUTANI",
    established: "1996",
    projectsCount: 22,
    tagline: "Redefining commercial scale and rental yields.",
    description: "Bhutani Infra has sculpted Noida's commercial skyline for over two decades. Projects like Alphathum, Cyberthum, and Astrathum set industry standards in office spaces, mixed-use retail plazas, and elite corporate parks."
  },
  {
    id: "nirala",
    name: "Nirala",
    fullName: "Nirala World",
    logoText: "NIRALA",
    established: "1998",
    projectsCount: 15,
    tagline: "Premium residential spaces made accessible.",
    description: "Nirala World delivers lifestyle housing to families in Noida and Greater Noida. Known for spacious layouts, ventilation, rich open gardens, and timely handovers, Nirala has become a household name in residential real estate."
  },
  {
    id: "m3m",
    name: "M3M",
    fullName: "M3M India",
    logoText: "M3M",
    established: "2010",
    projectsCount: 45,
    tagline: "Ultra-luxury designer statements of the next era.",
    description: "M3M India is synonymous with grandeur and high-profile developments. Bringing boutique luxury aesthetics from Gurgaon to Noida, M3M designs projects featuring glazed tower residences and European-styled retail high-streets."
  }
];
