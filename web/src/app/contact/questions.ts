export const categories = [
  "All Questions",
  "Orders & Pricing",
  "Measurements & Sizing",
  "Custom Tailoring",
  "Bulk & Corporate Orders",
  "Payment & Delivery",
  "Alterations & Returns",
] as const;

export type Category = (typeof categories)[number];

export type Faq = {
  id: string;
  category: Exclude<Category, "All Questions">;
  question: string;
  quickQuestion?: string;
  answer: string;
};

export const questions: Faq[] = [
  {
    id: "ordering",
    category: "Orders & Pricing",
    question: "How do I place an order?",
    quickQuestion: "How do I place an order?",
    answer:
      "Browse our catalog, choose your outfit and quantity, then enter your measurements and design preferences. Add the outfit to your cart, select “Order via WhatsApp” and send the prepared message to our team.",
  },
  {
    id: "timing",
    category: "Orders & Pricing",
    question: "How long does it take to make an outfit?",
    answer:
      "Timing depends on the design and the number of pieces. Share your preferred style and the date you need it so we can check our production schedule before you order.",
  },
  {
    id: "inspiration",
    category: "Custom Tailoring",
    question: "Can I send my own design or inspiration?",
    answer:
      "Yes. Describe the details you like in the “Your design” field or send a reference photo on WhatsApp. Tell us which parts you’d like to keep and what you’d like to change.",
  },
  {
    id: "measurements",
    category: "Measurements & Sizing",
    question: "How do I take my measurements?",
    quickQuestion: "How do I submit my measurements?",
    answer:
      "Use a flexible tape and measure in centimetres. Keep the tape level and snug around your chest and waist. Enter the values under “Your measurements (cm)” on the outfit page. Leave any fields that don’t apply blank.",
  },
  {
    id: "fabric",
    category: "Custom Tailoring",
    question: "Can I provide my own fabric?",
    answer:
      "Send us a photo of your fabric, its width and the length you have. We’ll check whether it suits your chosen style and how much the design needs.",
  },
  {
    id: "occasions",
    category: "Custom Tailoring",
    question: "Do you make outfits for special occasions?",
    answer:
      "Yes. Explore our native and occasion wear in the lookbook, then tell us about the event, your preferred colours and the date you need the outfit.",
  },
  {
    id: "bulk",
    category: "Bulk & Corporate Orders",
    question: "Do you accept bulk and corporate orders?",
    quickQuestion: "Do you accept bulk orders?",
    answer:
      "Yes. We make clothing for teams and organisations. Send the garment type, quantity, size breakdown, branding details and target date so we can prepare a quote.",
  },
  {
    id: "pricing",
    category: "Orders & Pricing",
    question: "How much does a custom outfit cost?",
    answer:
      "The catalog lists prices for individual styles. For a custom design, send your fabric preference, finishing details and quantity so the studio can quote your piece.",
  },
  {
    id: "payment",
    category: "Payment & Delivery",
    question: "What payment methods do you accept?",
    answer:
      "Our team confirms the available payment methods with you on WhatsApp after reviewing your order. Adding items to your cart does not take a payment.",
  },
  {
    id: "delivery",
    category: "Payment & Delivery",
    question: "Do you deliver outside Enugu?",
    answer:
      "Share your town, state and preferred delivery date with us. We’ll check the options for your location and confirm the cost and timing.",
  },
  {
    id: "delivery-fee",
    category: "Payment & Delivery",
    question: "Is delivery included in the total price?",
    answer:
      "No. Your cart total covers the garments only. Share your delivery address with the studio for a separate delivery quote.",
  },
  {
    id: "alterations",
    category: "Alterations & Returns",
    question: "Can I request adjustments after receiving my outfit?",
    answer:
      "Contact us with your order details and describe where the fit needs attention. A photo can help our team assess the garment and discuss the next steps with you.",
  },
];
