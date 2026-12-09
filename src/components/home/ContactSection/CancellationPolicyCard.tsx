"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { CANCELLATION_POLICY } from "@/content/home";
import {
  PolicyBody,
  PolicyCard,
  PolicyChevronIcon,
  PolicyChevronWrap,
  PolicyIconBox,
  PolicySubtitle,
  PolicyTierGrid,
  PolicyTierItem,
  PolicyTierNote,
  PolicyTierRefund,
  PolicyTierWindow,
  PolicyTitle,
  PolicyToggleButton,
  PolicyToggleLeft,
  PolicyUnpaidNote,
} from "./ContactSection.styles";

/** Expandable summary of the hotel's transparent five-tier cancellation & refund policy. */
export function CancellationPolicyCard() {
  const [open, setOpen] = useState(false);

  return (
    <PolicyCard>
      <PolicyToggleButton
        type="button"
        aria-expanded={open}
        aria-controls="cancellation-policy-tiers"
        onClick={() => setOpen((prev) => !prev)}
      >
        <PolicyToggleLeft>
          <PolicyIconBox aria-hidden="true">
            <Icon name="shield" size={20} strokeWidth={2} />
          </PolicyIconBox>
          <div>
            <PolicyTitle>{CANCELLATION_POLICY.title}</PolicyTitle>
            <PolicySubtitle>{CANCELLATION_POLICY.subtitle}</PolicySubtitle>
          </div>
        </PolicyToggleLeft>

        <PolicyChevronWrap $open={open}>
          <span>{open ? "Hide tiers" : "View tiers"}</span>
          <PolicyChevronIcon name="chevronDown" size={16} strokeWidth={2.2} $open={open} />
        </PolicyChevronWrap>
      </PolicyToggleButton>

      {open ? (
        <PolicyBody id="cancellation-policy-tiers">
          <PolicyTierGrid>
            {CANCELLATION_POLICY.tiers.map((tier) => (
              <PolicyTierItem key={tier.window}>
                <PolicyTierRefund>{tier.refund}</PolicyTierRefund>
                <PolicyTierWindow>{tier.window}</PolicyTierWindow>
                <PolicyTierNote>{tier.note}</PolicyTierNote>
              </PolicyTierItem>
            ))}
          </PolicyTierGrid>
          <PolicyUnpaidNote>{CANCELLATION_POLICY.unpaidNote}</PolicyUnpaidNote>
        </PolicyBody>
      ) : null}
    </PolicyCard>
  );
}
