export interface CollegeCardData {
  id: string;
  name: string;
  location: string;
  state: string;
  city: string;
  type: string;
  rating: number;
  avgFees: number;
  imageUrl: string | null;
  logoUrl: string | null;
  topCourse: string | null;
}

export interface CollegeDetail extends CollegeCardData {
  establishedYear: number | null;
  website: string | null;
  description: string | null;
  avgPackage: number | null;
  highestPackage: number | null;
  placementPercent: number | null;
  totalReviews: number;
  courses: { id: string; name: string; duration: number; fees: number; seats: number | null }[];
  recruiters: { id: string; name: string; logoUrl: string | null }[];
  reviews: {
    id: string;
    rating: number;
    text: string;
    createdAt: string;
    user: { name: string | null; image: string | null };
  }[];
}

export interface CollegesResponse {
  colleges: CollegeCardData[];
  total: number;
  page: number;
  totalPages: number;
}

export interface DiscussionSummary {
  id: string;
  title: string;
  body: string;
  authorName: string | null;
  answerCount: number;
  createdAt: string;
}

export interface DiscussionDetail extends DiscussionSummary {
  answers: {
    id: string;
    body: string;
    authorName: string | null;
    createdAt: string;
  }[];
}

export interface CollegePredictionResponse {
  colleges: CollegeCardData[];
  explanation: string;
}

export interface CollegeFiltersState {
  search: string;
  state: string;
  city: string;
  minFees: string;
  maxFees: string;
  minRating: string;
  courseType: string;
  sortBy: "rating" | "fees" | "name";
  sortOrder: "asc" | "desc";
}

declare module "next-auth" {
  interface Session {
    user: { id: string; name?: string | null; email?: string | null; image?: string | null };
  }
}
