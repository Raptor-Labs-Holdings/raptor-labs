import logo from "@/assets/raptor-logo-transparent.png";

export function Logo({ className = "h-9" }: { className?: string }) {
  return <img src={logo} alt="Raptor Labs" className={`${className} w-auto`} />;
}
