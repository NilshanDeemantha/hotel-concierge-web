"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import { toast } from "react-toastify";
import {
  CatalogChipsGrid,
  CatalogItemBtn,
  CatalogItemName,
  CatalogItemPrice,
  CategoryTabBtn,
  CategoryTabsRow,
  CompactInput,
  CustomChargeBar,
  EmptyLineHint,
  FolioLineAmount,
  FolioLineCard,
  FolioLineControls,
  FolioLineInfo,
  FolioLinesList,
  FolioLineSub,
  FolioLineTitle,
  FrontDeskBackdrop,
  FrontDeskBody,
  FrontDeskCloseBtn,
  FrontDeskDialog,
  FrontDeskFooter,
  FrontDeskHeader,
  FrontDeskHeaderIcon,
  FrontDeskHeaderMain,
  FrontDeskSubtitle,
  FrontDeskTitle,
  IconGhostBtn,
  LedgerRow,
  LedgerSummaryBox,
  LedgerValue,
  ModalPrimaryBtn,
  ModalSecondaryBtn,
  ModalSectionCard,
  ModalSectionHeader,
  ModalSectionTitle,
  QtyBtn,
  QtyStepper,
  QtyValue,
  SmallPillBtn,
  StaySummaryLeft,
  StaySummaryPrimary,
  StaySummaryRight,
  StaySummarySecondary,
  StaySummaryStrip,
} from "@/components/admin/BookingsTab/BookingsTab.styles";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { FRONT_DESK_LIMITS, INCIDENTAL_CATALOG, type IncidentalCatalogEntry } from "@/constants/domain";
import { BOOKINGS_TEXT } from "@/content/admin/bookings";
import { ROOM_SERVICE_TEXT } from "@/content/admin/common";
import { useEscapeKey } from "@/hooks/useEscapeKey";
import { Booking } from "@/models/Booking";
import type { BookingData, FolioCategory, FolioLineItem } from "@/types/admin";
import { getErrorMessage } from "@/utils/errors";
import { formatCurrency } from "@/utils/format";

const CATEGORY_TABS: ReadonlyArray<FolioCategory> = ["minibar", "laundry", "extra_service"];

