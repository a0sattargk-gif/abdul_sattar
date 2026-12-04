import Image from "next/image";
import Link from "next/link";

interface NavbarBrandProps {
  onClick?: () => void;
}

export default function NavbarBrand({ onClick }: NavbarBrandProps) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="Sattar Web Studio home"
      className="group inline-flex min-h-11 shrink-0 items-center rounded-xl bg-white px-1.5 py-1 transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-brand-400"
    >
      <Image
        src="/images/sattar-logo-light.webp"
        alt="Sattar Web Studio Logo"
        width={1484}
        height={308}
        className="h-auto w-[190px] max-w-full sm:w-[235px]"
        priority
      />

      <span className="sr-only">Sattar Web Studio</span>
    </Link>
  );
}
