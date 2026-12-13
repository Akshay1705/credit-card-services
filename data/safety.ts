export type SafetyTip = {
  icon: "lock" | "keypad" | "receipt";
  title: string;
  text: string;
};

// Confirm these with the client. Never ask customers for OTP, CVV or PIN.
export const safetyTips: SafetyTip[] = [
  {
    icon: "lock",
    title: "Keep your PIN and OTP private",
    text: "Never share your PIN, OTP or CVV on WhatsApp, on a call or with anyone.",
  },
  {
    icon: "keypad",
    title: "Enter your PIN yourself",
    text: "Type your PIN on the machine and cover the keypad with your hand.",
  },
  {
    icon: "receipt",
    title: "Check, then keep the receipt",
    text: "Confirm the amount before you pay and ask for a receipt every time.",
  },
];