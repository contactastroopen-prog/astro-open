export const CONSULTATIONS = [
  {
    id: "general",
    title: "General Consultation",
    duration: "90 Minutes",
    price: 2400,
    description:
      "Comprehensive guidance covering all important aspects of your life.",
   popular: true,
  },
  {
    id: "career",
    title: "Career Consultation",
    duration: "60 Minutes",
    price: 1999,
    description:
      "Career growth, education, promotions and professional guidance.",
    popular:false,
  },
  {
    id: "relationship",
    title: "Relationship Consultation",
    duration: "60 Minutes",
    price: 1999,
    description:
      "Marriage, compatibility and relationship guidance.",
    popular:false, 
 },
  {
    id: "finance",
    title: "Finance & Business Consultation",
    duration: "60 Minutes",
    price: 1999,
    popular: false,
    description:
      "Business decisions, investments and financial planning.",
  },
] as const;
