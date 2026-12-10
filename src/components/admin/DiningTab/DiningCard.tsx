"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import { toast } from "react-toastify";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { DINING_TEXT } from "@/content/admin/dining";
import { useEscapeKey } from "@/hooks/useEscapeKey";
import { DiningRequest } from "@/models/DiningRequest";
import type { DiningRequestData } from "@/types/admin";
import { getErrorMessage } from "@/utils/errors";
import { formatShortDateTime } from "@/utils/format";
import {
  ConfirmActionsRow,
  ConfirmBackdrop,
  ConfirmCancelButton,
  ConfirmDialogBody,
  ConfirmDialogHeader,
  ConfirmDialogInner,
  ConfirmDialogSubtitle,
  ConfirmDialogSurface,
  ConfirmDialogTitle,
  ConfirmIconCircle,
  ConfirmProceedButton,
  ConfirmSummaryCard,
  ConfirmWarningNotice,
  DiningActionButton,
  DiningCardFrame,
  DiningDishItem,
  DiningDishList,
  DiningDishMeta,
  DiningDishName,
  DiningDishPrepTag,
  DiningDishRow,
  DiningFooter,
  DiningFooterMeta,
  DiningGuestLine,
  DiningHeaderRow,
  DiningIdentity,
  DiningPhaseBanner,
  DiningPlacedAt,
  DiningReference,
  DiningRoomNote,
  DiningScheduleBox,
  DiningScheduleCell,
  DiningScheduleGrid,
  DiningScheduleLabel,
  DiningScheduleValue,
  DiningStatusBadge,
  DiningTagsRow,
  SpecialRequestBox,
  SpecialRequestLabel,
} from "./DiningTab.styles";
import { DINING_STATUS_BADGE, formatCountdown, formatKitchenClock, resolveDiningStage } from "./dining.utils";

type ConfirmAction = "start" | "complete" | null;

