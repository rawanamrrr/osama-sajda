export type EdgeStripProps = {
  image: string;
  // Height of the picture; every strip is 1200 wide.
  height: number;
};

// Full-width decorated strip, with the cream page and the burgundy already in the picture.
// It repeats seamlessly: once on phones, more on wider screens (--n).
export const EdgeStrip = ({ image, height }: EdgeStripProps) => (
  <div
    aria-hidden="true"
    className="w-full bg-repeat-x [--n:1] sm:[--n:2] lg:[--n:3] 2xl:[--n:4]"
    style={{
      aspectRatio: `calc(var(--n) * 1200) / ${height}`,
      backgroundImage: `url(${image})`,
      backgroundSize: "calc(100% / var(--n)) 100%",
    }}
  ></div>
);
