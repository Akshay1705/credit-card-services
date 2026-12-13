export type ServiceIcon = "transfer" | "cash" | "bill" | "bell" | "score";

export type Service = {
  id: string;
  icon: ServiceIcon; // used for the custom icons in Phase 4
  title: string;
  desc: string;
  steps: string[];
  hidden?: boolean; // true hides the service everywhere on the site
};

const allServices: Service[] = [
  {
    id: "card-to-bank",
    hidden: true,
    icon: "transfer",
    title: "Credit card to bank transfer",
    desc: "Send money to any bank account from your credit card, usually the same day.",
    steps: [
      "Share the amount and bank details",
      "Pay by card",
      "Money reaches the account and we share the receipt",
    ],
  },
  {
    id: "card-to-cash",
    hidden: true,
    icon: "cash",
    title: "Credit card to cash",
    desc: "Need cash quickly? Ask us how it works and what it costs.",
    steps: [
      "Tell us the amount",
      "Confirm the charges",
      "Complete the payment and receive your money",
    ],
  },
  {
    id: "bill-payment",
    icon: "bill",
    title: "Credit card bill payment",
    desc: "Pay your credit card bill of any bank without visiting a branch.",
    steps: [
      "Share the bank name, the last 4 digits of the card and the bill amount",
      "Confirm the charges",
      "Payment done and receipt shared",
    ],
  },
  {
    id: "due-date",
    icon: "bell",
    title: "Never miss a due date",
    desc: "Message us before the due date and we pay it on time.",
    steps: [
      "Message us with the due date",
      "We confirm the amount",
      "Paid on time and proof shared",
    ],
  },
  {
    id: "credit-score",
    icon: "score",
    title: "Build your credit score",
    desc: "On-time payments help your score. We help you stay on track.",
    steps: [
      "Tell us your cards",
      "We remind you before each due date",
      "Pay on time, every time",
    ],
  },
];

export const services: Service[] = allServices.filter((s) => !s.hidden);