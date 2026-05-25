import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

type CollegeSeed = {
  name: string;
  city: string;
  state: string;
  type: "public" | "private";
  establishedYear: number;
  website: string;
  description: string;
  rating: number;
  totalReviews: number;
  avgFees: number;
  avgPackage: number;
  highestPackage: number;
  placementPercent: number;
  courses: { name: string; duration: number; fees: number; seats: number }[];
  recruiters: string[];
};

const colleges: CollegeSeed[] = [
  // ----- IITs (public, engineering) -----
  { name: "IIT Bombay", city: "Mumbai", state: "Maharashtra", type: "public", establishedYear: 1958, website: "https://www.iitb.ac.in", description: "Premier engineering and research institute, consistently ranked among India's top.", rating: 4.8, totalReviews: 1240, avgFees: 250000, avgPackage: 23.5, highestPackage: 210, placementPercent: 95, courses: [{ name: "B.Tech Computer Science", duration: 4, fees: 250000, seats: 120 }, { name: "B.Tech Electrical", duration: 4, fees: 250000, seats: 110 }, { name: "M.Tech CSE", duration: 2, fees: 80000, seats: 60 }], recruiters: ["Google", "Microsoft", "Goldman Sachs", "Uber", "Adobe"] },
  { name: "IIT Delhi", city: "New Delhi", state: "Delhi", type: "public", establishedYear: 1961, website: "https://home.iitd.ac.in", description: "Top-ranked IIT in North India known for engineering and computer science.", rating: 4.7, totalReviews: 1180, avgFees: 240000, avgPackage: 22.0, highestPackage: 180, placementPercent: 94, courses: [{ name: "B.Tech CSE", duration: 4, fees: 240000, seats: 130 }, { name: "B.Tech Mechanical", duration: 4, fees: 240000, seats: 110 }], recruiters: ["Google", "Apple", "Microsoft", "Amazon", "JP Morgan"] },
  { name: "IIT Madras", city: "Chennai", state: "Tamil Nadu", type: "public", establishedYear: 1959, website: "https://www.iitm.ac.in", description: "Ranked #1 engineering institute in NIRF rankings multiple years.", rating: 4.8, totalReviews: 1320, avgFees: 230000, avgPackage: 21.5, highestPackage: 195, placementPercent: 96, courses: [{ name: "B.Tech CSE", duration: 4, fees: 230000, seats: 120 }, { name: "Dual Degree", duration: 5, fees: 230000, seats: 80 }], recruiters: ["Google", "Qualcomm", "Texas Instruments", "Microsoft", "Flipkart"] },
  { name: "IIT Kanpur", city: "Kanpur", state: "Uttar Pradesh", type: "public", establishedYear: 1959, website: "https://www.iitk.ac.in", description: "Renowned for computer science and aerospace engineering.", rating: 4.7, totalReviews: 980, avgFees: 220000, avgPackage: 20.8, highestPackage: 170, placementPercent: 93, courses: [{ name: "B.Tech CSE", duration: 4, fees: 220000, seats: 100 }, { name: "B.Tech Aerospace", duration: 4, fees: 220000, seats: 50 }], recruiters: ["Google", "Microsoft", "Amazon", "Boeing"] },
  { name: "IIT Kharagpur", city: "Kharagpur", state: "West Bengal", type: "public", establishedYear: 1951, website: "https://www.iitkgp.ac.in", description: "Oldest IIT with the largest campus and broad course offerings.", rating: 4.6, totalReviews: 1100, avgFees: 220000, avgPackage: 18.5, highestPackage: 160, placementPercent: 91, courses: [{ name: "B.Tech CSE", duration: 4, fees: 220000, seats: 120 }, { name: "B.Tech Civil", duration: 4, fees: 220000, seats: 100 }], recruiters: ["Microsoft", "Google", "Goldman Sachs", "Tata"] },
  { name: "IIT Roorkee", city: "Roorkee", state: "Uttarakhand", type: "public", establishedYear: 1847, website: "https://www.iitr.ac.in", description: "One of the oldest technical institutions in Asia.", rating: 4.6, totalReviews: 870, avgFees: 215000, avgPackage: 17.2, highestPackage: 140, placementPercent: 90, courses: [{ name: "B.Tech CSE", duration: 4, fees: 215000, seats: 100 }, { name: "B.Tech Civil", duration: 4, fees: 215000, seats: 110 }], recruiters: ["Microsoft", "Amazon", "L&T", "Samsung"] },
  { name: "IIT Guwahati", city: "Guwahati", state: "Assam", type: "public", establishedYear: 1994, website: "https://www.iitg.ac.in", description: "Premier IIT in North-East India.", rating: 4.5, totalReviews: 690, avgFees: 220000, avgPackage: 16.5, highestPackage: 135, placementPercent: 88, courses: [{ name: "B.Tech CSE", duration: 4, fees: 220000, seats: 90 }], recruiters: ["Microsoft", "Amazon", "Flipkart"] },
  { name: "IIT Hyderabad", city: "Hyderabad", state: "Telangana", type: "public", establishedYear: 2008, website: "https://www.iith.ac.in", description: "Newer IIT with strong research focus and AI/ML programs.", rating: 4.5, totalReviews: 540, avgFees: 225000, avgPackage: 18.0, highestPackage: 150, placementPercent: 92, courses: [{ name: "B.Tech AI", duration: 4, fees: 225000, seats: 60 }, { name: "B.Tech CSE", duration: 4, fees: 225000, seats: 100 }], recruiters: ["Google", "Amazon", "Microsoft", "Adobe"] },

  // ----- NITs -----
  { name: "NIT Trichy", city: "Tiruchirappalli", state: "Tamil Nadu", type: "public", establishedYear: 1964, website: "https://www.nitt.edu", description: "Top-ranked NIT with strong engineering programs.", rating: 4.5, totalReviews: 820, avgFees: 150000, avgPackage: 14.5, highestPackage: 95, placementPercent: 89, courses: [{ name: "B.Tech CSE", duration: 4, fees: 150000, seats: 110 }, { name: "B.Tech ECE", duration: 4, fees: 150000, seats: 100 }], recruiters: ["Microsoft", "Amazon", "Cisco", "Oracle"] },
  { name: "NIT Surathkal", city: "Mangalore", state: "Karnataka", type: "public", establishedYear: 1960, website: "https://www.nitk.ac.in", description: "Beachside NIT, strong in CS and mechanical.", rating: 4.4, totalReviews: 720, avgFees: 145000, avgPackage: 13.8, highestPackage: 88, placementPercent: 87, courses: [{ name: "B.Tech CSE", duration: 4, fees: 145000, seats: 100 }, { name: "B.Tech Mechanical", duration: 4, fees: 145000, seats: 90 }], recruiters: ["Microsoft", "Amazon", "Goldman Sachs"] },
  { name: "NIT Warangal", city: "Warangal", state: "Telangana", type: "public", establishedYear: 1959, website: "https://www.nitw.ac.in", description: "Top NIT known for engineering excellence.", rating: 4.4, totalReviews: 690, avgFees: 145000, avgPackage: 14.0, highestPackage: 92, placementPercent: 88, courses: [{ name: "B.Tech CSE", duration: 4, fees: 145000, seats: 100 }, { name: "B.Tech EEE", duration: 4, fees: 145000, seats: 90 }], recruiters: ["Microsoft", "Amazon", "Cisco"] },
  { name: "NIT Calicut", city: "Kozhikode", state: "Kerala", type: "public", establishedYear: 1961, website: "https://www.nitc.ac.in", description: "Picturesque NIT in Kerala with strong tech curriculum.", rating: 4.3, totalReviews: 580, avgFees: 140000, avgPackage: 12.5, highestPackage: 80, placementPercent: 86, courses: [{ name: "B.Tech CSE", duration: 4, fees: 140000, seats: 100 }], recruiters: ["TCS", "Infosys", "Amazon"] },

  // ----- Private engineering -----
  { name: "BITS Pilani", city: "Pilani", state: "Rajasthan", type: "private", establishedYear: 1964, website: "https://www.bits-pilani.ac.in", description: "Top private engineering institute with international tie-ups.", rating: 4.6, totalReviews: 990, avgFees: 480000, avgPackage: 18.0, highestPackage: 130, placementPercent: 92, courses: [{ name: "B.E. CSE", duration: 4, fees: 480000, seats: 200 }, { name: "B.E. Electronics", duration: 4, fees: 480000, seats: 150 }], recruiters: ["Google", "Microsoft", "Amazon", "Goldman Sachs"] },
  { name: "VIT Vellore", city: "Vellore", state: "Tamil Nadu", type: "private", establishedYear: 1984, website: "https://vit.ac.in", description: "Large private university with strong placements.", rating: 4.2, totalReviews: 1420, avgFees: 198000, avgPackage: 9.5, highestPackage: 75, placementPercent: 85, courses: [{ name: "B.Tech CSE", duration: 4, fees: 198000, seats: 600 }, { name: "B.Tech IT", duration: 4, fees: 198000, seats: 300 }], recruiters: ["TCS", "Cognizant", "Microsoft", "Amazon"] },
  { name: "SRM Institute of Science and Technology", city: "Chennai", state: "Tamil Nadu", type: "private", establishedYear: 1985, website: "https://www.srmist.edu.in", description: "Multi-disciplinary private institute.", rating: 4.0, totalReviews: 1100, avgFees: 250000, avgPackage: 7.5, highestPackage: 60, placementPercent: 80, courses: [{ name: "B.Tech CSE", duration: 4, fees: 250000, seats: 500 }], recruiters: ["TCS", "Wipro", "Infosys", "Amazon"] },
  { name: "Manipal Institute of Technology", city: "Manipal", state: "Karnataka", type: "private", establishedYear: 1957, website: "https://manipal.edu/mit.html", description: "Reputed private engineering college.", rating: 4.2, totalReviews: 880, avgFees: 380000, avgPackage: 10.5, highestPackage: 70, placementPercent: 86, courses: [{ name: "B.Tech CSE", duration: 4, fees: 380000, seats: 300 }, { name: "B.Tech Mechatronics", duration: 4, fees: 380000, seats: 100 }], recruiters: ["Microsoft", "Amazon", "Cisco", "Deloitte"] },
  { name: "Thapar Institute of Engineering and Technology", city: "Patiala", state: "Punjab", type: "private", establishedYear: 1956, website: "https://www.thapar.edu", description: "Established private engineering institute in North India.", rating: 4.1, totalReviews: 640, avgFees: 380000, avgPackage: 9.8, highestPackage: 65, placementPercent: 84, courses: [{ name: "B.E. CSE", duration: 4, fees: 380000, seats: 200 }], recruiters: ["Microsoft", "Amazon", "Deloitte"] },
  { name: "PES University", city: "Bangalore", state: "Karnataka", type: "private", establishedYear: 1972, website: "https://www.pes.edu", description: "Bangalore-based private university with strong CSE focus.", rating: 4.3, totalReviews: 520, avgFees: 410000, avgPackage: 11.5, highestPackage: 75, placementPercent: 87, courses: [{ name: "B.Tech CSE", duration: 4, fees: 410000, seats: 240 }], recruiters: ["Google", "Microsoft", "Amazon", "Goldman Sachs"] },

  // ----- Medical -----
  { name: "AIIMS Delhi", city: "New Delhi", state: "Delhi", type: "public", establishedYear: 1956, website: "https://www.aiims.edu", description: "India's top medical institute and hospital.", rating: 4.9, totalReviews: 1500, avgFees: 5856, avgPackage: 12.0, highestPackage: 30, placementPercent: 100, courses: [{ name: "MBBS", duration: 5, fees: 5856, seats: 125 }, { name: "MD General Medicine", duration: 3, fees: 5000, seats: 30 }], recruiters: ["AIIMS", "Apollo", "Fortis", "Max Healthcare"] },
  { name: "CMC Vellore", city: "Vellore", state: "Tamil Nadu", type: "private", establishedYear: 1900, website: "https://www.cmch-vellore.edu", description: "Christian Medical College, world-renowned medical college.", rating: 4.8, totalReviews: 780, avgFees: 48000, avgPackage: 10.5, highestPackage: 25, placementPercent: 100, courses: [{ name: "MBBS", duration: 5, fees: 48000, seats: 100 }], recruiters: ["CMC Hospital", "Apollo", "Fortis"] },
  { name: "JIPMER Puducherry", city: "Puducherry", state: "Puducherry", type: "public", establishedYear: 1823, website: "https://www.jipmer.edu.in", description: "Premier medical college and hospital.", rating: 4.7, totalReviews: 540, avgFees: 6000, avgPackage: 11.0, highestPackage: 28, placementPercent: 100, courses: [{ name: "MBBS", duration: 5, fees: 6000, seats: 250 }], recruiters: ["JIPMER", "AIIMS", "Apollo"] },
  { name: "Maulana Azad Medical College", city: "New Delhi", state: "Delhi", type: "public", establishedYear: 1958, website: "https://mamc.ac.in", description: "Highly ranked government medical college.", rating: 4.6, totalReviews: 420, avgFees: 11000, avgPackage: 9.5, highestPackage: 22, placementPercent: 100, courses: [{ name: "MBBS", duration: 5, fees: 11000, seats: 250 }], recruiters: ["AIIMS", "Safdarjung", "LNJP"] },
  { name: "Kasturba Medical College", city: "Manipal", state: "Karnataka", type: "private", establishedYear: 1953, website: "https://manipal.edu/kmc-manipal.html", description: "Reputed private medical college.", rating: 4.4, totalReviews: 480, avgFees: 1450000, avgPackage: 12.0, highestPackage: 30, placementPercent: 95, courses: [{ name: "MBBS", duration: 5, fees: 1450000, seats: 250 }], recruiters: ["Manipal Hospital", "Apollo", "Fortis"] },

  // ----- MBA -----
  { name: "IIM Ahmedabad", city: "Ahmedabad", state: "Gujarat", type: "public", establishedYear: 1961, website: "https://www.iima.ac.in", description: "India's top business school.", rating: 4.9, totalReviews: 980, avgFees: 1230000, avgPackage: 34.5, highestPackage: 115, placementPercent: 100, courses: [{ name: "PGP (MBA)", duration: 2, fees: 1230000, seats: 400 }, { name: "PGPX", duration: 1, fees: 2800000, seats: 150 }], recruiters: ["McKinsey", "BCG", "Bain", "Goldman Sachs", "Amazon"] },
  { name: "IIM Bangalore", city: "Bangalore", state: "Karnataka", type: "public", establishedYear: 1973, website: "https://www.iimb.ac.in", description: "Top-tier business school with strong consulting placements.", rating: 4.8, totalReviews: 870, avgFees: 1180000, avgPackage: 33.0, highestPackage: 110, placementPercent: 100, courses: [{ name: "PGP", duration: 2, fees: 1180000, seats: 480 }], recruiters: ["McKinsey", "BCG", "Bain", "Goldman Sachs"] },
  { name: "IIM Calcutta", city: "Kolkata", state: "West Bengal", type: "public", establishedYear: 1961, website: "https://www.iimcal.ac.in", description: "Among the top three IIMs in India.", rating: 4.8, totalReviews: 820, avgFees: 1150000, avgPackage: 32.5, highestPackage: 115, placementPercent: 100, courses: [{ name: "MBA", duration: 2, fees: 1150000, seats: 460 }], recruiters: ["McKinsey", "BCG", "Bain", "JP Morgan"] },
  { name: "IIM Lucknow", city: "Lucknow", state: "Uttar Pradesh", type: "public", establishedYear: 1984, website: "https://www.iiml.ac.in", description: "Top IIM in North India.", rating: 4.7, totalReviews: 620, avgFees: 1080000, avgPackage: 28.5, highestPackage: 75, placementPercent: 100, courses: [{ name: "PGP", duration: 2, fees: 1080000, seats: 460 }], recruiters: ["McKinsey", "Accenture", "Deloitte"] },
  { name: "XLRI Jamshedpur", city: "Jamshedpur", state: "Jharkhand", type: "private", establishedYear: 1949, website: "https://www.xlri.ac.in", description: "Premier private business school.", rating: 4.6, totalReviews: 540, avgFees: 1240000, avgPackage: 29.0, highestPackage: 85, placementPercent: 100, courses: [{ name: "PGDM", duration: 2, fees: 1240000, seats: 360 }], recruiters: ["McKinsey", "BCG", "Accenture", "Deloitte"] },
  { name: "FMS Delhi", city: "New Delhi", state: "Delhi", type: "public", establishedYear: 1954, website: "https://www.fms.edu", description: "Faculty of Management Studies, University of Delhi.", rating: 4.6, totalReviews: 380, avgFees: 25000, avgPackage: 32.0, highestPackage: 80, placementPercent: 100, courses: [{ name: "MBA", duration: 2, fees: 25000, seats: 240 }], recruiters: ["McKinsey", "BCG", "Accenture"] },

  // ----- Universities -----
  { name: "Delhi University (North Campus)", city: "New Delhi", state: "Delhi", type: "public", establishedYear: 1922, website: "https://www.du.ac.in", description: "Central university with diverse undergraduate programs.", rating: 4.4, totalReviews: 1800, avgFees: 60000, avgPackage: 7.5, highestPackage: 50, placementPercent: 75, courses: [{ name: "B.A. Economics (H)", duration: 3, fees: 60000, seats: 300 }, { name: "B.Com (H)", duration: 3, fees: 60000, seats: 500 }], recruiters: ["TCS", "Deloitte", "EY", "KPMG"] },
  { name: "Jadavpur University", city: "Kolkata", state: "West Bengal", type: "public", establishedYear: 1955, website: "http://www.jaduniv.edu.in", description: "Top state university known for engineering and arts.", rating: 4.5, totalReviews: 620, avgFees: 12000, avgPackage: 11.0, highestPackage: 75, placementPercent: 85, courses: [{ name: "B.E. CSE", duration: 4, fees: 12000, seats: 80 }, { name: "B.E. ETCE", duration: 4, fees: 12000, seats: 80 }], recruiters: ["Microsoft", "Amazon", "Google"] },
  { name: "Anna University", city: "Chennai", state: "Tamil Nadu", type: "public", establishedYear: 1978, website: "https://www.annauniv.edu", description: "Premier technical state university of Tamil Nadu.", rating: 4.2, totalReviews: 740, avgFees: 55000, avgPackage: 8.5, highestPackage: 55, placementPercent: 82, courses: [{ name: "B.E. CSE", duration: 4, fees: 55000, seats: 120 }], recruiters: ["TCS", "Infosys", "Wipro", "Amazon"] },
];

async function main() {
  console.log("Seeding database...");
  await prisma.review.deleteMany();
  await prisma.savedCollege.deleteMany();
  await prisma.recruiter.deleteMany();
  await prisma.course.deleteMany();
  await prisma.college.deleteMany();

  for (const c of colleges) {
    await prisma.college.create({
      data: {
        name: c.name,
        location: `${c.city}, ${c.state}`,
        city: c.city,
        state: c.state,
        type: c.type,
        establishedYear: c.establishedYear,
        website: c.website,
        description: c.description,
        rating: c.rating,
        totalReviews: c.totalReviews,
        avgFees: c.avgFees,
        avgPackage: c.avgPackage,
        highestPackage: c.highestPackage,
        placementPercent: c.placementPercent,
        imageUrl: `https://picsum.photos/seed/${encodeURIComponent(c.name)}/800/450`,
        courses: { create: c.courses },
        recruiters: { create: c.recruiters.map((name) => ({ name })) },
      },
    });
  }

  console.log(`Seeded ${colleges.length} colleges.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
