import type { Metadata } from "next";
import { GoogleTag } from "@/components/layout/GoogleTag";
import { PageStatusCard } from "@/components/ui/PageStatusCard";
import { ROUTES } from "@/constants/routes";
import { PAYMENT_TEXT } from "@/content/payment";

// Not for search engines: the guest arrives here from Stripe after paying or leaving.
export const metadata: Metadata = {
  title: PAYMENT_TEXT.cancelled.pageTitle,
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <>
      <GoogleTag />
      <PageStatusCard
        title={PAYMENT_TEXT.cancelled.title}
        body={PAYMENT_TEXT.cancelled.body}
        actionLabel={PAYMENT_TEXT.back}
        actionHref={ROUTES.home}
      />
    </>
  );
}
