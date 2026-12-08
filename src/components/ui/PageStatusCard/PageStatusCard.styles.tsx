import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { getButtonClassName } from "@/styles/primitives";
import { tw } from "@/styles/tw";

export const PageStatusWrapper = tw("main", "grid flex-1 place-items-center px-4 py-12");
export const PageStatusCardFrame = tw(Card, "w-full max-w-[460px]");
export const PageStatusTitle = tw("h1", "font-serif text-3xl font-medium");
export const PageStatusBody = tw("p", "mt-3 text-muted");
export const PageStatusAction = tw(
  Link,
  getButtonClassName({ variant: "primary", size: "lg", fullWidth: true, className: "mt-6" }),
);
