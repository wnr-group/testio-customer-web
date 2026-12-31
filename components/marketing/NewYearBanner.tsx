import Image from 'next/image'

// Seasonal promotion, directly under the hero and its trust strip. The artwork
// is one supplied image with all copy baked in, so it is never cropped.
export function NewYearBanner() {
  return (
    <section data-new-year-banner aria-label="Happy New Year 2027" className="bg-cream px-4 py-6 md:py-10">
      <Image
        src="/marketing/testio-new-year-2027-banner.png"
        alt="TESTIO wishing customers, home cooking partners, delivery partners and the delivery team a Happy New Year 2027. TESTIO food delivery app, coming soon across India."
        width={1448}
        height={1086}
        sizes="(min-width: 1184px) 1152px, calc(100vw - 2rem)"
        className="mx-auto h-auto w-full max-w-6xl"
      />
    </section>
  )
}
