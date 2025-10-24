import ReviewMoves from "./ReviewCarousel/ReviewMoves";
import { reviews } from "../data/reviewsData";

export default function Testimonials() {
  return (
    <section className="section-6 py-20 md:py-26">
      <div className="container mx-auto flex flex-col justify-center items-center max-w-[1116px] space-y-10">
        <div className="flex flex-col items-center text-center space-y-6 max-w-fit">
          <h1 className="text-4xl md:text-4xl leading-tight font-semibold">
            What Choosing Better Looks Like
          </h1>
          <p className="text-lg font-semibold text-[#7B2C3B]">
            Every Scoop, A Step Towards Better Living.
          </p>
        </div>
        <ReviewMoves reviews={reviews} />
      </div>
    </section>
  );
}
