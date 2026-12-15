"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import { toast } from "react-toastify";
import { Badge } from "@/components/ui/Badge";
import { CheckboxField } from "@/components/ui/CheckboxField";
import { Icon } from "@/components/ui/Icon";
import { SelectField } from "@/components/ui/SelectField";
import { TextareaField } from "@/components/ui/TextareaField";
import { TextField } from "@/components/ui/TextField";
import { FRONT_DESK_LIMITS, INCIDENTAL_CATALOG, type IncidentalCatalogEntry } from "@/constants/domain";
import { BOOKINGS_TEXT } from "@/content/admin/bookings";
import { useEscapeKey } from "@/hooks/useEscapeKey";
import { Booking } from "@/models/Booking";
import type { BookingData, FolioCategory, FolioLineItem, FrontDeskPaymentMethod } from "@/types/admin";
import { getErrorMessage } from "@/utils/errors";
import { formatCurrency, formatShortDateTime } from "@/utils/format";
import {
  BannerIcon,
  CatalogChipsGrid,
  CatalogItemBtn,
  CatalogItemName,
  CatalogItemPrice,
  CategoryTabBtn,
  CategoryTabsRow,
  CompactInput,
  CustomChargeBar,
  DetailPair,
  DetailPairsGrid,
  DetailTerm,
  DetailValue,
  EmptyLineHint,
  FolioLineAmount,
  FolioLineCard,
  FolioLineControls,
  FolioLineInfo,
  FolioLinesList,
  FolioLineSub,
  FolioLineTitle,
  FormGridTwo,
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
  InfoBanner,
  LedgerRow,
  LedgerSummaryBox,
  LedgerValue,
  ModalPrimaryBtn,
  ModalSecondaryBtn,
  ModalSectionCard,
  ModalSectionHeader,
  ModalSectionTitle,
  PaidToggleBtn,
  PolicyCheckBoxCard,
  QtyBtn,
  QtyStepper,
  QtyValue,
  SmallPillBtn,
  StaySummaryLeft,
  StaySummaryPrimary,
  StaySummaryRight,
  StaySummarySecondary,
  StaySummaryStrip,
  StaySummaryTotal,
} from "./BookingsTab.styles";
import { type BookingDiningSummary, computeFolioTotals } from "./bookings.utils";

export type FolioModalMode = "folio" | "checkout" | "receipt";

const CATEGORY_TABS: ReadonlyArray<FolioCategory> = ["minibar", "laundry", "extra_service"];

const PAYMENT_METHOD_OPTIONS: ReadonlyArray<{ value: "cash" | "card_pos"; label: string }> = [
  { value: "cash", label: BOOKINGS_TEXT.paymentMethods.cash },
  { value: "card_pos", label: BOOKINGS_TEXT.paymentMethods.card_pos },
];

