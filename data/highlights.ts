export type Highlight = {
  icon: "shield" | "receipt" | "clock" | "bank";
  text: string;
};

export const highlights: Highlight[] = [
  { icon: "shield", text: "Charges told upfront, no surprises" },
  { icon: "receipt", text: "Receipt for every transaction" },
  { icon: "clock", text: "Fast, usually the same day" },
  { icon: "bank", text: "All major banks and card networks" },
];