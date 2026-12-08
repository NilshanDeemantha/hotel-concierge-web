import { StatusNotice } from "@/components/ui/StatusNotice";
import { ROOMS_TEXT } from "@/content/admin/rooms";
import {
  HiddenFileInput,
  PhotoRemoveButton,
  PhotoThumbFrame,
  PhotoThumbItem,
  PhotoThumbsGrid,
  PhotoUploadLabel,
  RoomFieldset,
  RoomLegend,
} from "./RoomsTab.styles";
import type { RoomPhotosFieldProps } from "./RoomsTab.types";

export function RoomPhotosField({ room, uploadingCount, onAddPhotos, onRemovePhoto }: RoomPhotosFieldProps) {
  return (
    <RoomFieldset>
      <RoomLegend>{ROOMS_TEXT.photos}</RoomLegend>
      <StatusNotice tone="mutedSm">
        {ROOMS_TEXT.photosHint} {ROOMS_TEXT.photosCount(room.photos.length)}
      </StatusNotice>
      <PhotoThumbsGrid>
        {room.photos.map((url, index) => (
          <PhotoThumbItem key={url}>
            <PhotoThumbFrame src={url} alt={ROOMS_TEXT.photoAlt(index + 1)} sizes="100px" />
            <PhotoRemoveButton
              type="button"
              aria-label={ROOMS_TEXT.removePhoto(index + 1)}
              onClick={() => onRemovePhoto(url)}
            >
              ×
            </PhotoRemoveButton>
          </PhotoThumbItem>
        ))}
      </PhotoThumbsGrid>
      {room.canAddPhotos(uploadingCount) ? (
        <PhotoUploadLabel>
          {uploadingCount > 0 ? ROOMS_TEXT.uploading : ROOMS_TEXT.addPhotos}
          <HiddenFileInput type="file" accept="image/*" multiple onChange={onAddPhotos} />
        </PhotoUploadLabel>
      ) : null}
    </RoomFieldset>
  );
}
