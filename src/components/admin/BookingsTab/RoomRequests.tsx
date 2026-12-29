import { useState, type FormEvent } from "react";
import { toast } from "react-toastify";
import { Icon } from "@/components/ui/Icon";
import { COMMON_ROOM_REQUESTS, MAX_ROOM_REQUEST_CHARS } from "@/constants/domain";
import { BOOKINGS_TEXT } from "@/content/admin/bookings";
import { changeRoomRequest } from "@/services/admin.service";
import type { BookingData } from "@/types/admin";
import { getErrorMessage } from "@/utils/errors";
import {
  RequestAddButton,
  RequestForm,
  RequestInput,
  RequestRemoveButton,
  RequestRow,
  RequestsBox,
  RequestsLabel,
  RequestTag,
  RequestTags,
} from "./BookingsTab.styles";

/** What the guest wants ready in the room. Cleaning staff see it on the room; Xenia adds to the same list. */
export function RoomRequests({ booking }: { booking: BookingData }) {
  const [saving, setSaving] = useState(false);
  const [writing, setWriting] = useState(false);
  const [text, setText] = useState("");
  const { id, roomRequests } = booking;
  const saved = roomRequests.map((request) => request.toLowerCase());

  async function change(request: string, add: boolean) {
    setSaving(true);
    try {
      await changeRoomRequest(id, request, add);
      return true;
    } catch (error) {
      toast.error(getErrorMessage(error, BOOKINGS_TEXT.requestFailed));
      return false;
    } finally {
      setSaving(false);
    }
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!(await change(text, true))) return;
    setText("");
    setWriting(false);
  }

  return (
    <RequestsBox>
      <RequestsLabel>{BOOKINGS_TEXT.roomRequests}</RequestsLabel>
      {roomRequests.length > 0 ? (
        <RequestTags>
          {roomRequests.map((request) => (
            <RequestTag key={request}>
              {request}
              <RequestRemoveButton
                type="button"
                aria-label={BOOKINGS_TEXT.removeRequest(request)}
                disabled={saving}
                onClick={() => void change(request, false)}
              >
                <Icon name="close" size={13} strokeWidth={2.4} />
              </RequestRemoveButton>
            </RequestTag>
          ))}
        </RequestTags>
      ) : null}
      <RequestRow>
        {COMMON_ROOM_REQUESTS.filter((request) => !saved.includes(request.toLowerCase())).map((request) => (
          <RequestAddButton key={request} type="button" disabled={saving} onClick={() => void change(request, true)}>
            <Icon name="plus" size={13} strokeWidth={2.4} />
            {request}
          </RequestAddButton>
        ))}
        <RequestAddButton
          type="button"
          aria-expanded={writing}
          disabled={saving}
          onClick={() => setWriting((open) => !open)}
        >
          <Icon name={writing ? "close" : "plus"} size={13} strokeWidth={2.4} />
          {BOOKINGS_TEXT.otherRequest}
        </RequestAddButton>
      </RequestRow>
      {writing ? (
        <RequestForm onSubmit={(event) => void handleSubmit(event)}>
          <RequestInput
            value={text}
            maxLength={MAX_ROOM_REQUEST_CHARS}
            placeholder={BOOKINGS_TEXT.requestPlaceholder}
            aria-label={BOOKINGS_TEXT.requestLabel}
            autoFocus
            onChange={(event) => setText(event.target.value)}
          />
          <RequestAddButton type="submit" disabled={saving || !text.trim()}>
            {BOOKINGS_TEXT.addRequest}
          </RequestAddButton>
        </RequestForm>
      ) : null}
    </RequestsBox>
  );
}
