import type { ServiceIcon as ServiceIconKey } from "@/data";
import { serviceArt } from "./illustrations/ServiceIllustrations";

type Props = {
  name: ServiceIconKey;
  size?: "md" | "lg";
};

export default function ServiceIcon({ name, size = "md" }: Props) {
  const Art = serviceArt[name];
  const box = size === "lg" ? "h-20 w-20" : "h-16 w-16";

  return (
    <span className={`flex ${box} shrink-0 items-center justify-center rounded-2xl bg-navy p-2.5`}>
      <Art className="h-full w-full" />
    </span>
  );
}