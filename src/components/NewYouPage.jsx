import productImage from "../assets/product-img.png";

export default function NewYouPage() {
  return (
    <section className="section-1 bg-[#7B2C3B] pt-8 pb-2 md:pb-12 md:pt-3">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between max-w-[1116px] px-6">
        <div className="text-[#ffc7d1] w-full md:w-auto flex flex-col items-center md:items-start text-center md:text-left space-y-6">
          <h1 className="text-5xl md:text-[58px] font-bold leading-tight">
            Here's to the New You
          </h1>
          <p className="text-lg md:text-lg font-semibold md:w-[500px]">
            One scoop of NeoGreens delivers 60+ nutrients—gentle, everyday
            support you can feel.
          </p>
          <button className="bg-[#ea6d84] text-[#7B2C3B] font-medium text-lg md:text-lg py-3 md:py-4 px-10 md:px-12 rounded-full transition-all hover:bg-[#e8798d]">
            Coming Soon
          </button>
        </div>

        <div className="flex justify-center w-full mt-10 md:mt-0 md:justify-end">
          <img
            src={productImage}
            alt="NeoGreens Product"
            className="w-full md:w-[540px] max-w-full h-auto"
          />
        </div>
      </div>
    </section>
  );
}
