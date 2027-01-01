/**
 * ILSEVEN STUDIO: the one file to edit for business details.
 *
 * Contact details, social links, prices, packages and portfolio entries all live
 * here. Anything set to `null` is hidden on the website until you fill it in.
 * Text that appears on the site is written in both languages: { en, tr }.
 */

export type Language = 'en' | 'tr'
export type Text = Record<Language, string>
export type TextList = Record<Language, string[]>

export const site = {
  name: 'Ilseven Studio',
  founder: 'Suay İlseven',
  tagline: { en: 'Digital solutions. Real impact.', tr: 'Dijital çözümler. Gerçek etki.' } satisfies Text,
  location: { en: 'Cyprus', tr: 'Kıbrıs' } satisfies Text,

  /**
   * Your public address, without a slash at the end, e.g. 'https://ilsevenstudio.com'.
   * While this is null, the build uses the Cloudflare Pages address.
   */
  url: null as string | null,

  contact: {
    /** e.g. 'hello@yourdomain.com' */
    email: null as string | null,
    /** International format, digits only, no + or spaces, e.g. '905XXXXXXXXX' */
    whatsapp: null as string | null,
    /** As you want it displayed, e.g. '+90 5XX XXX XX XX' */
    phone: null as string | null,
  },

  /** Full profile links, e.g. 'https://www.instagram.com/yourname' */
  social: {
    Instagram: null,
    LinkedIn: null,
    YouTube: null,
    TikTok: null,
    GitHub: null,
    Behance: null,
  } as Record<string, string | null>,

  /**
   * Your portrait for the About page. Add the photo to assets/originals, run
   * `npm run images`, then put its file name here without the extension.
   */
  founderPortrait: null as string | null,
}

/* ------------------------------------------------------------------ Packages */

export type PackageId = 'website-launch' | 'content-production' | 'digital-growth' | 'business-solutions'

export interface Package {
  id: PackageId
  name: Text
  /** In euros. Shown as a starting price. */
  price: number
  monthly?: boolean
  summary: Text
  includes: TextList
}

export const packages: Package[] = [
  {
    id: 'website-launch',
    name: { en: 'Website Launch', tr: 'Web Sitesi Başlangıç' },
    price: 350,
    summary: {
      en: 'A clear, well-made page that tells people what you do and how to reach you.',
      tr: 'Ne yaptığınızı ve size nasıl ulaşılacağını net biçimde anlatan, özenle hazırlanmış bir sayfa.',
    },
    includes: {
      en: [
        'Professional one-page website',
        'Responsive layout for phone, tablet and desktop',
        'Basic SEO',
        'Contact and WhatsApp integration',
        'English and Turkish language support',
      ],
      tr: [
        'Profesyonel tek sayfalık web sitesi',
        'Telefon, tablet ve masaüstüne uyumlu tasarım',
        'Temel SEO',
        'İletişim ve WhatsApp entegrasyonu',
        'İngilizce ve Türkçe dil desteği',
      ],
    },
  },
  {
    id: 'content-production',
    name: { en: 'Content Production', tr: 'İçerik Prodüksiyonu' },
    price: 75,
    summary: {
      en: 'One short film of your place, product or event, ready to post.',
      tr: 'Mekânınız, ürününüz veya etkinliğiniz için paylaşıma hazır kısa bir film.',
    },
    includes: {
      en: [
        'Promotional short-form video',
        'On-location filming',
        'Professional editing and colour correction',
        'Social media-ready delivery',
      ],
      tr: [
        'Kısa formatta tanıtım videosu',
        'Mekânda çekim',
        'Profesyonel kurgu ve renk düzenleme',
        'Sosyal medyaya hazır teslim',
      ],
    },
  },
  {
    id: 'digital-growth',
    name: { en: 'Digital Growth', tr: 'Dijital Büyüme' },
    price: 200,
    monthly: true,
    summary: {
      en: 'A month of content from one filming session, planned in advance.',
      tr: 'Tek çekim gününden çıkan, önceden planlanmış bir aylık içerik.',
    },
    includes: {
      en: [
        'Four promotional reels per month',
        'Selected professional photographs',
        'Caption preparation',
        'Content planning',
        'One scheduled filming session',
      ],
      tr: [
        'Ayda dört tanıtım reels videosu',
        'Seçilmiş profesyonel fotoğraflar',
        'Gönderi metinlerinin hazırlanması',
        'İçerik planlaması',
        'Önceden planlanan bir çekim günü',
      ],
    },
  },
  {
    id: 'business-solutions',
    name: { en: 'Business Solutions', tr: 'İşletme Çözümleri' },
    price: 300,
    summary: {
      en: 'Software shaped around the way your business already works.',
      tr: 'İşletmenizin mevcut çalışma biçimine göre şekillenen yazılım.',
    },
    includes: {
      en: [
        'Custom software solutions',
        'Business process automation',
        'Digital forms and dashboards',
        'Appointment and booking systems',
      ],
      tr: [
        'Özel yazılım çözümleri',
        'İş süreçlerinin otomasyonu',
        'Dijital formlar ve yönetim panelleri',
        'Randevu ve rezervasyon sistemleri',
      ],
    },
  },
]

