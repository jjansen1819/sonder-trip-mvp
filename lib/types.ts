export type Interest =
  | "Museums" | "Hiking" | "Coffee Crawls" | "Street Food" | "Photography" | "Architecture"
  | "Hidden Bars" | "Live Music" | "Beach Days" | "Bookstores" | "Thrifting" | "Night Markets";

export type Candidate = {
  id: string;
  name: string;
  verified: boolean;
  city: string;
  traits: string[];
  budget: number; // USD/day
  interests: Interest[];
};
