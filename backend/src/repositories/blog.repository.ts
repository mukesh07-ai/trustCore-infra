import { prisma, isDbConnected } from '../config/db';

export interface BlogPostData {
  id: string;
  slug: string;
  title: string;
  content: string;
  coverImage: string;
  excerpt: string;
  category: 'buying-guide' | 'market-update' | 'trends';
  readTime: string;
  author: string;
  date: string;
  metaTitle?: string;
  metaDescription?: string;
  createdAt: string;
  updatedAt: string;
}

const seedBlogs: BlogPostData[] = [
  {
    id: "1",
    slug: "guide-to-buying-flat-noida-sector-18",
    title: "Guide to Buying a Flat in Noida Sector 18: 2025 Edition",
    excerpt: "Discover critical check points, RERA regulations, top developer zones, and pricing forecasts for investing in residential properties in Noida Sector 18.",
    content: `
      Noida Sector 18 has long been regarded as the commercial powerhouse of Noida, but recent developments in adjacent sectors have made it a hotbed for luxury residential investments. As we look at the 2025 landscape, buying a flat in this corridor requires a balanced approach between identifying prime projects and understanding regulatory compliance.

      ### 1. Why Noida Sector 18 is a Prime Choice
      Sector 18 is central, has exceptional metro connectivity, houses major retail hubs (like Wave Mall, DLF Mall of India, and Great India Place), and acts as a commercial cluster. Nearby residential sectors like Sectors 15A, 16, 27, 28, and Noida Extension offer highly structured premium residential flats.

      ### 2. Understanding RERA Compliance in Uttar Pradesh (UPRERA)
      When purchasing a flat, the most critical parameter is the project's RERA verification status. Under UPRERA regulations, developers must:
      - Register any project exceeding 500 square meters or 8 apartments.
      - Keep 70% of buyer payments in a dedicated escrow account.
      - Adhere to strict timeline completions or pay interest penalties to buyers.

      At TrustCore Infra, we only represent RERA-registered properties from leading developers like Gaur Group, Bhutani, Nirala, and M3M.

      ### 3. Key Financial Planning for 2025
      Property prices in the premium residential category range from ₹9,000 to ₹18,000 per sq. ft. depending on the exact project and sub-sector. Remember to compute additional costs:
      - Stamp Duty: 7% in Uttar Pradesh.
      - Registration Charges: 1% of the property value.
      - Goods and Services Tax (GST): 5% for under-construction luxury units (0% for Ready-to-Move apartments with Completion Certificates).

      ### 4. Conclusion
      Investing in Noida Sector 18 and surrounding sectors in 2025 offers tremendous value appreciation. Working with an authorized, local property consultant like TrustCore Infra ensures clear titles and optimal deal negotiation.
    `.trim(),
    coverImage: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1200&auto=format&fit=crop",
    category: "buying-guide",
    readTime: "5 min read",
    author: "Mukesh Vishwas",
    date: "May 10, 2025",
    metaTitle: "Flat Buying Guide Noida Sector 18 | Real Estate Advice Noida",
    metaDescription: "Read the comprehensive 2025 guide for buying flats in Noida Sector 18. Learn about UPRERA compliance, stamp duty rates, and prime developer areas.",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "2",
    slug: "gaur-vs-m3m-best-noida-developer",
    title: "Gaur vs M3M: Which Developer is Right for You in Noida?",
    excerpt: "An in-depth comparative study between Gaur Group and M3M India, examining their construction quality, delivery timelines, project focuses, and Noida footprints.",
    content: `
      If you are shopping for premium real estate in Noida, you will inevitably compare projects from **Gaur Group** and **M3M India**. Both developers command huge authority, but they serve different buyers and present unique styles. Let's break down their differences.

      ### 1. Gaur Group: The Legacy Builder of NCR
      Established in 1995, Gaur Group (Gaursons) is synonymous with township development, massive residential colonies, and value engineering.
      - **Focus**: Large-scale residential townships (like Gaur City in Greater Noida West) and high-street shopping complexes (Gaur City Centre).
      - **Construction Aesthetic**: Functional, clean, structural, family-friendly spaces with large open community green parks.
      - **Value Proposition**: Mid-to-high segments offering high utility, timely delivery records, and excellent resale potential.

      ### 2. M3M India: The Luxury Designer
      Originating from Gurgaon, M3M India entered the Noida market to establish high-end, signature luxury statements.
      - **Focus**: Ultra-luxury residential sky villas, European high-street shopping plazas (M3M Broadway), and integrated corporate suites.
      - **Construction Aesthetic**: Avant-garde architectures, glazed facade towers, double-height lobby entry points, and high-end lifestyle clubhouses.
      - **Value Proposition**: Premium elite living corridors, high rental-yield commercial spots, and aspirational brand luxury.

      ### 3. Head-to-Head Comparison
      - **Budget**: Gaur projects are generally more accessible (starting ₹45L to ₹1.5Cr+), whereas M3M positions at the premium tier (starting ₹90L to ₹5Cr+).
      - **Execution Style**: Gaur Group has a legacy track record of executing giant townships, while M3M focuses on boutique designer hubs.
      - **Noida Footprints**: Gaur dominates Noida Extension and Yamuna Expressway. M3M is aggressively building luxury commercial/residential corridors along Sector 18 and Noida Expressway.

      ### 4. Verdict
      - Select **Gaur Group** if you are looking for reliable family townships, immediate move-in options, and high value-for-money metrics.
      - Select **M3M India** if you seek luxury brand lifestyles, high-profile corporate suites, and premium high-street commercial positions.
    `.trim(),
    coverImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop",
    category: "trends",
    readTime: "6 min read",
    author: "TrustCore Team",
    date: "June 2, 2025",
    metaTitle: "Gaur vs M3M Noida Properties Comparison | TrustCore Infra",
    metaDescription: "Comparing Gaur Group and M3M India projects in Noida. Analysis of prices, construction quality, locations, and return on investment (ROI).",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "3",
    slug: "what-is-rera-and-why-it-matters-up",
    title: "What is RERA and Why It Matters When Buying Property in UP",
    excerpt: "Everything you need to know about the Real Estate Regulation Act (RERA) in Uttar Pradesh. Learn how to verify RERA numbers and protect your investment.",
    content: `
      Purchasing a home or a commercial office is a massive financial milestone. Prior to 2016, buyers had little protection against project delays or developer default. The introduction of the Real Estate (Regulation and Development) Act, 2016 (RERA) completely revolutionized the Indian property market, especially in Uttar Pradesh (UPRERA). Here is why RERA is your shield.

      ### 1. What is RERA?
      RERA is a government body established in each state to regulate the real estate industry, ensure fair trade practices, resolve dispute cases quickly, and protect consumer interests.

      ### 2. Why RERA is Mandatory for Buyers
      - **No Project Delay Escapes**: Developers must state concrete completion dates. If they fail to deliver, they must pay interest to the buyer for every month of delay.
      - **Escrow Guard**: Developers must deposit 70% of project collections into a separate bank account to be used strictly for that project's construction, preventing funds diversion.
      - **Carpet Area Clarity**: Developers must price properties based on 'Carpet Area' (actual usable floor space) rather than the ambiguous 'Super Area' (which includes lobby/stairs).
      - **Structural Warranty**: If any structural defect is found within 5 years of possession, the developer must repair it for free within 30 days.

      ### 3. How to Verify a UPRERA Number
      Before writing any cheque:
      1. Visit the official UPRERA website: \`up-rera.in\`.
      2. Enter the project name or registration number.
      3. Verify the construction schedule, approved building layouts, layout maps, and litigations list.

      At TrustCore Infra, we mandate RERA checks for all properties we represent.
    `.trim(),
    coverImage: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?q=80&w=1200&auto=format&fit=crop",
    category: "market-update",
    readTime: "4 min read",
    author: "Mukesh Vishwas",
    date: "June 14, 2025",
    metaTitle: "UPRERA Property Verification Guide Noida | TrustCore Infra",
    metaDescription: "Understand the UPRERA guidelines before buying a property in Noida. Learn about carpet area definition, escrow protections, and defect liability.",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

export async function getAllBlogs(category?: string): Promise<BlogPostData[]> {
  if (isDbConnected) {
    try {
      const dbBlogs = await prisma.blogPost.findMany();
      if (dbBlogs.length > 0) {
        const mapped = dbBlogs.map(b => ({
          id: b.id.toString(),
          slug: b.slug,
          title: b.title,
          content: b.content,
          coverImage: b.coverImage,
          excerpt: b.excerpt,
          category: b.category as any,
          readTime: b.readTime,
          author: b.author,
          date: b.date,
          metaTitle: b.metaTitle || undefined,
          metaDescription: b.metaDescription || undefined,
          createdAt: b.createdAt.toISOString(),
          updatedAt: b.updatedAt.toISOString()
        }));

        if (category) {
          return mapped.filter(b => b.category === category);
        }
        return mapped;
      }
    } catch (error) {
      console.error('Error fetching blogs from DB, falling back to seed data:', error);
    }
  }

  if (category) {
    return seedBlogs.filter(b => b.category === category);
  }
  return seedBlogs;
}

export async function getBlogBySlug(slug: string): Promise<BlogPostData | null> {
  if (isDbConnected) {
    try {
      const b = await prisma.blogPost.findUnique({ where: { slug } });
      if (b) {
        return {
          id: b.id.toString(),
          slug: b.slug,
          title: b.title,
          content: b.content,
          coverImage: b.coverImage,
          excerpt: b.excerpt,
          category: b.category as any,
          readTime: b.readTime,
          author: b.author,
          date: b.date,
          metaTitle: b.metaTitle || undefined,
          metaDescription: b.metaDescription || undefined,
          createdAt: b.createdAt.toISOString(),
          updatedAt: b.updatedAt.toISOString()
        };
      }
    } catch (error) {
      console.error(`Error fetching blog by slug ${slug} from DB:`, error);
    }
  }

  return seedBlogs.find(b => b.slug === slug) || null;
}

export async function seedDbBlogs() {
  if (!isDbConnected) return;
  try {
    const count = await prisma.blogPost.count();
    if (count === 0) {
      for (const b of seedBlogs) {
        await prisma.blogPost.create({
          data: {
            slug: b.slug,
            title: b.title,
            content: b.content,
            coverImage: b.coverImage,
            excerpt: b.excerpt,
            category: b.category,
            readTime: b.readTime,
            author: b.author,
            date: b.date,
            metaTitle: b.metaTitle || null,
            metaDescription: b.metaDescription || null
          }
        });
      }
      console.log('🌱 Successfully seeded MySQL blogpost table with initial records.');
    }
  } catch (error) {
    console.error('Error seeding blog post table:', error);
  }
}
