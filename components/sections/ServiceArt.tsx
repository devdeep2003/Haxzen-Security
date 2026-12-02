import Image from "next/image";

/**
 * Photographs for the three Home service cards.
 * The parent box is position relative, so `fill` covers that frame.
 */

export function WebTestingArt() {
  return (
    <Image
      src="/images/web-testing.jpg"
      alt="Monitors on a dark desk used for web application testing"
      fill
      className="object-cover transition duration-700 group-hover:scale-105"
      sizes="(min-width: 1024px) 240px, 100vw"
    />
  );
}

export function ApiTestingArt() {
  return (
    <Image
      src="/images/api-testing.jpg"
      alt="Glowing nodes suggesting connected application interfaces"
      fill
      className="object-cover transition duration-700 group-hover:scale-105"
      sizes="(min-width: 1024px) 240px, 100vw"
    />
  );
}

export function ReviewArt() {
  return (
    <Image
      src="/images/review.jpg"
      alt="Two people reviewing a laptop in a dark office"
      fill
      className="object-cover transition duration-700 group-hover:scale-105"
      sizes="(min-width: 1024px) 240px, 100vw"
    />
  );
}
