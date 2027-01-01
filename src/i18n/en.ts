import type { Category } from '../config/site.config'

export interface ServiceCopy {
  title: string
  short: string
  lead: string
  benefits: { heading: string; body: string }[]
  goodFor: string
  cta: string
}

export type ServiceId = 'web' | 'film' | 'social' | 'software'

export const en = {
  skip: 'Skip to content',
  nav: {
    label: 'Main',
    home: 'Home',
    services: 'Services',
    packages: 'Packages',
    portfolio: 'Work',
    about: 'About',
    contact: 'Contact',
    menu: 'Menu',
    close: 'Close',
    language: 'Language',
  },
  actions: {
    start: 'Start a Project',
    explore: 'Explore Our Work',
    allServices: 'See all services',
    allWork: 'See all work',
    allPackages: 'Compare packages',
  },
  price: { from: 'Starting from', month: '/month', perMonth: 'per month' },
  kind: { project: 'Project', concept: 'Studio concept' },
  temporaryCover: 'Placeholder cover',
  categories: {
    web: 'Web development',
    software: 'Software development',
    content: 'Content creation',
    community: 'Community and NGO',
  } satisfies Record<Category, string> as Record<Category, string>,

  services: {
    web: {
      title: 'Website design and development',
      short: 'A fast, well-designed website that explains your business and brings enquiries.',
      lead: 'Most people look you up before they call. A good website answers their questions and makes contacting you the easy next step.',
      benefits: [
        {
          heading: 'Look as good as you are',
          body: 'A design made around your business, so the first impression matches what customers find when they arrive.',
        },
        {
          heading: 'Be found',
          body: 'Clean structure, quick loading and the search basics done properly, so people looking for you can reach you.',
        },
        {
          heading: 'Speak to more customers',
          body: 'English and Turkish from the start, written to read naturally in both.',
        },
      ],
      goodFor: 'Restaurants, villas, estate agencies, new businesses and NGOs that need a credible home online.',
      cta: 'Ask about a website',
    },
    film: {
      title: 'Photography and video production',
      short: 'Film and photography that show your place, product or event as it really is.',
      lead: 'People book the room they can picture and order the dish they can almost taste. We come to you, film on location and deliver finished work.',
      benefits: [
        {
          heading: 'Show the real thing',
          body: 'Your own rooms, food, people and light, in place of stock photographs that could belong to anyone.',
        },
        {
          heading: 'One session, many uses',
          body: 'Material from one visit can serve your website, your social channels and your listings.',
        },
        {
          heading: 'Nothing left to fix',
          body: 'Editing, colour and export are included, so the files are ready to publish when you receive them.',
        },
      ],
      goodFor: 'Hotels, holiday villas, cafés, property listings, events and community projects.',
      cta: 'Ask about filming',
    },
    social: {
      title: 'Social media content creation',
      short: 'A steady month of reels, photographs and captions, planned ahead and made for you.',
      lead: 'Posting regularly is hard when you also have a business to run. We plan the month, film it in one session and prepare every post.',
      benefits: [
        {
          heading: 'Get your evenings back',
          body: 'You approve a plan and give us one filming session. The rest of the month is prepared for you.',
        },
        {
          heading: 'Stay recognisable',
          body: 'The same look and tone from post to post, so people know it is you before they read the name.',
        },
        {
          heading: 'Post with a purpose',
          body: 'Each piece has a job, whether that is a new menu, an empty weekend or a question you are always asked.',
        },
      ],
      goodFor: 'Restaurants, cafés, hotels and shops whose customers decide on Instagram.',
      cta: 'Ask about monthly content',
    },
    software: {
      title: 'Custom software and business automation',
      short: 'Booking systems, forms and dashboards that take repetitive work off your desk.',
      lead: 'If you copy the same details between a notebook, a spreadsheet and WhatsApp, software can probably do it. We build the tool around how you already work.',
      benefits: [
        {
          heading: 'Fewer hours on admin',
          body: 'Forms, confirmations and reminders run by themselves, and nothing needs typing twice.',
        },
        {
          heading: 'Fewer mistakes',
          body: 'One place for bookings and records, so double bookings and lost notes stop being normal.',
        },
        {
          heading: 'See where things stand',
          body: 'A simple dashboard shows today’s appointments, requests or stock without asking anyone.',
        },
      ],
      goodFor: 'Clinics, salons, restaurants, rental businesses, offices and organisations still running on paper.',
      cta: 'Ask about a system',
    },
  } satisfies Record<ServiceId, ServiceCopy> as Record<ServiceId, ServiceCopy>,

  home: {
    headline: ['Technology meets', 'creativity.'],
    intro:
      'Ilseven Studio is an independent digital studio in Cyprus. We build websites, produce film and photography, and automate everyday work for small and medium-sized businesses.',
    imageAlt: 'The island of Cyprus seen from space',
    imageNote: 'Cyprus, seen by the Sentinel-2 satellite.',
    statement: 'One studio for how your business looks, what it says and how it runs.',
    statementBody:
      'Design, film and software usually come from three different suppliers who never meet. Here they come from the same place, and you speak directly to the person doing the work.',
    servicesTitle: 'What we do',
    workTitle: 'Selected work',
    processTitle: 'How a project runs',
    process: [
      { title: 'We talk', body: 'You describe your business and what you need. A message is enough to begin.' },
      { title: 'You get a quotation', body: 'A written scope and a price, so you know what is included before you decide.' },
      { title: 'We make it', body: 'You see work in progress and give feedback while changes are still easy.' },
      { title: 'It goes live', body: 'We publish or deliver the finished work and show you how to use it.' },
    ],
    pricesTitle: 'Prices, before you ask',
    pricesBody: 'Every package has a published starting price. Your final quotation depends on what the project needs.',
  },

  cta: {
    title: 'Tell us what you need.',
    body: 'A few lines about your business are enough to start.',
  },

  servicesPage: {
    title: 'Services that earn their place in your business.',
    intro: 'Four services that work separately or together. Each one starts from a practical question: what should this change for you?',
    benefits: 'What changes for you',
    goodFor: 'A good fit for',
  },

  packagesPage: {
    title: ['Clear packages.', 'Honest starting prices.'],
    intro: 'Choose the closest fit and tell us about your project. We will reply with a quotation for exactly what you need.',
    includes: 'Includes',
    enquire: {
      'website-launch': 'Enquire about a website',
      'content-production': 'Enquire about filming',
      'digital-growth': 'Enquire about content',
      'business-solutions': 'Enquire about software',
    },
    notesTitle: 'How pricing works',
    notes: [
      {
        heading: 'These are starting prices',
        body: 'The final quotation depends on your requirements, such as the number of pages, the length of filming or how complex a system is. You receive it before any work begins.',
      },
      {
        heading: 'Some costs are separate',
        body: 'Domain, hosting and third-party services are quoted separately where a project needs them.',
      },
      {
        heading: 'Packages can be combined',
        body: 'A new website often needs new photographs. Tell us everything you have in mind and we will quote for it together.',
      },
      {
        heading: 'Not sure which one?',
        body: 'Describe the problem instead. We will suggest the smallest package that solves it.',
      },
    ],
  },

  portfolioPage: {
    title: 'Work',
    intro:
      'Websites, software, film and community projects. Studio concepts are our own designs, made without a client, and are labelled as concepts.',
    filter: 'Filter work by category',
    all: 'All',
    view: 'View the concept',
    viewProject: 'View the project',
    visit: 'Visit the live project',
    conceptNote: 'This is a self-initiated studio concept. The business is imagined and there was no client.',
    back: 'All work',
    next: 'Want something like this?',
    nextBody: 'Tell us about your business and we will suggest where to start.',
  },

  aboutPage: {
    title: 'A studio with one name on the door.',
    intro: 'Ilseven Studio is founded and led by Suay İlseven, and based in Cyprus.',
    body: [
      'Suay’s background combines computer science and software engineering with photography and videography. It is an unusual mix, and it is the reason the studio exists: most businesses need both, and rarely find them in one place.',
      'The rest comes from international youth work and community leadership, where the job is to listen to people from different places and bring them to the same table. That is also a fair description of a good client project.',
    ],
    disciplinesTitle: 'What each part brings',
    disciplines: [
      { title: 'Computer science and software engineering', body: 'Websites and systems that are built properly and can be maintained.' },
      { title: 'Photography and videography', body: 'An eye for light, framing and the detail that makes a place worth visiting.' },
      { title: 'International youth work', body: 'Ease with different languages, cultures and ways of working.' },
      { title: 'Community leadership', body: 'Respect for small budgets, real deadlines and the people behind a project.' },
    ],
    independentTitle: 'Independent, and staying close to the work',
    independentBody:
      'This is a founder-led studio, not a large agency. You deal with Suay from the first message to the final delivery. Projects are taken on with that in mind, for clients in Cyprus and abroad.',
    missionTitle: 'The mission',
    mission:
      'To help businesses establish a professional digital presence, communicate their identity and improve how they operate, through technology and creativity.',
    portraitAlt: 'Portrait of Suay İlseven, founder of Ilseven Studio',
    imageAlt: 'Fishing boats and yachts in Kyrenia harbour',
  },

  contactPage: {
    title: 'Start a project',
    intro: 'Fill in what you know. We will turn it into a message that you send from your own WhatsApp or email.',
    directTitle: 'Or contact us directly',
    email: 'Email',
    whatsapp: 'WhatsApp',
    phone: 'Phone',
    based: 'Based in Cyprus, working with clients locally and internationally.',
    notReady: 'Direct contact details are being added. Until then, you can prepare your enquiry here and copy it.',
  },

  form: {
    required: 'Fields are required unless marked optional.',
    optional: 'optional',
    name: 'Your name',
    business: 'Business name',
    email: 'Email',
    service: 'What are you interested in?',
    budget: 'Estimated budget',
    description: 'About your project',
    descriptionHint: 'What does your business do, and what would you like to change?',
    choose: 'Choose one',
    servicesGroup: 'Services',
    packagesGroup: 'Packages',
    notSure: 'Not sure yet',
    budgets: ['Under €300', '€300 to €750', '€750 to €1,500', 'Over €1,500', 'A monthly budget', 'Not sure yet'],
    viaWhatsapp: 'Continue in WhatsApp',
    viaEmail: 'Continue in email',
    copy: 'Copy enquiry text',
    errors: {
      name: 'Enter your name.',
      email: 'Enter an email address, such as name@example.com.',
      description: 'Describe your project in a sentence or two.',
      summary: 'Some details are missing. Check the marked fields.',
    },
    openedWhatsapp:
      'Your enquiry is ready in WhatsApp. It is not sent until you press send there. If WhatsApp did not open, copy the text below.',
    openedEmail:
      'Your enquiry is ready in your email app. It is not sent until you press send there. If no app opened, copy the text instead.',
    copied: 'Copied. The enquiry has not been sent yet. Paste it into a message to us.',
    copyFailed: 'Your browser blocked copying. Select the text below and copy it yourself.',
    previewLabel: 'Your enquiry',
    privacy: 'This form does not send or store anything by itself.',
    messageTitle: 'Project enquiry',
    messageName: 'Name',
    messageInterest: 'Interested in',
  },

  footer: {
    label: 'Footer',
    pages: 'Pages',
    contact: 'Contact',
    follow: 'Follow',
    credits: 'Privacy and credits',
  },

  creditsPage: {
    title: 'Privacy and credits',
    privacyTitle: 'Privacy',
    privacy: [
      'This website has no analytics, advertising or tracking cookies.',
      'If you choose a language, your browser remembers it on your own device. Nothing about it is sent to us.',
      'The enquiry form prepares a message on your device. We receive it only if you send it through WhatsApp or email, and those services handle it under their own privacy terms.',
    ],
    imagesTitle: 'Images',
    imagesIntro: 'Some images are by other photographers and are used under open licences. They are not presented as studio work.',
  },

  notFound: {
    title: 'This page isn’t here.',
    body: 'The address may have changed, or the link may be incomplete.',
    home: 'Go to the home page',
  },

  seo: {
    home: {
      title: 'Ilseven Studio | Websites, film and software in Cyprus',
      description:
        'Independent digital studio in Cyprus. Website design, photography and video, social media content and business automation, with clear starting prices.',
    },
    services: {
      title: 'Services | Ilseven Studio',
      description:
        'Website design and development, photography and video production, social media content, and custom software for small and medium-sized businesses.',
    },
    packages: {
      title: 'Packages and pricing | Ilseven Studio',
      description:
        'Websites from €350, short-form video from €75, monthly social content from €200 and custom software from €300. See what each package includes.',
    },
    portfolio: {
      title: 'Work | Ilseven Studio',
      description: 'Websites, software, film and community projects by Ilseven Studio, with studio concepts clearly labelled.',
    },
    about: {
      title: 'About | Ilseven Studio',
      description:
        'Ilseven Studio is a founder-led digital studio in Cyprus, run by Suay İlseven, whose background joins software engineering with photography and film.',
    },
    contact: {
      title: 'Start a project | Ilseven Studio',
      description: 'Tell us about your business and what you need. Prepare your enquiry and send it through WhatsApp or email.',
    },
    credits: {
      title: 'Privacy and credits | Ilseven Studio',
      description: 'How this website treats your data, and credits for the images it uses.',
    },
    notFound: { title: 'Page not found | Ilseven Studio', description: 'This page could not be found.' },
  },
}

export type Copy = typeof en
