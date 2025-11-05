import HeroText from "./heroText";
import Card from "./card";

export default function ContainerCard() {
  return (
    <div
      className="
        absolute
        top-[200px]
        left-1/2
        -translate-x-1/2
        min-h-[130px]
        w-[90%]
        max-w-7xl
        z-10
        bg-[#1B1D1F]
        rounded-3xl
        shadow-lg
      "
    >
      <HeroText />
      <Card />
    </div>
  );
}