/** Displays a single guest dining request with prep schedule, dishes, and confirmed kitchen status actions. */
export function DiningCard({ request, nowMs }: { request: DiningRequestData; nowMs: number }) {
  const [busy, setBusy] = useState(false);
  const [confirmAction, setConfirmAction] = useState<ConfirmAction>(null);

  useEscapeKey(Boolean(confirmAction), () => {
    if (!busy) setConfirmAction(null);
  });

  const hasSchedule = Boolean(request.requestedFor || request.prepStartAt || request.prepMinutes > 0);
  const prepStartMs = request.prepStartAt?.getTime() ?? 0;
  const stage = resolveDiningStage(request, nowMs);
  const waitingForCutoff = stage === "upcoming";
  const readyToPrepare = stage === "waiting";

  async function handleConfirm() {
    if (busy || !confirmAction) return;
    setBusy(true);
    try {
      if (confirmAction === "start") {
        await DiningRequest.startPreparing(request.id);
        toast.success(DINING_TEXT.startedToast(request.reference));
      } else {
        await DiningRequest.markServed(request.id);
        toast.success(DINING_TEXT.completedToast(request.reference));
      }
      setConfirmAction(null);
    } catch (error) {
      toast.error(getErrorMessage(error, DINING_TEXT.updateFailed));
    } finally {
      setBusy(false);
    }
  }

  const serveClock = formatKitchenClock(request.requestedFor, nowMs);
  const prepStartClock = formatKitchenClock(request.prepStartAt, nowMs);
  const serviceLabel = request.service === "room" ? DINING_TEXT.room(request.roomNumber) : DINING_TEXT.restaurant;
  const dishSummary = request.items.map((item) => item.name).join(", ");
  const dialogTitleId = `dining-confirm-${request.id}`;

  return (
    <>
      <DiningCardFrame>
        <DiningHeaderRow>
          <DiningIdentity>
            <DiningReference>{request.reference}</DiningReference>
            <DiningPlacedAt>{DINING_TEXT.placed(formatShortDateTime(request.createdAt))}</DiningPlacedAt>
          </DiningIdentity>
          <DiningStatusBadge variant={DINING_STATUS_BADGE[stage]}>
            {DINING_TEXT.statuses[stage]}
          </DiningStatusBadge>
        </DiningHeaderRow>

        <DiningTagsRow>
          <Badge variant="brand">{DINING_TEXT.meals[request.meal] ?? request.meal}</Badge>
          <Badge variant="neutral">{serviceLabel}</Badge>
          {request.service !== "room" && request.roomNumber ? (
            <DiningRoomNote>{DINING_TEXT.forRoom(request.roomNumber)}</DiningRoomNote>
          ) : null}
        </DiningTagsRow>

        <DiningGuestLine>
          {request.guestName}
          {request.bookingReference ? ` · ${DINING_TEXT.booking(request.bookingReference)}` : null}
        </DiningGuestLine>

        {hasSchedule ? (
          <DiningScheduleBox>
            <DiningScheduleGrid>
              <DiningScheduleCell>
                <DiningScheduleLabel>{DINING_TEXT.serveAtLabel}</DiningScheduleLabel>
                <DiningScheduleValue>{serveClock}</DiningScheduleValue>
              </DiningScheduleCell>
              <DiningScheduleCell>
                <DiningScheduleLabel>{DINING_TEXT.prepStartLabel}</DiningScheduleLabel>
                <DiningScheduleValue>{prepStartClock}</DiningScheduleValue>
              </DiningScheduleCell>
              <DiningScheduleCell>
                <DiningScheduleLabel>{DINING_TEXT.prepTimeLabel}</DiningScheduleLabel>
                <DiningScheduleValue>
                  {request.prepMinutes > 0 ? DINING_TEXT.prepDuration(request.prepMinutes) : "—"}
                </DiningScheduleValue>
              </DiningScheduleCell>
            </DiningScheduleGrid>

            {request.status === "requested" && request.prepStartAt ? (
              waitingForCutoff ? (
                <DiningPhaseBanner $tone="waiting">
                  <Icon name="clock" size={13} strokeWidth={2.2} className="shrink-0" />
                  <span>{DINING_TEXT.changeWindowOpen(prepStartClock, formatCountdown(prepStartMs, nowMs))}</span>
                </DiningPhaseBanner>
              ) : (
                <DiningPhaseBanner $tone="ready">
                  <Icon name="cooking" size={13} strokeWidth={2.2} className="shrink-0" />
                  <span>{DINING_TEXT.readyToPrepare(prepStartClock)}</span>
                </DiningPhaseBanner>
              )
            ) : request.status === "preparing" && request.prepStartedAt ? (
              <DiningPhaseBanner $tone="preparing">
                <Icon name="cooking" size={13} strokeWidth={2.2} className="shrink-0" />
                <span>{DINING_TEXT.preparingSince(formatKitchenClock(request.prepStartedAt, nowMs))}</span>
              </DiningPhaseBanner>
            ) : request.status === "served" && request.servedAt ? (
              <DiningPhaseBanner $tone="ok">
                <Icon name="check" size={13} strokeWidth={2.4} className="shrink-0" />
                <span>{DINING_TEXT.completedAt(formatKitchenClock(request.servedAt, nowMs))}</span>
              </DiningPhaseBanner>
            ) : null}
          </DiningScheduleBox>
        ) : null}

        <DiningDishList>
          {request.items.map((item) => (
            <DiningDishItem key={item.name}>
              <DiningDishRow>
                <DiningDishName>{item.name}</DiningDishName>
                <DiningDishMeta>
                  {item.prepMinutes > 0 ? (
                    <DiningDishPrepTag>{DINING_TEXT.prepMinutes(item.prepMinutes)}</DiningDishPrepTag>
                  ) : null}
                  <span>{DINING_TEXT.courses[item.course] ?? item.course}</span>
                </DiningDishMeta>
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
          <DiningFooterMeta>
            <span>{DINING_TEXT.dishCount(request.items.length)}</span>
            <span>{serviceLabel}</span>
          </DiningFooterMeta>

          {request.status === "requested" ? (
            <DiningActionButton
              type="button"
              $tone={readyToPrepare ? "primary" : "subtle"}
              disabled={busy}
              onClick={() => setConfirmAction("start")}
            >
              <Icon name="cooking" size={16} strokeWidth={2.2} />
              <span>
                {busy
                  ? DINING_TEXT.startingAction
                  : readyToPrepare
                    ? DINING_TEXT.startPreparingAction
                    : DINING_TEXT.startEarlyAction}
              </span>
            </DiningActionButton>
          ) : request.status === "preparing" ? (
            <DiningActionButton
              type="button"
              $tone="complete"
              disabled={busy}
              onClick={() => setConfirmAction("complete")}
            >
              <Icon name="check" size={16} strokeWidth={2.4} />
              <span>{busy ? DINING_TEXT.completingAction : DINING_TEXT.completeOrderAction}</span>
            </DiningActionButton>
          ) : null}
        </DiningFooter>
      </DiningCardFrame>

      {confirmAction && typeof document !== "undefined"
        ? createPortal(
            <ConfirmBackdrop
              role="presentation"
              onClick={(event) => {
                if (!busy && event.target === event.currentTarget) setConfirmAction(null);
              }}
            >
              <ConfirmDialogSurface role="dialog" aria-modal="true" aria-labelledby={dialogTitleId}>
                <ConfirmDialogInner>
                  <ConfirmDialogHeader>
                    <ConfirmIconCircle
                      $tone={confirmAction === "complete" ? "ok" : waitingForCutoff ? "warning" : "brand"}
                      aria-hidden="true"
                    >
                      <Icon name={confirmAction === "complete" ? "check" : "cooking"} size={20} strokeWidth={2.2} />
                    </ConfirmIconCircle>
                    <div className="min-w-0">
                      <ConfirmDialogTitle id={dialogTitleId}>
                        {confirmAction === "complete"
                          ? DINING_TEXT.confirmCompleteTitle(request.reference)
                          : waitingForCutoff
                            ? DINING_TEXT.confirmStartEarlyTitle(request.reference)
                            : DINING_TEXT.confirmStartTitle(request.reference)}
                      </ConfirmDialogTitle>
                      <ConfirmDialogSubtitle>
                        {request.guestName} · {serviceLabel}
                      </ConfirmDialogSubtitle>
                    </div>
                  </ConfirmDialogHeader>

                  {dishSummary ? <ConfirmSummaryCard>{dishSummary}</ConfirmSummaryCard> : null}

                  {confirmAction === "start" && waitingForCutoff ? (
                    <ConfirmWarningNotice>{DINING_TEXT.confirmStartEarlyWarning(prepStartClock)}</ConfirmWarningNotice>
                  ) : (
                    <ConfirmDialogBody>
                      {confirmAction === "complete" ? DINING_TEXT.confirmCompleteBody : DINING_TEXT.confirmStartBody}
                    </ConfirmDialogBody>
                  )}

                  <ConfirmActionsRow>
                    <ConfirmCancelButton type="button" disabled={busy} onClick={() => setConfirmAction(null)}>
                      {DINING_TEXT.confirmCancelButton}
                    </ConfirmCancelButton>
                    <ConfirmProceedButton
                      type="button"
                      $tone={confirmAction === "complete" ? "complete" : "primary"}
                      disabled={busy}
                      onClick={() => void handleConfirm()}
                    >
                      <Icon name={confirmAction === "complete" ? "check" : "cooking"} size={15} strokeWidth={2.2} />
                      <span>
                        {busy
                          ? confirmAction === "complete"
                            ? DINING_TEXT.completingAction
                            : DINING_TEXT.startingAction
                          : confirmAction === "complete"
                            ? DINING_TEXT.confirmCompleteButton
                            : DINING_TEXT.confirmStartButton}
                      </span>
                    </ConfirmProceedButton>
                  </ConfirmActionsRow>
                </ConfirmDialogInner>
              </ConfirmDialogSurface>
            </ConfirmBackdrop>,
            document.body,
          )
        : null}
    </>
  );
}
