export interface Testimonial {
  id: string;
  rating: number;
  quote: string;
  author: string;
  project: string;
  date: string;
}

export const mockTestimonials: Testimonial[] = [
  {
    id: "1",
    rating: 5,
    quote: "TrustCore Infra helped us secure a retail shop at Gaur City Centre. The transaction was completely transparent, and their team handled all the legal checks with UPRERA directly.",
    author: "Rakesh K. Sharma",
    project: "Gaur City Centre",
    date: "March 2025"
  },
  {
    id: "2",
    rating: 5,
    quote: "Their guidance was instrumental in choosing our 3BHK flat in Nirala Estate. They provided free site visits within 24 hours of our request and negotiated the best price. Zero brokerage made it even better!",
    author: "Sneha & Amit Verma",
    project: "Nirala Estate Phase 2",
    date: "April 2025"
  },
  {
    id: "3",
    rating: 5,
    quote: "Investing in commercial real estate is risky, but the consulting team at TrustCore made it smooth. We bought office space at Bhutani Astrathum and are highly satisfied with the expected rental returns.",
    author: "Vikram Malhotra, CEO Malhotra Corp",
    project: "Bhutani Astrathum",
    date: "January 2025"
  },
  {
    id: "4",
    rating: 5,
    quote: "Very professional team. They showed us multiple commercial options in Noida Sector 18 and helped us understand the location advantages of M3M Broadway. Highly recommended for premium properties.",
    author: "Anjali Goel",
    project: "M3M Broadway",
    date: "February 2025"
  },
  {
    id: "5",
    rating: 5,
    quote: "We were looking for a ready-to-move-in flat in Noida Extension. TrustCore's local broker team suggested Nirala Estate and organized a walkthrough immediately. Honest advice throughout the deal.",
    author: "Sanjay Singhal",
    project: "Nirala Estate Phase 2",
    date: "May 2025"
  },
  {
    id: "6",
    rating: 5,
    quote: "Excellent post-sales support! They helped us follow up with Gaur's CRM for documentation and registration. TrustCore Infra is indeed a reliable real estate partner in Noida.",
    author: "Dr. Preeti Handa",
    project: "Gaur City Centre",
    date: "June 2025"
  }
];
