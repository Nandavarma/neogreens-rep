import { Quote } from "lucide-react";

const ReviewCard = ({ quote, testimonial, name, avatarUrl }) => {
  return (
    <div className="shrink-0 w-[340px] h-[440px] bg-card border border-border rounded-2xl p-8 flex flex-col justify-between transition-all hover:shadow-lg">
      <div className="space-y-6">
        <Quote
          className="w-10 h-10 text-muted-foreground opacity-40"
          strokeWidth={1.5}
        />

        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-foreground leading-tight">
            {quote}
          </h3>

          <p className="text-sm text-muted-foreground leading-relaxed">
            {testimonial}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 mt-6">
        <img
          src={avatarUrl}
          alt={name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <span className="text-base text-muted-foreground font-medium">
          {name}
        </span>
      </div>
    </div>
  );
};

export default ReviewCard;
