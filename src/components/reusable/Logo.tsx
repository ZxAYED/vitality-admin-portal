import clsx from "clsx";
import { Stethoscope } from "lucide-react";

interface LogoProps {
  label?: string;
  className?: string;
  textClassName?: string;
  iconWrapClassName?: string;
  iconClassName?: string;
}

const Logo = ({
  label = "Place Holder",
  className,
  textClassName,
  iconWrapClassName,
  iconClassName,
}: LogoProps) => {
  return (
    <div className={clsx("flex items-center gap-2", className)}>
      <div
        className={clsx(
          "grid size-10 place-items-center rounded-full bg-[#E8F1FF] text-[#1677F2]",
          iconWrapClassName,
        )}
      >
        <Stethoscope className={clsx("size-6", iconClassName)} />
      </div>
      <p className={clsx("text-base font-semibold text-[#151b26] sm:text-lg", textClassName)}>
        {label}
      </p>
    </div>
  );
};

export default Logo;
