export interface Consultation {
  id: string;
  name: string;
  popular?:boolean;
  price: number;
  duration: number;
  shortDescription: string;
  includes: string[];
}

export const CONSULTATIONS: Consultation[] = [
  {
    id: "general",
    name: "General Consultation",
    popular: true,
    price: 2400,
    duration: 60,
    shortDescription:
      "Complete life guidance covering every important aspect of your life.",
    includes: [
      "Career & Business",
      "Marriage & Relationships",
      "Health",
      "Finance & Personal Growth",
    ],
  },
  {
    id: "career",
    name: "Career Consultation",
    price: 1999,
    duration: 45,
    shortDescription:
      "Career growth, promotions, business and job opportunities.",
    includes: [
      "Job Change",
      "Promotion",
      "Business",
      "Education",
    ],
  },
  {
    id: "relationship",
    name: "Relationship Consultation",
    price: 1999,
    duration: 45,
    shortDescription:
      "Marriage, compatibility and relationship guidance.",
    includes: [
      "Marriage",
      "Compatibility",
      "Family",
      "Relationships",
    ],
  },
  {
    id: "finance",
    name: "Finance Consultation",
    price: 1999,
    duration: 45,
    shortDescription:
      "Financial planning and wealth guidance.",
    includes: [
      "Business",
      "Investments",
      "Property",
      "Money",
    ],
  },
];
