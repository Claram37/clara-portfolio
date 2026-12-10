import Phone from "@/components/mockups/Phone";
import Zoom from "@/components/mockups/Zoom";
import type { Shot } from "@/data/projects/types";

interface CardZoomProps {
  phone: Shot;
  card: Shot; // the phone's first card, close up
}

// The doctor list beside its first card at full size; on phones, just the card
const CardZoom = ({ phone, card }: CardZoomProps) => {
  return (
    <div className="flex items-center justify-center gap-12 rounded-card bg-telehealth-tint px-6 py-10 md:px-12">
      <Phone
        src={phone.src}
        alt={phone.alt}
        className="hidden w-52 shrink-0 md:block"
      />
      <Zoom
        src={card.src}
        alt={card.alt}
        shadow="shadow-telehealth-card"
        className="aspect-60/41 w-full max-w-110 min-w-0"
      />
    </div>
  );
};

export default CardZoom;
