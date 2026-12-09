import { Badge } from "@/components/ui/Badge";
import { DINING_TEXT } from "@/content/admin/dining";
import type { DiningRequestData } from "@/types/admin";
import { formatShortDateTime } from "@/utils/format";
import {
  DiningCardFrame,
  DiningDishCourse,
  DiningDishItem,
  DiningDishList,
  DiningDishName,
  DiningDishRow,
  DiningFooter,
  DiningGuestLine,
  DiningHeaderRow,
  DiningIdentity,
  DiningPlacedAt,
  DiningReference,
  DiningRoomNote,
  DiningStatusBadge,
  DiningTagsRow,
  SpecialRequestBox,
  SpecialRequestLabel,
} from "./DiningTab.styles";
import { DINING_STATUS_BADGE } from "./dining.utils";

/** Displays a single guest dining request with delivery info, dishes, and special requests (billed with the room). */
export function DiningCard({ request }: { request: DiningRequestData }) {
  return (
    <DiningCardFrame>
      <DiningHeaderRow>
        <DiningIdentity>
          <DiningReference>{request.reference}</DiningReference>
          <DiningPlacedAt>{DINING_TEXT.placed(formatShortDateTime(request.createdAt))}</DiningPlacedAt>
        </DiningIdentity>
        <DiningStatusBadge variant={DINING_STATUS_BADGE[request.status] ?? "muted"}>
          {DINING_TEXT.statuses[request.status] ?? request.status}
        </DiningStatusBadge>
      </DiningHeaderRow>

      <DiningTagsRow>
        <Badge variant="brand">{DINING_TEXT.meals[request.meal] ?? request.meal}</Badge>
        <Badge variant="neutral">
          {request.service === "room" ? DINING_TEXT.room(request.roomNumber) : DINING_TEXT.restaurant}
        </Badge>
        {request.service !== "room" && request.roomNumber ? (
          <DiningRoomNote>{DINING_TEXT.forRoom(request.roomNumber)}</DiningRoomNote>
        ) : null}
      </DiningTagsRow>

      <DiningGuestLine>
        {request.guestName}
        {request.bookingReference ? ` · ${DINING_TEXT.booking(request.bookingReference)}` : null}
      </DiningGuestLine>

      <DiningDishList>
        {request.items.map((item) => (
          <DiningDishItem key={item.name}>
            <DiningDishRow>
              <DiningDishName>{item.name}</DiningDishName>
              <DiningDishCourse>{DINING_TEXT.courses[item.course] ?? item.course}</DiningDishCourse>
            </DiningDishRow>
            {item.specialRequest ? (
              <SpecialRequestBox>
                <SpecialRequestLabel>{DINING_TEXT.specialRequest}: </SpecialRequestLabel>
                {item.specialRequest}
              </SpecialRequestBox>
            ) : null}
          </DiningDishItem>
        ))}
      </DiningDishList>

      <DiningFooter>
        <span>{DINING_TEXT.dishCount(request.items.length)}</span>
        <span>{request.service === "room" ? DINING_TEXT.room(request.roomNumber) : DINING_TEXT.restaurant}</span>
      </DiningFooter>
    </DiningCardFrame>
  );
}