/* ----------------------------------------------------------------- Portfolio */

export type Category = 'web' | 'software' | 'content' | 'community'

export interface Project {
  /** Used in the page address: /portfolio/<slug> */
  slug: string
  title: string | Text
  categories: Category[]
  /**
   * 'project' is work that really happened. 'concept' is a self-initiated design
   * with no client behind it, and the site labels it that way everywhere.
   */
  kind: 'project' | 'concept'
  /** File name from assets/originals, without the extension. */
  cover: string
  /** True while the cover is a stand-in. The site captions it as one. */
  temporaryCover?: boolean
  coverAlt: Text
  summary: Text
  /** Show on the home page. */
  featured?: boolean
  /** Link to the live project, if it is public. */
  link?: string
  /** Add this to give the project its own page. Leave it out and the card is not clickable. */
  caseStudy?: {
    sections: { heading: Text; body: Text }[]
    images: { name: string; alt: Text; narrow?: boolean }[]
  }
}

export const projects: Project[] = [
  {
    slug: 'voices-across-borders',
    title: 'Voices Across Borders',
    categories: ['web', 'community'],
    kind: 'project',
    cover: 'cover-voices-across-borders',
    temporaryCover: true,
    coverAlt: {
      en: 'The words Voices Across Borders set across a line between an olive and an off-white field',
      tr: 'Zeytin yeşili ve kırık beyaz iki alanın sınırına yerleştirilmiş Voices Across Borders yazısı',
    },
    summary: {
      en: 'A website for the Voices Across Borders project.',
      tr: 'Voices Across Borders projesi için hazırlanan web sitesi.',
    },
    featured: true,
  },
  {
    slug: 'visitor-management-system',
    title: { en: 'Visitor Management System', tr: 'Ziyaretçi Yönetim Sistemi' },
    categories: ['software'],
    kind: 'project',
    cover: 'cover-visitor-management',
    temporaryCover: true,
    coverAlt: {
      en: 'The words In and Out in very large letters, divided by a line',
      tr: 'Bir çizgiyle ayrılmış, çok büyük harflerle yazılmış In ve Out kelimeleri',
    },
    summary: {
      en: 'Software for registering visitors and keeping track of who is on site.',
      tr: 'Ziyaretçi kaydı tutan ve içeride kimlerin olduğunu gösteren yazılım.',
    },
  },
  {
    slug: 'smart-crop-recommendation',
    title: { en: 'Smart Crop Recommendation System', tr: 'Akıllı Ürün Öneri Sistemi' },
    categories: ['software'],
    kind: 'project',
    cover: 'cover-smart-crop',
    temporaryCover: true,
    coverAlt: {
      en: 'Satellite view of farmland in north-west Cyprus with three plots outlined',
      tr: 'Kıbrıs’ın kuzeybatısındaki tarım arazilerinin uydu görüntüsü, üç parsel çerçeve içinde',
    },
    summary: {
      en: 'Software that suggests suitable crops for the growing conditions it is given.',
      tr: 'Girilen yetiştirme koşullarına göre uygun ürünleri öneren yazılım.',
    },
    featured: true,
  },
  {
    slug: 'cyprus-on-film',
    title: { en: 'Cyprus on film', tr: 'Kamerayla Kıbrıs' },
    categories: ['content'],
    kind: 'project',
    cover: 'cover-cyprus-film',
    temporaryCover: true,
    coverAlt: {
      en: 'Satellite view of the Karpaz peninsula surrounded by dark sea',
      tr: 'Koyu renkli denizle çevrili Karpaz Yarımadası’nın uydu görüntüsü',
    },
    summary: {
      en: 'Travel videography and photography from around the island.',
      tr: 'Adanın dört bir yanından seyahat videoları ve fotoğraflar.',
    },
    featured: true,
  },
  {
    slug: 'avlu',
    title: { en: 'Avlu, a village guesthouse', tr: 'Avlu, bir köy evi' },
    categories: ['web'],
    kind: 'concept',
    cover: 'cover-avlu',
    coverAlt: {
      en: 'Avlu guesthouse website on desktop and phone, with a blue booking panel beside a village street',
      tr: 'Avlu konukevi web sitesinin masaüstü ve telefon görünümü; köy sokağının yanında mavi rezervasyon alanı',
    },
    summary: {
      en: 'A website design for an imagined guesthouse that wants guests to book directly.',
      tr: 'Misafirlerinden doğrudan rezervasyon almak isteyen hayali bir konukevi için web sitesi tasarımı.',
    },
    featured: true,
    caseStudy: {
      sections: [
        {
          heading: { en: 'The situation', tr: 'Durum' },
          body: {
            en: 'Small guesthouses often depend on booking platforms, where every property looks the same. Avlu is an imagined three-room house in a Cypriot village. We designed the website it would need to be booked directly.',
            tr: 'Küçük konukevleri çoğu zaman, her tesisin birbirine benzediği rezervasyon platformlarına bağımlıdır. Avlu, bir Kıbrıs köyünde üç odalı hayali bir ev. Doğrudan rezervasyon alabilmesi için ihtiyaç duyacağı web sitesini tasarladık.',
          },
        },
        {
          heading: { en: 'The design', tr: 'Tasarım' },
          body: {
            en: 'The blue comes from the painted doors on the street. The first screen answers what the place is, what it looks like and whether it is free on your dates. Everything else waits further down.',
            tr: 'Mavi, sokaktaki boyalı kapılardan geliyor. İlk ekran üç soruyu yanıtlıyor: Burası neresi, nasıl görünüyor ve istediğim tarihlerde müsait mi? Geri kalan her şey aşağıda bekliyor.',
          },
        },
        {
          heading: { en: 'On a phone', tr: 'Telefonda' },
          body: {
            en: 'The photograph comes first and the booking panel keeps its place directly beneath the headline, within reach of a thumb.',
            tr: 'Önce fotoğraf geliyor; rezervasyon alanı ise başlığın hemen altında, başparmağın rahatça ulaşacağı yerde duruyor.',
          },
        },
      ],
      images: [
        {
          name: 'avlu-desktop',
          alt: { en: 'Avlu home page on a desktop screen', tr: 'Avlu ana sayfasının masaüstü görünümü' },
        },
        {
          name: 'avlu-mobile',
          narrow: true,
          alt: { en: 'Avlu home page on a phone', tr: 'Avlu ana sayfasının telefon görünümü' },
        },
      ],
    },
  },
  {
    slug: 'masa',
    title: { en: 'Masa, a booking board', tr: 'Masa, bir rezervasyon panosu' },
    categories: ['software'],
    kind: 'concept',
    cover: 'cover-masa',
    coverAlt: {
      en: 'Masa restaurant booking board on desktop and phone, showing tables across an evening',
      tr: 'Masa restoran rezervasyon panosunun masaüstü ve telefon görünümü; masalar akşam boyunca sıralanmış',
    },
    summary: {
      en: 'A design for an evening’s restaurant bookings on one screen, in place of a paper diary.',
      tr: 'Restoranın akşam rezervasyonlarını kâğıt ajanda yerine tek ekranda gösteren bir tasarım.',
    },
    caseStudy: {
      sections: [
        {
          heading: { en: 'The situation', tr: 'Durum' },
          body: {
            en: 'Bookings arrive by phone, WhatsApp and Instagram, then end up in a diary by the till. During service nobody has time to work out which table is free at eight. Masa is a concept for an imagined restaurant, and the bookings shown are sample data.',
            tr: 'Rezervasyonlar telefondan, WhatsApp’tan ve Instagram’dan gelir, sonunda kasanın yanındaki ajandaya yazılır. Servis sırasında saat sekizde hangi masanın boş olduğunu araştıracak vakit yoktur. Masa, hayali bir restoran için geliştirilmiş bir konsepttir; görünen rezervasyonlar örnek veridir.',
          },
        },
        {
          heading: { en: 'The design', tr: 'Tasarım' },
          body: {
            en: 'Each table is a row and the evening runs left to right. A gap in a row is a free table. Colour carries one thing only: whether guests are seated, confirmed or still to confirm.',
            tr: 'Her masa bir satır, akşam ise soldan sağa akıyor. Satırdaki boşluk, boş masa demek. Renk yalnızca tek bir şeyi anlatıyor: misafirler oturdu mu, onaylandı mı, yoksa onay mı bekliyor?',
          },
        },
        {
          heading: { en: 'On a phone', tr: 'Telefonda' },
          body: {
            en: 'The same evening becomes a simple list in order of arrival, for whoever is standing at the door.',
            tr: 'Aynı akşam, kapıda duran kişi için geliş saatine göre sıralanmış sade bir listeye dönüşüyor.',
          },
        },
      ],
      images: [
        {
          name: 'masa-desktop',
          alt: { en: 'Masa booking board on a desktop screen', tr: 'Masa rezervasyon panosunun masaüstü görünümü' },
        },
        {
          name: 'masa-mobile',
          narrow: true,
          alt: { en: 'Masa booking list on a phone', tr: 'Masa rezervasyon listesinin telefon görünümü' },
        },
      ],
    },
  },
]

