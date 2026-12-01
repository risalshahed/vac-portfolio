import Image from "next/image";
import Card from "@/components/ui/Card";
import { filled, isFilled } from "@/lib/content";
import { cn, initialsOf } from "@/lib/utils";
import type { Founder } from "@/types/content";

type FounderCardProps = {
  founder: Founder;
  /** Initials circle colour; alternate it so founders with the same initial differ. */
  accent?: "navy" | "primary";
};

// Always rendered: TODO bio sentences are dropped, and a missing photo becomes initials.
const FounderCard = ({ founder, accent = "navy" }: FounderCardProps) => {
  const bio = filled(founder.bio);
  const { image } = founder;

  return (
    <Card as="li" className="flex flex-col gap-6 sm:flex-row sm:items-start">
      {isFilled(image) ? (
        <Image
          src={image}
          alt={isFilled(founder.imageAlt) ? founder.imageAlt : founder.name}
          width={112}
          height={112}
          sizes="112px"
          className="size-24 shrink-0 rounded-full object-cover sm:size-28"
        />
      ) : (
        // The name is right next to it, so the initials are decorative.
        <span
          aria-hidden="true"
          className={cn(
            "inline-flex size-24 shrink-0 items-center justify-center rounded-full text-3xl font-bold text-white sm:size-28",
            accent === "navy" ? "bg-navy" : "bg-primary",
          )}
        >
          {initialsOf(founder.name)}
        </span>
      )}

      <div>
        <h3 className="text-xl font-semibold text-navy">{founder.name}</h3>
        {isFilled(founder.role) && (
          <p className="mt-1 text-sm font-medium text-primary-dark">
            {founder.role}
          </p>
        )}
        {bio.length > 0 && (
          <div className="mt-4 flex flex-col gap-3 leading-relaxed text-navy/75">
            {bio.map((sentence) => (
              <p key={sentence}>{sentence}</p>
            ))}
          </div>
        )}
      </div>
    </Card>
  );
};

export default FounderCard;
