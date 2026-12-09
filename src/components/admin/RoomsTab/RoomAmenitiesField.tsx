import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CheckboxField } from "@/components/ui/CheckboxField";
import { AMENITY_GROUPS, ROOM_TYPE_DEFAULT_AMENITIES } from "@/constants/domain";
import { ROOMS_TEXT } from "@/content/admin/rooms";
import {
  AmenitiesGroupCard,
  AmenitiesGroupGrid,
  AmenitiesGroupTitle,
  AmenitiesGroupsList,
  AmenitiesHeaderActions,
  AmenitiesHeaderBar,
  AmenitiesHint,
  RoomFieldset,
  RoomLegend,
} from "./RoomsTab.styles";
import type { RoomAmenitiesFieldProps } from "./RoomsTab.types";

export function RoomAmenitiesField({ room, isExisting, onToggle, onApplyDefaults }: RoomAmenitiesFieldProps) {
  const defaultsForType = ROOM_TYPE_DEFAULT_AMENITIES[room.type];
  const matchesDefaults =
    room.amenities.length === defaultsForType.length &&
    defaultsForType.every((amenity) => room.has(amenity));

  return (
    <RoomFieldset>
      <AmenitiesHeaderBar>
        <div>
          <RoomLegend>{ROOMS_TEXT.features}</RoomLegend>
          <AmenitiesHint>
            {isExisting ? ROOMS_TEXT.featuresHintEdit(room.type) : ROOMS_TEXT.featuresHintNew(room.type)}
          </AmenitiesHint>
        </div>
        <AmenitiesHeaderActions>
          <Badge variant="brand" size="sm">
            {ROOMS_TEXT.featuresSelected(room.amenities.length)}
          </Badge>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={matchesDefaults}
            onClick={onApplyDefaults}
          >
            {ROOMS_TEXT.applyDefaults(room.type)}
          </Button>
        </AmenitiesHeaderActions>
      </AmenitiesHeaderBar>

      <AmenitiesGroupsList>
        {AMENITY_GROUPS.map(({ group, items }) => {
          const selectedCount = items.filter((item) => room.has(item)).length;
          return (
            <AmenitiesGroupCard key={group}>
              <AmenitiesGroupTitle>
                <span>{group}</span>
                <span>
                  {selectedCount}/{items.length}
                </span>
              </AmenitiesGroupTitle>
              <AmenitiesGroupGrid>
                {items.map((amenity) => (
                  <CheckboxField
                    key={amenity}
                    label={amenity}
                    checked={room.has(amenity)}
                    onChange={(checked) => onToggle(amenity, checked)}
                  />
                ))}
              </AmenitiesGroupGrid>
            </AmenitiesGroupCard>
          );
        })}
      </AmenitiesGroupsList>
    </RoomFieldset>
  );
}
