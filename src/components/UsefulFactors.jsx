import { tags } from "../data/factorsData";

export default function UsefulFactors() {
  return (
    <section className="section-4 py-8 bg-[#ffc7d1]">
      <div className="container mx-auto max-w-[1116px] px-6">
        <ul className="grid grid-cols-2 gap-x-4 gap-y-6 justify-center md:flex md:space-x-10 md:space-y-0 md:justify-center">
          {tags.map((tag) => (
            <li
              key={tag.label}
              className="flex flex-col items-center text-center md:whitespace-nowrap"
            >
              <img src={tag.img} alt={tag.label} className="h-20" />
              <h5 className="text-base md:text-lg pt-4 font-medium text-[#7B2C3B]">
                {tag.label}
              </h5>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
