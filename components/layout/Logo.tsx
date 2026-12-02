import Image from "next/image";
import Link from "next/link";

/**
 * Header lockup from the file supplied in public/brand.
 * The image includes the blue bird, white "Haxzen", and blue ".security".
 */
export function Logo() {
  return (
    <Link href="/" className="inline-flex shrink-0 items-center">
      <Image
        src="/brand/logo.jpeg"
        alt="Haxzen"
        width={1600}
        height={533}
        priority
        className="h-11 w-auto rounded-lg sm:h-12"
      />
    </Link>
  );
}
