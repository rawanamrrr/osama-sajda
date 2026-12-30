export type CountdownItemProps = {
  value: string;
  label: string;
};

export const CountdownItem = ({ value, label }: CountdownItemProps) => {
  return (
    <div className="text-center">
      <span className="block leading-none tabular-nums text-[12.5cqw] [-webkit-text-stroke:0.35px_currentColor]">
        {value}
      </span>
      <span className="block leading-none uppercase text-[3.2cqw] mt-[2.6cqw] rtl:text-[4.6cqw]">
        {label}
      </span>
    </div>
  );
};
