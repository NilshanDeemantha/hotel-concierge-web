import type { ChatPayment } from "@/types/chat";

export type PayButtonProps = {
  payment: ChatPayment;
  /** Staff views show payment status as a read-only badge rather than an active Checkout link. */
  readOnly?: boolean;
};
