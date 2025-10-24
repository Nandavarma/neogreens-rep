import imageUrl from "../assets/story-img.png";
import mobileImageUrl from "../assets/story-mobile-img.png";

export default function OurStory() {
  return (
    <section className="pt-10 pb-20 md:pb-28">
      <div className="max-w-[1116px] mx-auto px-4">
        <div className="flex flex-col md:flex-row rounded-2xl shadow-xl md:h-[720px] ">
          <div className="md:w-1/2 w-full bg-[#7B2C3B] text-[#ffc7d1] rounded-2xl p-10 md:p-14 flex flex-col justify-center items-center md:items-start text-center md:text-left z-20">
            <h1 className="text-3xl md:text-5xl font-semibold leading-tight">
              The Simple Solution to Modern Lifestyle Health Issues
            </h1>
            <p className="text-base md:text-lg text-[#ffc7d1] font-medium max-w-[500px] mt-4">
              From long hours to missed meals, we understand how wellness gets
              pushed aside. NeoGreens is our answer to that. Backed by science,
              grounded in nature, and made to meet you where you are.
            </p>
            <button className="mt-6 bg-[#ffc7d1] text-[#7B2C3B] font-semibold text-lg py-4 px-8 rounded-full hover:bg-[#ffffff] transition-all">
              Our Story
            </button>
          </div>

          <div className="md:w-1/2 w-full relative md:h-full">
            <div className="block md:hidden w-full aspect-square">
              <img
                src={mobileImageUrl}
                alt="Woman drinking"
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>

            <div className="hidden md:block absolute inset-0 left-[-28%] w-[140%] h-full z-30">
              <img
                src={imageUrl}
                alt="Woman drinking"
                className="w-full h-full object-cover rounded-tr-2xl rounded-br-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
