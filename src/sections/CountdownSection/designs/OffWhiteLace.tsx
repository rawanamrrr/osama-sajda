import top from "@/assets/countdown-offwhite-lace-top.webp";
import bottom from "@/assets/countdown-offwhite-lace-bottom.webp";
import { FramedCountdown } from "@/sections/CountdownSection/components/FramedCountdown";

// Design T2: the same narrow lace as BurgundyLace, in off-white.
export const OffWhiteLace = () => (
  <FramedCountdown top={{ image: top, height: 268 }} bottom={{ image: bottom, height: 268 }} />
);