export function RoomServiceChargesModal({
  booking,
  onClose,
}: {
  booking: BookingData;
  onClose: () => void;
}) {
  const isReadOnly = booking.status !== "checked_in";
  const [busy, setBusy] = useState(false);
  const [activeCategory, setActiveCategory] = useState<FolioCategory>("minibar");
  const [items, setItems] = useState<FolioLineItem[]>(() =>
    booking.folioItems.map((item) => ({ ...item })),
  );
  const [customLabel, setCustomLabel] = useState("");
  const [customPrice, setCustomPrice] = useState("");
  const [customQty, setCustomQty] = useState("1");

  useEscapeKey(true, () => {
    if (!busy) onClose();
  });

  if (typeof document === "undefined") return null;

  const displayName = booking.checkInRegistration?.primaryGuestName || booking.guestName;
  const adults = booking.checkInRegistration?.adultsCount ?? (booking.adults || 1);
  const children = booking.checkInRegistration?.childrenCount ?? (booking.children || 0);
  const mealPlanLabel = booking.mealPlan
    ? (BOOKINGS_TEXT.mealPlans[booking.mealPlan] ?? booking.mealPlan)
    : "Bed & Breakfast";
  const catalogForTab = INCIDENTAL_CATALOG.filter((entry) => entry.category === activeCategory);

  const unpaidRoomChargesLKR = items
    .filter((item) => !item.paid)
    .reduce((sum, item) => sum + item.totalLKR, 0);
  const paidAtReceptionLKR = items
    .filter((item) => item.paid)
    .reduce((sum, item) => sum + item.totalLKR, 0);

  const titleId = `rms-charges-modal-${booking.id}`;

  function handleQuickAdd(entry: IncidentalCatalogEntry) {
    if (isReadOnly) return;
    setItems((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.code === entry.code && !item.paid && item.unitPriceLKR === entry.unitPriceLKR,
      );
      if (existingIdx >= 0) {
        return prev.map((item, idx) => {
          if (idx !== existingIdx) return item;
          const nextQty = Math.min(FRONT_DESK_LIMITS.maxItemQuantity, item.quantity + 1);
          return { ...item, quantity: nextQty, totalLKR: nextQty * item.unitPriceLKR };
        });
      }
      if (prev.length >= FRONT_DESK_LIMITS.maxFolioItems) {
        toast.error(`At most ${FRONT_DESK_LIMITS.maxFolioItems} room charge items allowed.`);
        return prev;
      }
      return [
        ...prev,
        {
          id: `${entry.code}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          category: entry.category,
          code: entry.code,
          label: entry.label,
          quantity: 1,
          unitPriceLKR: entry.unitPriceLKR,
          totalLKR: entry.unitPriceLKR,
          paid: false,
          paymentMethod: "none",
          addedAt: new Date().toISOString(),
        },
      ];
    });
  }

  function handleAddCustom() {
    if (isReadOnly) return;
    const label = customLabel.trim();
    const unitPriceLKR = Math.round(Number(customPrice));
    const quantity = Math.max(
      1,
      Math.min(FRONT_DESK_LIMITS.maxItemQuantity, Math.round(Number(customQty) || 1)),
    );
    if (!label) {
      toast.error("Enter an item or room service description.");
      return;
    }
    if (!Number.isFinite(unitPriceLKR) || unitPriceLKR <= 0) {
      toast.error("Enter a valid unit price in LKR above 0.");
      return;
    }
    if (items.length >= FRONT_DESK_LIMITS.maxFolioItems) {
      toast.error(`At most ${FRONT_DESK_LIMITS.maxFolioItems} room charge items allowed.`);
      return;
    }
    setItems((prev) => [
      ...prev,
      {
        id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        category: activeCategory,
        code: "custom",
        label,
        quantity,
        unitPriceLKR,
        totalLKR: quantity * unitPriceLKR,
        paid: false,
        paymentMethod: "none",
        addedAt: new Date().toISOString(),
      },
    ]);
    setCustomLabel("");
    setCustomPrice("");
    setCustomQty("1");
  }

  function adjustQty(id: string, delta: number) {
    if (isReadOnly) return;
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id || item.paid) return item;
        const nextQty = Math.max(
          1,
          Math.min(FRONT_DESK_LIMITS.maxItemQuantity, item.quantity + delta),
        );
        return { ...item, quantity: nextQty, totalLKR: nextQty * item.unitPriceLKR };
      }),
    );
  }

  function removeItem(id: string) {
    if (isReadOnly) return;
    setItems((prev) => prev.filter((item) => item.id !== id || item.paid));
  }

  async function handleSave() {
    if (busy || isReadOnly) return;
    setBusy(true);
    try {
      const unpaidItems = items.filter((item) => !item.paid);
      await Booking.saveRoomServiceCharges(booking.id, unpaidItems);
      toast.success(ROOM_SERVICE_TEXT.chargesSavedToast(booking.roomNumber, booking.reference));
      onClose();
    } catch (error) {
      toast.error(getErrorMessage(error, "Could not update room service charges."));
    } finally {
      setBusy(false);
    }
  }

  return createPortal(
    <FrontDeskBackdrop
      role="presentation"
      onClick={(event) => {
        if (!busy && event.target === event.currentTarget) onClose();
      }}
    >
      <FrontDeskDialog role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <FrontDeskHeader>
          <FrontDeskHeaderMain>
            <FrontDeskHeaderIcon $tone={isReadOnly ? "ok" : "brand"} aria-hidden="true">
              <Icon name="bell" size={21} strokeWidth={2} />
            </FrontDeskHeaderIcon>
            <div>
              <FrontDeskTitle id={titleId}>
                {isReadOnly
                  ? ROOM_SERVICE_TEXT.modalReadOnlyTitle(booking.roomNumber, booking.reference)
                  : ROOM_SERVICE_TEXT.modalTitle(booking.roomNumber, booking.reference)}
              </FrontDeskTitle>
              <FrontDeskSubtitle>
                {isReadOnly ? ROOM_SERVICE_TEXT.modalReadOnlySubtitle : ROOM_SERVICE_TEXT.modalSubtitle}
              </FrontDeskSubtitle>
            </div>
          </FrontDeskHeaderMain>
          <FrontDeskCloseBtn
            type="button"
            aria-label={BOOKINGS_TEXT.closeButton}
            disabled={busy}
            onClick={onClose}
          >
            <Icon name="close" size={16} strokeWidth={2.3} />
          </FrontDeskCloseBtn>
        </FrontDeskHeader>

        <FrontDeskBody>
          <StaySummaryStrip>
            <StaySummaryLeft>
              <StaySummaryPrimary>
                {displayName} · {BOOKINGS_TEXT.room(booking.roomNumber, booking.roomName || booking.roomType)}
              </StaySummaryPrimary>
              <StaySummarySecondary>
                {BOOKINGS_TEXT.stay(booking.checkIn, booking.checkOut, booking.nights)} ·{" "}
                {BOOKINGS_TEXT.party(adults, children)} · {mealPlanLabel}
              </StaySummarySecondary>
            </StaySummaryLeft>
            <StaySummaryRight>
              <Badge variant={booking.status === "checked_in" ? "accent" : "ok"} size="xs">
                {BOOKINGS_TEXT.statuses[booking.status] ?? booking.status}
              </Badge>
            </StaySummaryRight>
          </StaySummaryStrip>

          <ModalSectionCard>
            <ModalSectionHeader>
              <ModalSectionTitle>
                <Icon name="priceTag" size={15} strokeWidth={2.2} />
                <span>Minibar, laundry &amp; room service items</span>
              </ModalSectionTitle>
            </ModalSectionHeader>

            {!isReadOnly ? (
              <>
                <CategoryTabsRow>
                  {CATEGORY_TABS.map((cat) => (
                    <CategoryTabBtn
                      key={cat}
                      type="button"
                      $active={activeCategory === cat}
                      onClick={() => setActiveCategory(cat)}
                    >
                      {BOOKINGS_TEXT.categories[cat]}
                    </CategoryTabBtn>
                  ))}
                </CategoryTabsRow>

                <CatalogChipsGrid>
                  {catalogForTab.map((entry) => (
                    <CatalogItemBtn key={entry.code} type="button" onClick={() => handleQuickAdd(entry)}>
                      <CatalogItemName>{entry.label}</CatalogItemName>
                      <CatalogItemPrice>
                        <Icon name="plus" size={13} strokeWidth={2.4} />
                        <span>{formatCurrency(entry.unitPriceLKR)}</span>
                      </CatalogItemPrice>
                    </CatalogItemBtn>
                  ))}
                </CatalogChipsGrid>

                <CustomChargeBar>
                  <CompactInput
                    type="text"
                    value={customLabel}
                    placeholder={`${BOOKINGS_TEXT.customLabelPlaceholder} (${BOOKINGS_TEXT.categories[activeCategory]})`}
                    maxLength={FRONT_DESK_LIMITS.maxItemLabelChars}
                    onChange={(e) => setCustomLabel(e.target.value)}
                  />
                  <CompactInput
                    type="number"
                    min={1}
                    value={customPrice}
                    placeholder={BOOKINGS_TEXT.customPricePlaceholder}
                    onChange={(e) => setCustomPrice(e.target.value)}
                  />
                  <CompactInput
                    type="number"
                    min={1}
                    max={FRONT_DESK_LIMITS.maxItemQuantity}
                    value={customQty}
                    aria-label={BOOKINGS_TEXT.customQtyLabel}
                    onChange={(e) => setCustomQty(e.target.value)}
                  />
                  <SmallPillBtn type="button" onClick={handleAddCustom}>
                    <Icon name="plus" size={13} strokeWidth={2.4} />
                    <span>{BOOKINGS_TEXT.addChargeButton}</span>
                  </SmallPillBtn>
                </CustomChargeBar>
              </>
            ) : null}

            {items.length === 0 ? (
              <EmptyLineHint>{ROOM_SERVICE_TEXT.noChargesPosted}</EmptyLineHint>
            ) : (
              <FolioLinesList>
                {items.map((item) => (
                  <FolioLineCard key={item.id}>
                    <FolioLineInfo>
                      <FolioLineTitle>
                        <span>{item.label}</span>
                        <Badge variant="brand" size="xs">
                          {BOOKINGS_TEXT.categories[item.category]}
                        </Badge>
                      </FolioLineTitle>
                      <FolioLineSub>
                        {item.quantity} × {formatCurrency(item.unitPriceLKR)}
                      </FolioLineSub>
                    </FolioLineInfo>

                    <FolioLineControls>
                      {!isReadOnly && !item.paid ? (
                        <QtyStepper>
                          <QtyBtn
                            type="button"
                            aria-label="Decrease quantity"
                            disabled={item.quantity <= 1}
                            onClick={() => adjustQty(item.id, -1)}
                          >
                            −
                          </QtyBtn>
                          <QtyValue>{item.quantity}</QtyValue>
                          <QtyBtn
                            type="button"
                            aria-label="Increase quantity"
                            disabled={item.quantity >= FRONT_DESK_LIMITS.maxItemQuantity}
                            onClick={() => adjustQty(item.id, 1)}
                          >
                            +
                          </QtyBtn>
                        </QtyStepper>
                      ) : null}

                      <Badge variant={item.paid ? "ok" : "neutral"} size="xs">
                        {item.paid ? ROOM_SERVICE_TEXT.paidLockedBadge : ROOM_SERVICE_TEXT.dueAtCheckoutBadge}
                      </Badge>

                      <FolioLineAmount>{formatCurrency(item.totalLKR)}</FolioLineAmount>

                      {!isReadOnly && !item.paid ? (
                        <IconGhostBtn
                          type="button"
                          aria-label={`Remove ${item.label}`}
                          onClick={() => removeItem(item.id)}
                        >
                          <Icon name="trash" size={15} strokeWidth={2} />
                        </IconGhostBtn>
                      ) : null}
                    </FolioLineControls>
                  </FolioLineCard>
                ))}
              </FolioLinesList>
            )}

            <LedgerSummaryBox>
              {paidAtReceptionLKR > 0 ? (
                <LedgerRow>
                  <span>{ROOM_SERVICE_TEXT.paidAtReceptionLabel}</span>
                  <LedgerValue>{formatCurrency(paidAtReceptionLKR)}</LedgerValue>
                </LedgerRow>
              ) : null}
              <LedgerRow $bold>
                <span>{ROOM_SERVICE_TEXT.roomTabTotalLabel}</span>
                <span>{formatCurrency(unpaidRoomChargesLKR)}</span>
              </LedgerRow>
            </LedgerSummaryBox>
          </ModalSectionCard>
        </FrontDeskBody>

        <FrontDeskFooter>
          <ModalSecondaryBtn type="button" disabled={busy} onClick={onClose}>
            {BOOKINGS_TEXT.closeButton}
          </ModalSecondaryBtn>
          {!isReadOnly ? (
            <ModalPrimaryBtn type="button" $tone="brand" disabled={busy} onClick={() => void handleSave()}>
              <Icon name="check" size={16} strokeWidth={2.3} />
              <span>{busy ? ROOM_SERVICE_TEXT.savingChargesButton : ROOM_SERVICE_TEXT.saveChargesButton}</span>
            </ModalPrimaryBtn>
          ) : null}
        </FrontDeskFooter>
      </FrontDeskDialog>
    </FrontDeskBackdrop>,
    document.body,
  );
}
