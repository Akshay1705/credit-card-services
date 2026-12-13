import HeroScene from "./HeroScene";
import ReceiptCard from "./ReceiptCard";

export default function HeroArt() {
  return (
    <div className="mx-auto w-full max-w-[30rem] [container-type:inline-size] md:w-[min(100%,30rem,calc((100svh_-_var(--nav-h)_-_2.5rem)/1.12))]">
      <HeroScene className="block h-auto w-full" />
      <div className="relative -mt-[16%] ml-auto w-[82%]">
        <ReceiptCard />
      </div>
    </div>
  );
}