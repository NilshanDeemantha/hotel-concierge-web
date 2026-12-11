import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { tw } from "@/styles/tw";

export const AuthMain = tw("main", "grid grid-cols-1 flex-1 px-4 pb-10 @xl:px-8 @4xl:grid-cols-2 @4xl:gap-12 @4xl:px-12");
export const AuthColumn = tw("div", "flex items-center justify-center py-8");
export const AuthContainer = tw("div", "w-full max-w-[420px]");
export const AuthIntro = tw("p", "mt-2.5 text-muted");
export const AuthCardFrame = tw(Card, "mt-7");
export const AuthFormFields = tw("form", "flex flex-col gap-[18px]");
export const AuthDemoNote = tw("p", "text-center text-[13px] text-muted");
export const AuthSwitch = tw("p", "mt-6 text-center text-[15px] text-muted");
export const AuthSwitchLink = tw(Link, "font-semibold text-brand underline");
