import LogoFull from "../../assets/logo.svg";
import LogoSymbol from "../../assets/logo-symbol.svg";

interface LogoProps {
  variant?: "full" | "minimal";
}

function Logo({ variant = "full" }: LogoProps) {
  return variant === "full" ? (
    <img src={LogoFull} alt="Logo Site.Set" className="h-6 w-auto" />
  ) : (
    <img src={LogoSymbol} alt="Logo Site.Set" />
  );
}

export default Logo;
