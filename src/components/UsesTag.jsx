import { tags } from "../data/usesData";
export default function UsesTag() {
  return (
    <section className="section-2 py-3 bg-[#ffc7d1]">
      <div className="container mx-auto max-w-[1116px] px-6">
        <ul className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-4 justify-items-center">
          {tags.map((tag, index) => (
            <li
              key={tag.label}
              className="flex items-center space-x-3 md:whitespace-nowrap"
            >
              <img src={tag.img} alt={tag.label} className="h-10" />
              <h5 className="text-base md:text-lg font-semibold text-[#7B2C3B]">
                {tag.label}
              </h5>
              {index < tags.length - 1 && (
                <span className="hidden md:inline-block text-[#7B2C3B] mx-2">
                  •
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
