import ComparisonTable from "./ComparisonTable";

export default function NutrientsInformation() {
  return (
    <section className="section-5 bg-[#fdfcf9]">
      <div className="container mx-auto flex flex-col items-center justify-center max-w-[1116px] space-y-12 pt-8 pb-6 md:pt-[120px] md:pb-20">
        <div className="flex flex-col items-center text-center space-y-8 max-w-fit">
          <h1 className="text-4xl md:text-[40px] leading-tight font-semibold">
            One Scoop. 60+ Nutrients. It's That Easy.
          </h1>
          <p className="text-lg font-semibold text-[#7B2C3B]">
            NeoGreens is built to take the confusion out of wellness. You get
            the essentials – no synthetic ingredients, harsh formulas, or hidden
            additives. Just smart, science-backed nutrition that respects your
            time and your trust.
          </p>
          <button className="bg-transparent text-[#7B2C3B] font-medium text-lg py-3 px-6 rounded-full border border-[#7B2C3B]">
            Coming Soon
          </button>
        </div>

        <ComparisonTable />
      </div>
    </section>
  );
}
