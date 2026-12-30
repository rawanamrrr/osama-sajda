import top from "@/assets/countdown-burgundy-lace-top.webp";
import bottom from "@/assets/countdown-burgundy-lace-bottom.webp";
import { FramedCountdown } from "@/sections/CountdownSection/components/FramedCountdown";

// Design T: burgundy lace on burgundy, above and below.
export const BurgundyLace = () => (
  <FramedCountdown top={{ image: top, height: 268 }} bottom={{ image: bottom, height: 268 }} />
);
