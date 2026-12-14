export interface TravelClientReview {
  id: string;
  ratingLabel: string;
  quote: string;
  clientName: string;
  clientRole: string;
}

/** Verified WhatsApp client reviews saved for the upcoming Travel & Tours portal (/travel). */
export const travelVerifiedClientReviews: readonly TravelClientReview[] = [
  {
    id: "travel-review-faizan",
    ratingLabel: "Verified WhatsApp Review",
    quote:
      "Very good service. Next time when Allah wills and we come, I will contact you again and also if someone in my circle needs service! Thank you for replying promptly.",
    clientName: "Faizan",
    clientRole: "Verified Client · WhatsApp Review",
  },
  {
    id: "travel-review-gazmend-ismail",
    ratingLabel: "Verified WhatsApp Review",
    quote:
      "I would like to sincerely thank you. All the trips were excellently organized, and everything went perfectly. I will definitely recommend you to others. Once again, thank you very much for the excellent service and great cooperation!",
    clientName: "Gazmend Ismail",
    clientRole: "Verified Client · WhatsApp Review",
  },
  {
    id: "travel-review-international-client",
    ratingLabel: "Verified WhatsApp Review",
    quote:
      "We have received the gift and are deeply touched. Your thoughtfulness and professionalism have made a real impression on us. Thank you so very much.",
    clientName: "Verified International Client",
    clientRole: "Verified Client · WhatsApp Review",
  },
  {
    id: "travel-review-bs-consulting",
    ratingLabel: "Verified WhatsApp Review",
    quote:
      "I liked the service—you have comfortable new vehicles, the pricing is fair, and the team does very professional work.",
    clientName: "BS Consulting",
    clientRole: "Verified Client · Translated from French",
  },
  {
    id: "travel-review-uzair",
    ratingLabel: "Verified WhatsApp Review",
    quote: "It was a wonderful experience, Alhamdulillah.",
    clientName: "Uzair",
    clientRole: "Verified Client · WhatsApp Review",
  },
  {
    id: "travel-review-hammad-ahmed",
    ratingLabel: "Verified WhatsApp Review",
    quote: "Reached safely, Alhamdulillah. Everything was good.",
    clientName: "M Hammad Ahmed",
    clientRole: "Verified Client · WhatsApp Review",
  },
];