export function FolioCheckoutModal({
  booking,
  mode,
  diningSummary,
  todayIso,
  onClose,
}: {
  booking: BookingData;
  mode: FolioModalMode;
  diningSummary: BookingDiningSummary;
  todayIso: string;
  onClose: () => void;
}) {
  const isReadOnly = mode === "receipt" || booking.status !== "checked_in";
  const [busy, setBusy] = useState(false);
  const [activeCategory, setActiveCategory] = useState<FolioCategory>("minibar");
  const [items, setItems] = useState<FolioLineItem[]>(() => booking.folioItems.map((item) => ({ ...item })));
  const [settledDiningIds, setSettledDiningIds] = useState<string[]>(() => [...booking.settledDiningIds]);

  // Custom item fields
  const [customLabel, setCustomLabel] = useState("");
  const [customPrice, setCustomPrice] = useState("");
  const [customQty, setCustomQty] = useState("1");

  // Check-out settlement fields
  const [discountRaw, setDiscountRaw] = useState(
    booking.checkoutSettlement?.discountLKR ? String(booking.checkoutSettlement.discountLKR) : "",
  );
  const [discountReason, setDiscountReason] = useState(booking.checkoutSettlement?.discountReason ?? "");
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "card_pos">(
    booking.checkoutSettlement?.paymentMethod === "card_pos" ? "card_pos" : "cash",
  );
  const [paymentReference, setPaymentReference] = useState(booking.checkoutSettlement?.paymentReference ?? "");
  const [checkoutNotes, setCheckoutNotes] = useState(booking.checkoutSettlement?.notes ?? "");
  const [paymentConfirmed, setPaymentConfirmed] = useState(false);
  const [keysReturned, setKeysReturned] = useState(false);

  useEscapeKey(true, () => {
    if (!busy) onClose();
  });

  if (typeof document === "undefined") return null;

  const discountInputLKR = Math.max(0, Math.round(Number(discountRaw) || 0));
  const totals = computeFolioTotals({
    extraOrders: diningSummary.extraOrders,
    folioItems: items,
    settledDiningIds,
    discountLKR: mode === "receipt" ? (booking.checkoutSettlement?.discountLKR ?? 0) : discountInputLKR,
  });

  const planCode = booking.mealPlan || "BB";
  const mealPlanLabel = BOOKINGS_TEXT.mealPlans[planCode] ?? planCode;
  const mealAllowanceHint = BOOKINGS_TEXT.mealPlanAllowanceHint[planCode] ?? "";
  const roomDisplay = BOOKINGS_TEXT.room(booking.roomNumber, booking.roomName || booking.roomType);
  const catalogForTab = INCIDENTAL_CATALOG.filter((entry) => entry.category === activeCategory);
  const isEarlyCheckout = Boolean(
    mode === "checkout" && todayIso && booking.checkOut && todayIso < booking.checkOut,
  );
  const reg = booking.checkInRegistration;
  const settlement = booking.checkoutSettlement;
  const titleId = `folio-modal-${booking.id}`;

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
        toast.error(`At most ${FRONT_DESK_LIMITS.maxFolioItems} incidental items allowed.`);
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
    const quantity = Math.max(1, Math.min(FRONT_DESK_LIMITS.maxItemQuantity, Math.round(Number(customQty) || 1)));
    if (!label) {
      toast.error("Enter an item or service description.");
      return;
    }
    if (!Number.isFinite(unitPriceLKR) || unitPriceLKR <= 0) {
      toast.error("Enter a valid unit price in LKR above 0.");
      return;
    }
    if (items.length >= FRONT_DESK_LIMITS.maxFolioItems) {
      toast.error(`At most ${FRONT_DESK_LIMITS.maxFolioItems} incidental items allowed.`);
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
        if (item.id !== id) return item;
        const nextQty = Math.max(1, Math.min(FRONT_DESK_LIMITS.maxItemQuantity, item.quantity + delta));
        return { ...item, quantity: nextQty, totalLKR: nextQty * item.unitPriceLKR };
      }),
    );
  }

  function toggleItemPaid(id: string) {
    if (isReadOnly) return;
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextPaid = !item.paid;
        const nextMethod: FrontDeskPaymentMethod = nextPaid ? "cash" : "none";
        return { ...item, paid: nextPaid, paymentMethod: nextMethod };
      }),
    );
  }

  function removeItem(id: string) {
    if (isReadOnly) return;
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  function toggleDiningPaid(diningId: string) {
    if (isReadOnly) return;
    setSettledDiningIds((prev) =>
      prev.includes(diningId) ? prev.filter((id) => id !== diningId) : [...prev, diningId],
    );
  }

  async function handleSaveFolio() {
    if (busy) return;
    setBusy(true);
    try {
      await Booking.saveFolio(booking.id, items, settledDiningIds);
      toast.success(BOOKINGS_TEXT.folioSavedToast(booking.reference));
      onClose();
    } catch (error) {
      toast.error(getErrorMessage(error, "Could not save folio charges."));
    } finally {
      setBusy(false);
    }
  }

  async function handleCompleteCheckOut() {
    if (busy) return;
    setBusy(true);
    try {
      const settledSet = new Set(settledDiningIds);
      const alreadyPaidDiningLKR = diningSummary.extraOrders
        .filter((o) => settledSet.has(o.request.id))
        .reduce((sum, o) => sum + o.billableLKR, 0);

      await Booking.checkOut(booking.id, {
        folioItems: items,
        extraDiningOrderIds: diningSummary.extraOrders.map((o) => o.request.id),
        alreadySettledDiningIds: settledDiningIds,
        extraDiningLKR: diningSummary.extraDiningLKR,
        alreadyPaidDiningLKR,
        discountLKR: discountInputLKR,
        discountReason,
        paymentMethod: totals.balanceDueLKR > 0 ? paymentMethod : "none",
        paymentReference,
        keysReturned,
        paymentConfirmed: totals.balanceDueLKR === 0 || paymentConfirmed,
        notes: checkoutNotes,
        todayIso: todayIso || booking.checkOut,
      });
      toast.success(BOOKINGS_TEXT.checkOutSuccessToast(booking.reference));
      onClose();
    } catch (error) {
      toast.error(getErrorMessage(error, "Could not complete check-out."));
    } finally {
      setBusy(false);
    }
  }

  const headerTitle =
    mode === "folio"
      ? BOOKINGS_TEXT.folioModalTitle(booking.reference)
      : mode === "checkout"
        ? BOOKINGS_TEXT.checkOutModalTitle(booking.reference)
        : BOOKINGS_TEXT.receiptModalTitle(booking.reference);

  const headerSubtitle =
    mode === "folio"
      ? BOOKINGS_TEXT.folioModalSubtitle
      : mode === "checkout"
        ? BOOKINGS_TEXT.checkOutModalSubtitle
        : BOOKINGS_TEXT.receiptModalSubtitle;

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
            <FrontDeskHeaderIcon $tone={mode === "checkout" || mode === "receipt" ? "ok" : "accent"} aria-hidden="true">
              <Icon name="receipt" size={21} strokeWidth={2} />
            </FrontDeskHeaderIcon>
            <div>
              <FrontDeskTitle id={titleId}>{headerTitle}</FrontDeskTitle>
              <FrontDeskSubtitle>{headerSubtitle}</FrontDeskSubtitle>
            </div>
          </FrontDeskHeaderMain>
          <FrontDeskCloseBtn type="button" aria-label={BOOKINGS_TEXT.closeButton} disabled={busy} onClick={onClose}>
            <Icon name="close" size={16} strokeWidth={2.3} />
          </FrontDeskCloseBtn>
        </FrontDeskHeader>

        <FrontDeskBody>
          {/* Guest Registration Summary (shown when checked in or on final receipt) */}
          {reg ? (
            <ModalSectionCard>
              <ModalSectionHeader>
                <ModalSectionTitle>
                  <Icon name="idCard" size={15} strokeWidth={2.2} />
                  <span>{BOOKINGS_TEXT.sectionRegistrationSummary}</span>
                </ModalSectionTitle>
                <Badge variant={booking.status === "checked_out" ? "ok" : "accent"} size="xs">
                  {BOOKINGS_TEXT.statuses[booking.status] ?? booking.status}
                </Badge>
              </ModalSectionHeader>
              <DetailPairsGrid>
                {reg.adultGuests.map((adult, idx) => (
                  <DetailPair key={adult.id}>
                    <DetailTerm>
                      {BOOKINGS_TEXT.adultCardTitle(idx)} · {BOOKINGS_TEXT.idTypes[adult.idType] ?? adult.idType}
                    </DetailTerm>
                    <DetailValue>
                      {adult.fullName} · {adult.idNumber} ({adult.nationality}
                      {adult.passportExpiry ? `, exp. ${adult.passportExpiry}` : ""}) · {adult.phone}
                      {adult.email ? ` · ${adult.email}` : ""}
                    </DetailValue>
                  </DetailPair>
                ))}
                <DetailPair>
                  <DetailTerm>Headcount &amp; keys issued</DetailTerm>
                  <DetailValue>
                    {BOOKINGS_TEXT.party(reg.adultsCount, reg.childrenCount)} · {reg.keyCardsIssued}{" "}
                    {reg.keyCardsIssued === 1 ? "key card" : "key cards"}
                    {reg.vehicleNumber ? ` · Vehicle ${reg.vehicleNumber}` : ""}
                    {booking.checkedInAt ? ` · In ${formatShortDateTime(booking.checkedInAt)}` : ""}
                  </DetailValue>
                </DetailPair>
                {reg.childGuests.length > 0 ? (
                  <DetailPair>
                    <DetailTerm>Registered children</DetailTerm>
                    <DetailValue>
                      {reg.childGuests
                        .map((c, idx) => `${c.fullName || `Child ${idx + 1}`}${c.ageOrNote ? ` (${c.ageOrNote})` : ""}`)
                        .join(", ")}
                    </DetailValue>
                  </DetailPair>
                ) : null}
                {reg.notes ? (
                  <DetailPair>
                    <DetailTerm>Front-desk notes</DetailTerm>
                    <DetailValue>{reg.notes}</DetailValue>
                  </DetailPair>
                ) : null}
              </DetailPairsGrid>
            </ModalSectionCard>
          ) : null}

          {/* 1. Pre-paid Accommodation & Meal Package */}
          <ModalSectionCard>
            <ModalSectionHeader>
              <ModalSectionTitle>
                <Icon name="bed" size={15} strokeWidth={2.2} />
                <span>{BOOKINGS_TEXT.sectionStayPackage}</span>
              </ModalSectionTitle>
              <Badge variant="ok" size="xs">
                {BOOKINGS_TEXT.packagePaidBadge}
              </Badge>
            </ModalSectionHeader>
            <StaySummaryStrip>
              <StaySummaryLeft>
                <StaySummaryPrimary>
                  {roomDisplay} · {mealPlanLabel}
                </StaySummaryPrimary>
                <StaySummarySecondary>
                  {BOOKINGS_TEXT.stay(booking.checkIn, booking.checkOut, booking.nights)}
                  {mealAllowanceHint ? ` · ${mealAllowanceHint}` : ""}
                </StaySummarySecondary>
              </StaySummaryLeft>
              <StaySummaryRight>
                <StaySummaryTotal>{formatCurrency(booking.totalLKR)}</StaySummaryTotal>
              </StaySummaryRight>
            </StaySummaryStrip>
          </ModalSectionCard>

          {/* 2. Extra Dining Orders (Outside Booking Meal Package) */}
          <ModalSectionCard>
            <ModalSectionHeader>
              <ModalSectionTitle>
                <Icon name="dining" size={15} strokeWidth={2.2} />
                <span>{BOOKINGS_TEXT.sectionExtraDining}</span>
              </ModalSectionTitle>
              {diningSummary.includedOrders.length > 0 ? (
                <Badge variant="brand" size="xs">
                  {BOOKINGS_TEXT.includedMealsSummary(diningSummary.includedOrders.length, mealPlanLabel)}
                </Badge>
              ) : null}
            </ModalSectionHeader>

            {mode === "checkout" && diningSummary.openKitchenCount > 0 ? (
              <InfoBanner $tone="warning">
                <BannerIcon name="cooking" size={16} strokeWidth={2.1} />
                <span>{BOOKINGS_TEXT.activeDiningWarning(diningSummary.openKitchenCount)}</span>
              </InfoBanner>
            ) : null}

            {diningSummary.extraOrders.length === 0 ? (
              <EmptyLineHint>{BOOKINGS_TEXT.noExtraDining}</EmptyLineHint>
            ) : (
              <FolioLinesList>
                {diningSummary.extraOrders.map(({ request, billableLKR }) => {
                  const isDiningPaid =
                    booking.status === "checked_out" || settledDiningIds.includes(request.id);
                  const dishesText = request.items.map((d) => d.name).join(", ");
                  return (
                    <FolioLineCard key={request.id}>
                      <FolioLineInfo>
                        <FolioLineTitle>
                          <span>
                            {request.reference} · {request.meal.toUpperCase()}
                          </span>
                          <Badge variant="outline" size="xs">
                            {request.status}
                          </Badge>
                        </FolioLineTitle>
                        <FolioLineSub>
                          {dishesText}
                          {request.requestedFor ? ` · ${formatShortDateTime(request.requestedFor)}` : ""}
                        </FolioLineSub>
                      </FolioLineInfo>
                      <FolioLineControls>
                        {isReadOnly ? (
                          <Badge variant={isDiningPaid ? "ok" : "neutral"} size="xs">
                            {isDiningPaid ? BOOKINGS_TEXT.paidMidStayBadge : BOOKINGS_TEXT.unpaidBadge}
                          </Badge>
                        ) : (
                          <PaidToggleBtn
                            type="button"
                            $paid={isDiningPaid}
                            onClick={() => toggleDiningPaid(request.id)}
                          >
                            <Icon name="check" size={12} strokeWidth={2.5} />
                            <span>
                              {isDiningPaid ? BOOKINGS_TEXT.paidMidStayBadge : BOOKINGS_TEXT.unpaidBadge}
                            </span>
                          </PaidToggleBtn>
                        )}
                        <FolioLineAmount>{formatCurrency(billableLKR)}</FolioLineAmount>
                      </FolioLineControls>
                    </FolioLineCard>
                  );
                })}
              </FolioLinesList>
            )}
          </ModalSectionCard>

          {/* 3. Minibar, Laundry & Extra Services (No Damages) */}
          <ModalSectionCard>
            <ModalSectionHeader>
              <ModalSectionTitle>
                <Icon name="priceTag" size={15} strokeWidth={2.2} />
                <span>{BOOKINGS_TEXT.sectionIncidentals}</span>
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
              <EmptyLineHint>{BOOKINGS_TEXT.noIncidentalsYet}</EmptyLineHint>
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
                      {!isReadOnly ? (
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

                      {isReadOnly ? (
                        <Badge variant={item.paid ? "ok" : "neutral"} size="xs">
                          {item.paid ? BOOKINGS_TEXT.paidMidStayBadge : BOOKINGS_TEXT.unpaidBadge}
                        </Badge>
                      ) : (
                        <PaidToggleBtn
                          type="button"
                          $paid={item.paid}
                          onClick={() => toggleItemPaid(item.id)}
                        >
                          <Icon name="check" size={12} strokeWidth={2.5} />
                          <span>
                            {item.paid ? BOOKINGS_TEXT.paidMidStayBadge : BOOKINGS_TEXT.unpaidBadge}
                          </span>
                        </PaidToggleBtn>
                      )}

                      <FolioLineAmount>{formatCurrency(item.totalLKR)}</FolioLineAmount>

                      {!isReadOnly ? (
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
          </ModalSectionCard>

          {/* 4. Financial Ledger & Check-Out Settlement */}
          <ModalSectionCard>
            <ModalSectionHeader>
              <ModalSectionTitle>
                <Icon name="creditCard" size={15} strokeWidth={2.2} />
                <span>{BOOKINGS_TEXT.sectionSettlement}</span>
              </ModalSectionTitle>
            </ModalSectionHeader>

            {mode === "checkout" && totals.maxDiscountLKR > 0 ? (
              <FormGridTwo>
                <TextField
                  type="number"
                  label={BOOKINGS_TEXT.fieldDiscountLKR}
                  min={0}
                  max={totals.maxDiscountLKR}
                  value={discountRaw}
                  placeholder="0"
                  onChange={(e) => setDiscountRaw(e.target.value)}
                />
                <TextField
                  label={BOOKINGS_TEXT.fieldDiscountReason}
                  value={discountReason}
                  placeholder={discountInputLKR > 0 ? "Required when applying a discount" : "Optional"}
                  maxLength={FRONT_DESK_LIMITS.maxDiscountReasonChars}
                  required={discountInputLKR > 0}
                  onChange={(e) => setDiscountReason(e.target.value)}
                />
              </FormGridTwo>
            ) : null}

            <LedgerSummaryBox>
              <LedgerRow>
                <span>Pre-paid room &amp; {mealPlanLabel} package</span>
                <LedgerValue>{formatCurrency(booking.totalLKR)} (Paid)</LedgerValue>
              </LedgerRow>
              <LedgerRow>
                <span>Extra dining orders (outside meal package)</span>
                <LedgerValue>{formatCurrency(settlement ? settlement.extraDiningLKR : totals.extraDiningLKR)}</LedgerValue>
              </LedgerRow>
              <LedgerRow>
                <span>Minibar, laundry &amp; extra services</span>
                <LedgerValue>{formatCurrency(settlement ? settlement.incidentalsLKR : totals.incidentalsLKR)}</LedgerValue>
              </LedgerRow>
              {(settlement ? settlement.discountLKR : totals.discountLKR) > 0 ? (
                <LedgerRow>
                  <span>
                    Courtesy discount / waiver
                    {(settlement?.discountReason || discountReason)
                      ? ` (${settlement?.discountReason || discountReason})`
                      : ""}
                  </span>
                  <LedgerValue>
                    − {formatCurrency(settlement ? settlement.discountLKR : totals.discountLKR)}
                  </LedgerValue>
                </LedgerRow>
              ) : null}
              {(settlement ? settlement.paidMidStayLKR : totals.paidMidStayLKR) > 0 ? (
                <LedgerRow>
                  <span>Already marked paid during stay</span>
                  <LedgerValue>
                    − {formatCurrency(settlement ? settlement.paidMidStayLKR : totals.paidMidStayLKR)}
                  </LedgerValue>
                </LedgerRow>
              ) : null}
              {settlement ? (
                <>
                  <LedgerRow>
                    <span>
                      Collected at check-out (
                      {BOOKINGS_TEXT.paymentMethods[settlement.paymentMethod] ?? settlement.paymentMethod}
                      {settlement.paymentReference ? ` · Ref ${settlement.paymentReference}` : ""})
                    </span>
                    <LedgerValue>{formatCurrency(settlement.collectedAtCheckoutLKR)}</LedgerValue>
                  </LedgerRow>
                  <LedgerRow $bold>
                    <span>Final folio balance</span>
                    <span>{formatCurrency(0)} · Settled</span>
                  </LedgerRow>
                </>
              ) : (
                <LedgerRow $bold>
                  <span>Balance due to collect</span>
                  <span>{formatCurrency(totals.balanceDueLKR)}</span>
                </LedgerRow>
              )}
            </LedgerSummaryBox>

            {mode === "checkout" ? (
              <>
                {isEarlyCheckout ? (
                  <InfoBanner $tone="info">
                    <BannerIcon name="calendarCheck" size={16} strokeWidth={2.1} />
                    <span>{BOOKINGS_TEXT.earlyCheckoutBanner(todayIso, booking.checkOut)}</span>
                  </InfoBanner>
                ) : null}

                {totals.balanceDueLKR > 0 ? (
                  <FormGridTwo>
                    <SelectField
                      label={BOOKINGS_TEXT.fieldPaymentMethod}
                      value={paymentMethod}
                      options={PAYMENT_METHOD_OPTIONS}
                      onChange={setPaymentMethod}
                    />
                    <TextField
                      label={BOOKINGS_TEXT.fieldPaymentReference}
                      value={paymentReference}
                      placeholder="e.g. POS-84920 or cash receipt #"
                      maxLength={FRONT_DESK_LIMITS.maxPaymentRefChars}
                      onChange={(e) => setPaymentReference(e.target.value)}
                    />
                  </FormGridTwo>
                ) : null}

                <TextareaField
                  label={BOOKINGS_TEXT.fieldCheckoutNotes}
                  value={checkoutNotes}
                  placeholder="Minibar checked by housekeeping, taxi arranged, guest feedback…"
                  maxLength={FRONT_DESK_LIMITS.maxNotesChars}
                  onChange={(e) => setCheckoutNotes(e.target.value)}
                />

                {totals.balanceDueLKR > 0 ? (
                  <PolicyCheckBoxCard>
                    <CheckboxField
                      label={BOOKINGS_TEXT.confirmPaidCheckbox(formatCurrency(totals.balanceDueLKR))}
                      checked={paymentConfirmed}
                      onChange={setPaymentConfirmed}
                      bold
                    />
                  </PolicyCheckBoxCard>
                ) : null}

                <PolicyCheckBoxCard>
                  <CheckboxField
                    label={BOOKINGS_TEXT.confirmKeysCheckbox}
                    checked={keysReturned}
                    onChange={setKeysReturned}
                    bold
                  />
                </PolicyCheckBoxCard>
              </>
            ) : null}

            {mode === "receipt" && settlement?.notes ? (
              <InfoBanner $tone="info">
                <BannerIcon name="clipboard" size={16} strokeWidth={2.1} />
                <span>{settlement.notes}</span>
              </InfoBanner>
            ) : null}
          </ModalSectionCard>
        </FrontDeskBody>

        <FrontDeskFooter>
          <ModalSecondaryBtn type="button" disabled={busy} onClick={onClose}>
            {BOOKINGS_TEXT.closeButton}
          </ModalSecondaryBtn>

          {mode === "receipt" ? (
            <ModalPrimaryBtn type="button" $tone="brand" onClick={() => window.print()}>
              <Icon name="printer" size={16} strokeWidth={2.2} />
              <span>{BOOKINGS_TEXT.printReceiptButton}</span>
            </ModalPrimaryBtn>
          ) : null}

          {mode === "folio" ? (
            <ModalPrimaryBtn type="button" $tone="brand" disabled={busy} onClick={() => void handleSaveFolio()}>
              <Icon name="check" size={16} strokeWidth={2.3} />
              <span>{busy ? BOOKINGS_TEXT.savingFolioButton : BOOKINGS_TEXT.saveFolioButton}</span>
            </ModalPrimaryBtn>
          ) : null}

          {mode === "checkout" ? (
            <ModalPrimaryBtn
              type="button"
              $tone="ok"
              disabled={busy || !keysReturned || (totals.balanceDueLKR > 0 && !paymentConfirmed)}
              onClick={() => void handleCompleteCheckOut()}
            >
              <Icon name="logOut" size={16} strokeWidth={2.2} />
              <span>{busy ? BOOKINGS_TEXT.checkingOutButton : BOOKINGS_TEXT.completeCheckOutButton}</span>
            </ModalPrimaryBtn>
          ) : null}
        </FrontDeskFooter>
      </FrontDeskDialog>
    </FrontDeskBackdrop>,
    document.body,
  );
}
