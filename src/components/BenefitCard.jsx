export default function BenefitCard({ icon, title, description, image }) {
  return (
    <div className="bg-white shadow-md rounded-3xl p-6 flex flex-col items-start space-y-4 transition-all duration-300">
      <div className="flex items-start space-x-4">
        <img src={icon} alt={title} className="h-10 w-10" />
        <div>
          <h3 className="text-xl md:text-2xl font-semibold text-[#1c1c1c]">
            {title}
          </h3>
          <p className="text-gray-500 text-base md:text-lg">{description}</p>
        </div>
      </div>

      <div className="w-full overflow-hidden rounded-xl">
        <img
          src={image}
          alt={title}
          className="w-full h-auto object-cover rounded-xl"
        />
      </div>
    </div>
  );
}
