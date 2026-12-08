import { CheckboxField } from "@/components/ui/CheckboxField";
import { AMENITIES } from "@/constants/domain";
import { ROOMS_TEXT } from "@/content/admin/rooms";
import { AmenitiesGrid, RoomFieldset, RoomLegend } from "./RoomsTab.styles";
import type { RoomAmenitiesFieldProps } from "./RoomsTab.types";

export function RoomAmenitiesField({ room, onToggle }: RoomAmenitiesFieldProps) {
  return (
    <RoomFieldset>
      <RoomLegend>{ROOMS_TEXT.features}</RoomLegend>
      <AmenitiesGrid>
        {AMENITIES.map((amenity) => (
          <CheckboxField
            key={amenity}
            label={amenity}
            checked={room.has(amenity)}
            onChange={(checked) => onToggle(amenity, checked)}
          />
        ))}
      </AmenitiesGrid>
    </RoomFieldset>
  );
}
