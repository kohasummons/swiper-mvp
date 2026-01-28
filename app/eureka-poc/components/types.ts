export interface Mentor {
  id: number;
  name: string;
  avatar: string;
  title: string;
  bio: string;
  expertise: string[];
  scholarshipsWon: number;
  totalEarnings: string;
  rating: number;
  reviews: number;
  hourlyRate: number;
  availability: string[];
  services: {
    id: string;
    name: string;
    description: string;
    price: number;
    duration: string;
  }[];
}

export interface UserProfile {
  id: number;
  name: string;
  email: string;
  avatar: string;
  university: string;
  major: string;
  degreeLevel: string;
  gpa: number;
  graduationYear: number;
  citizenship: string;
  firstGeneration: boolean;
  interests: string[];
  savedScholarships: number;
  applicationsSubmitted: number;
  matchesFound: number;
}

export interface Booking {
  id: string;
  mentorId: number;
  mentorName: string;
  serviceId: string;
  serviceName: string;
  date: string;
  time: string;
  price: number;
  status: "upcoming" | "completed" | "cancelled";
}
