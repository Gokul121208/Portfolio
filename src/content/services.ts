import type { Service } from "./types";

export const services: Service[] = [
  {
    id: "google-business",
    title: "Google Business Profile (Google My Business)",
    blurb: "Help local customers find and contact you on Google.",
    details: [
      { text: "I set up and manage your business profile on Google Search and Maps." },
      { text: "I keep your services, photos, location, opening hours, and contact details up to date so customers can find and reach you." },
    ],
  },
  {
    id: "social",
    title: "Social Media Management",
    blurb: "A content plan and publishing schedule for Instagram and Facebook.",
    details: [
      { text: "I manage your Instagram and Facebook pages and plan content around your services, offers, and customer questions." },
      { text: "I create posts, Reels, and Stories, write captions, and schedule content for publishing." },
    ],
  },
  {
    id: "video",
    title: "Video Production and Editing",
    blurb: "Show customers what you do with videos planned, shot, and edited for your business.",
    details: [
      { text: "I plan and shoot videos that show what your business does, from product demos to behind-the-scenes footage." },
      { text: "I edit footage into Reels, promotional videos, and ads with captions, music, and colour correction." },
    ],
  },
  {
    id: "ads",
    title: "Lead Generation Through Paid Ads",
    blurb: "Reach potential customers and give them a clear way to enquire.",
    details: [
      { label: "Meta Ads", text: "I run Facebook and Instagram campaigns that encourage customers to submit an enquiry or message your business." },
      { label: "Google Ads", text: "I reach people who are already searching for products or services like yours." },
      { label: "LinkedIn Ads", text: "I target professionals and business decision-makers by job role, industry, or company." },
    ],
  },
  {
    id: "web",
    title: "Website Design and Development",
    blurb: "Websites built around what you want visitors to do.",
    details: [
      { label: "Portfolio websites", text: "Showcase your work, skills, and services, and give potential clients a way to contact you." },
      { label: "Landing pages", text: "Promote one offer and guide visitors to take one action, such as filling out a form or making a booking." },
      { label: "Booking websites with payment integration", text: "Let customers choose a date or time, book your service, and pay online." },
      { label: "Custom websites", text: "I build pages and features around the way your business works." },
    ],
  },
  {
    id: "ai",
    title: "Lead Nurturing and WhatsApp Follow-Ups",
    blurb: "Connect enquiries, WhatsApp conversations, and your sales team.",
    details: [
      { label: "Instant welcome message", text: "When someone messages your business, they automatically receive a welcome reply." },
      { label: "Website enquiry to WhatsApp", text: "When someone submits their details on your website and agrees to WhatsApp updates, they automatically receive a WhatsApp follow-up about the service they selected." },
      { label: "Chatbot questions", text: "The chatbot asks for any missing details, such as the customer’s preferred date or booking requirements." },
      { label: "CRM updates", text: "The system saves details from website forms and chatbot conversations in your CRM so your team can track each enquiry." },
      { label: "Follow-up reminders", text: "If the customer hasn’t replied, the system sends a scheduled WhatsApp reminder." },
      { label: "Sales team alerts", text: "Your team receives the customer’s details so they can continue the conversation." },
      { label: "Feedback requests", text: "After the service, the customer receives a WhatsApp message asking about their experience." },
    ],
  },
];

export const whatsappOptions = [
  ...services.map((s) => ({ id: s.id, title: s.title })),
  { id: "trading", title: "a Trading chat" },
];
