import { Badge } from "@/components/ui/Badge";
import { MediaCard } from "@/components/ui/MediaCard";
import { tw } from "@/styles/tw";

export const RoomsGrid = tw("ul", "mt-7 grid gap-5 @3xl:grid-cols-3");
export const RoomCardFrame = tw(MediaCard, "flex flex-col");
export const RoomCardTitle = tw("h3", "font-serif text-[22px] font-semibold");
export const RoomCardDetail = tw("p", "mt-1.5 text-[15px] text-muted");
export const RoomTagList = tw("ul", "mt-3.5 flex flex-wrap gap-2 text-[13px] font-medium");
export const RoomTagBadge = tw(Badge, "px-2.5 py-1 text-[13px]");