/* ------------------------------------------------------------- Image credits */

/** Shown on the "Privacy and credits" page. Remove a line once its image is no longer used. */
export const imageCredits: { use: Text; author: string; source: string; licence: string; licenceUrl: string }[] = [
  {
    use: {
      en: 'Satellite views of Cyprus, colour-graded and combined. Contains modified Copernicus Sentinel data 2025.',
      tr: 'Kıbrıs uydu görüntüleri, renkleri düzenlenmiş ve birleştirilmiştir. Değiştirilmiş Copernicus Sentinel verisi (2025) içerir.',
    },
    author: 'European Union / ESA, Copernicus Sentinel-2',
    source: 'https://registry.opendata.aws/sentinel-2-l2a-cogs/',
    licence: 'Copernicus Sentinel Data Terms',
    licenceUrl: 'https://sentinels.copernicus.eu/documents/247904/690755/Sentinel_Data_Legal_Notice',
  },
  {
    use: { en: 'Camera lens, colour-graded', tr: 'Kamera objektifi, renkleri düzenlenmiştir' },
    author: 'Paul Hudson',
    source: 'https://www.flickr.com/photos/pahudson/12310142486',
    licence: 'CC BY 2.0',
    licenceUrl: 'https://creativecommons.org/licenses/by/2.0/',
  },
  {
    use: { en: 'Cyprus coffee, toned', tr: 'Kıbrıs kahvesi, tonlanmıştır' },
    author: 'Leonid Mamchenkov',
    source: 'https://www.flickr.com/photos/mamchenkov/134583510',
    licence: 'CC BY 2.0',
    licenceUrl: 'https://creativecommons.org/licenses/by/2.0/',
  },
  {
    use: { en: 'Kyrenia harbour, colour-graded', tr: 'Girne Limanı, renkleri düzenlenmiştir' },
    author: 'yeowatzup',
    source: 'https://www.flickr.com/photos/yeowatzup/8343621168',
    licence: 'CC BY 2.0',
    licenceUrl: 'https://creativecommons.org/licenses/by/2.0/',
  },
  {
    use: {
      en: 'Omodos street, cropped inside the Avlu concept',
      tr: 'Omodos sokağı, Avlu konsepti içinde kırpılmıştır',
    },
    author: 'CTO Zurich',
    source: 'https://www.flickr.com/photos/cyprustourismch/9507311353/',
    licence: 'CC BY 2.0',
    licenceUrl: 'https://creativecommons.org/licenses/by/2.0/',
  },
]
