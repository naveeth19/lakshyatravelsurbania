export const site = {
  name: 'Urbania Hire Bengaluru',
  shortName: 'Urbania Hire',
  city: 'Bengaluru',
  url: 'https://forceurbaniahireinbengaluru.com',
  phone: '+918147874708',
  phoneDisplay: '81478 74708',
  phoneDisplayFull: '+91 81478 74708',
  whatsapp: '918147874708',
  /** Placeholders — awaiting client confirmation. See PLACEHOLDERS.md */
  legalName: 'Gurusiddappa Santhosh, trading as Lakshya Tours and Travels',
  gstin: '29BENPS9200J1ZW',
  address: 'Ground Floor, No 569, 3rd Cross, 15th Main, 4th Block, Koramangala',
  cancellationPolicy: '[Cancellation policy]',
  priceRange: '₹6,500–₹12,500',

  /*
   * Sections that depend on data we do not have yet are switched off rather
   * than shipped with [bracketed] placeholders on screen. Flip a flag back to
   * true the moment the real values land in the files named below.
   */
  /**
   * Profiles that belong to this business, emitted as schema.org sameAs.
   * This is how Google links the website, the Google Business Profile and the
   * social accounts into one entity. Fill these in — an empty list is a
   * missed ranking signal, but a wrong URL is worse than none.
   */
  sameAs: [] as string[],

  /** Reviews section + rating pill. Needs data/reviews.ts filled in. */
  showReviews: false,
  /** Legal name, GSTIN and office address in the footer and policies. */
  showLegalDetails: true,
} as const;

export const telHref = `tel:${site.phone}`;
