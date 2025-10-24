import productImage from "../assets/product-img.png";
import BenefitCardsStack from "./BenefitCardsStack";

export default function ProductNature() {
  const benefits = [
    {
      icon: "https://neogreens.com/wp-content/uploads/2025/06/Group-4962.svg",
      title: "Feel Foggy or Unfocused?",
      description:
        "Designed to support mental clarity with B12 and adaptogens.",
      image: "https://neogreens.com/wp-content/uploads/2025/09/Image-1-3.png",
    },
    {
      icon: "https://neogreens.com/wp-content/uploads/2025/06/Group-4961.svg",
      title: "Bloating or Indigestion?",
      description: "Aids digestion with probiotics and digestive enzymes.",
      image: "https://neogreens.com/wp-content/uploads/2025/09/Image-2.png",
    },
    {
      icon: "https://neogreens.com/wp-content/uploads/2025/06/Group-4962-1.svg",
      title: "Constant Energy Crashes?",
      description:
        "Supports sustained energy with clean, plant-based nutrients.",
      image: "https://neogreens.com/wp-content/uploads/2025/09/Image-3.png",
    },
    {
      icon: "https://neogreens.com/wp-content/uploads/2025/06/Group-4962-2.svg",
      title: "Busy Routines messing up nutrition?",
      description: "One simple scoop a day keeps your essentials covered.",
      image: "https://neogreens.com/wp-content/uploads/2025/09/Image-1-3.png",
    },
    {
      icon: "https://neogreens.com/wp-content/uploads/2025/06/Group-4962-3.svg",
      title: "Too many supplements to choose from?",
      description: "NeoGreens simplifies it all. Just one powder, once a day.",
      image: "https://neogreens.com/wp-content/uploads/2025/09/Image-5.png",
    },
    {
      icon: "https://neogreens.com/wp-content/uploads/2025/06/Group-4962-4.svg",
      title: "Frequent body pains and aches?",
      description: "Takes care of essential vitamin deficiencies to",
      image: "https://neogreens.com/wp-content/uploads/2025/09/Image-6.png",
    },
  ];
  return (
    <section className="section-3 bg-[#fdfcf9] pt-20 pb-12 md:pb-20">
      <div className="container mx-auto flex flex-col md:flex-row items-start justify-between max-w-[1116px] px-6">
        <div className="w-full md:w-[40%] flex flex-col items-center md:items-start text-center md:text-left space-y-8 md:sticky md:top-40 self-start">
          <h1 className="text-4xl md:text-[40px] leading-tight font-semibold">
            Backed by Nature. Built for Your Routine.
          </h1>
          <p className="text-lg font-semibold md:w-[500px] text-[#7B2C3B]">
            NeoGreens goes where you go — from home to the office to the gym.
            One scoop a day will help you overcome all your wellness roadblocks
            with ease.
          </p>
          <button className="bg-transparent text-[#7B2C3B] font-medium text-lg py-3 px-6 rounded-full border border-[#7B2C3B]">
            Coming Soon
          </button>
          <img
            src={productImage}
            alt="NeoGreens Product"
            className="w-full md:w-[370px] max-w-full h-auto"
          />
        </div>

        <div className="w-full md:w-[50%] relative">
          <BenefitCardsStack benefits={benefits} />
        </div>
      </div>
    </section>
  );
}
