import type { ProductId, RouteKey } from "./constants";
import type { Locale } from "./i18n";

interface TitledText {
  title: string;
  text: string;
}

interface ProductCopy {
  name: string;
  description: string;
  /** Longer copy for the products page. General facts about the rice, not company claims. */
  detail: string;
  /** Add confirmed specifications here and the products page lists them. Leave empty until then. */
  specs: Array<{ label: string; value: string }>;
}

export interface FormCopy {
  name: string;
  business: string;
  phone: string;
  email: string;
  product: string;
  productPlaceholder: string;
  productSeveral: string;
  quantity: string;
  quantityHint: string;
  message: string;
  optional: string;
  submit: string;
  note: string;
  opened: string;
  openAgain: string;
  errors: {
    summary: string;
    name: string;
    phoneRequired: string;
    phoneInvalid: string;
    email: string;
    product: string;
    quantity: string;
    message: string;
  };
}

export interface Dictionary {
  meta: Record<RouteKey, { title: string; description: string }>;
  nav: Record<RouteKey, string>;
  common: {
    skipToContent: string;
    openMenu: string;
    closeMenu: string;
    mainNavigation: string;
    language: string;
    enquire: string;
    /** Contains {product}. */
    enquireAbout: string;
    whatsappUs: string;
    call: string;
    phone: string;
    email: string;
    whatsapp: string;
    address: string;
    mapTitle: string;
    opensNewTab: string;
  };
  whatsapp: {
    general: string;
    /** Contains {product}. */
    product: string;
    wholesale: string;
    retail: string;
    formContact: string;
    formWholesale: string;
  };
  products: Record<ProductId, ProductCopy>;
  home: {
    hero: {
      title: [string, string];
      text: string;
      explore: string;
      enquire: string;
      imageAlt: string;
      /** Small print around the photograph. `range` follows the order of productIds. */
      labels: { supply: string; trade: string; range: [string, string, string] };
    };
    intro: { label: string; title: string; text: string; link: string; imageAlt: string };
    products: { label: string; title: string; imageAlts: Record<ProductId, string> };
    grain: { title: string; text: string; items: Record<ProductId, { text: string; imageAlt: string }> };
    supply: {
      title: string;
      wholesale: TitledText & { cta: string; imageAlt: string };
      retail: TitledText & { cta: string; imageAlt: string };
    };
    why: { title: string; items: TitledText[] };
  };
  cta: TitledText;
  about: {
    label: string;
    title: string;
    lead: string;
    heroAlt: string;
    work: { title: string; text: string };
    range: { title: string; link: string };
    wideAlt: string;
    approach: TitledText[];
  };
  productsPage: {
    title: string;
    lead: string;
    imageAlts: Record<ProductId, string>;
    specsTitle: string;
    askTitle: string;
    askItems: string[];
    bulkPrompt: string;
    bulkLink: string;
  };
  wholesale: {
    title: string;
    lead: string;
    heroAlt: string;
    cta: string;
    detailsTitle: string;
    details: TitledText[];
    formTitle: string;
    formText: string;
  };
  contact: {
    title: string;
    lead: string;
    imageAlt: string;
    formTitle: string;
    locationTitle: string;
  };
  form: FormCopy;
  footer: { tagline: string; pages: string; products: string; contact: string; rights: string; photos: string };
  credits: { title: string; text: string; photoBy: string; licence: string };
  notFound: { title: string; text: string; home: string };
}

const en: Dictionary = {
  meta: {
    home: {
      title: "LK TRADERS | Regular, Broken and Black Rice Supplier",
      description:
        "LK TRADERS supplies regular rice, broken rice and black rice for wholesale and retail requirements. Enquire by WhatsApp or phone.",
    },
    about: {
      title: "About LK TRADERS | Rice Trading Business",
      description:
        "LK TRADERS is a rice trading business serving wholesale and retail customers with regular rice, broken rice and black rice.",
    },
    products: {
      title: "Our Rice: Regular, Broken and Black | LK TRADERS",
      description:
        "See the three kinds of rice LK TRADERS deals in, and ask about availability and pricing for the quantity you need.",
    },
    wholesale: {
      title: "Wholesale Rice Enquiries | LK TRADERS",
      description:
        "Buying rice in bulk? Send LK TRADERS the product and quantity you need and continue the conversation on WhatsApp.",
    },
    contact: {
      title: "Contact LK TRADERS | Rice Enquiries",
      description: "Call, email or WhatsApp LK TRADERS about rice products, availability, pricing and bulk or retail orders.",
    },
  },
  nav: {
    home: "Home",
    about: "About",
    products: "Our Rice",
    wholesale: "Wholesale",
    contact: "Contact",
  },
  common: {
    skipToContent: "Skip to content",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    mainNavigation: "Main navigation",
    language: "Language",
    enquire: "Start an Enquiry",
    enquireAbout: "Enquire about {product}",
    whatsappUs: "WhatsApp Us",
    call: "Call LK TRADERS",
    phone: "Phone",
    email: "Email",
    whatsapp: "WhatsApp",
    address: "Address",
    mapTitle: "Map showing the LK TRADERS location",
    opensNewTab: "opens in a new tab",
  },
  whatsapp: {
    general: "Hello LK TRADERS, I would like to know more about your rice.",
    product: "Hello LK TRADERS, I am interested in {product}. Please share availability and pricing details.",
    wholesale: "Hello LK TRADERS, I have a wholesale enquiry. Please share details about bulk rice supply.",
    retail: "Hello LK TRADERS, I have a retail enquiry. Please share which rice is available and the price.",
    formContact: "Hello LK TRADERS, I have an enquiry.",
    formWholesale: "Hello LK TRADERS, I have a wholesale enquiry.",
  },
  products: {
    regular: {
      name: "Regular Rice",
      description: "Rice for everyday requirements, suitable for households, retailers and business buyers.",
      detail:
        "This is the rice that goes on the table every day. Tell us what you cook or who you sell to, and we will tell you what we have.",
      specs: [],
    },
    broken: {
      name: "Broken Rice",
      description: "A practical rice option for customers and businesses with specific purchasing requirements.",
      detail:
        "The same grain in smaller pieces. It softens quickly in the pot, which is why many kitchens use it for kanji, upma and batters.",
      specs: [],
    },
    black: {
      name: "Black Rice",
      description: "A distinctive rice variety recognised by its naturally dark grains.",
      detail:
        "The colour sits in the outer layer of the grain and deepens to purple when cooked. It keeps a firmer bite than white rice.",
      specs: [],
    },
  },
  home: {
    hero: {
      title: ["Good Grain.", "Good Business."],
      text: "LK TRADERS supplies regular rice, broken rice and black rice for wholesale and retail requirements.",
      explore: "Explore Our Rice",
      enquire: "Start an Enquiry",
      imageAlt: "White rice falling in a thin stream onto a small cone and sweeping right across a matte forest green surface",
      labels: { supply: "LK TRADERS / Rice Supply", trade: "Wholesale & Retail", range: ["Regular", "Broken", "Black"] },
    },
    intro: {
      label: "About LK TRADERS",
      title: "Built Around Quality. Focused on Supply.",
      text: "LK TRADERS is a rice trading business serving customers across wholesale and retail markets. We deal in regular rice, broken rice and black rice, with a focus on product quality, competitive pricing and lasting customer relationships.",
      link: "More about the business",
      imageAlt: "An unbleached cotton bag with a rolled-down rim, filled to the brim with white rice on an ivory surface",
    },
    products: {
      label: "Our products",
      title: "Find the Rice That Fits Your Needs.",
      imageAlts: {
        regular: "A cylindrical aged-brass rice measure heaped with a dome of white rice on an olive surface",
        broken: "Broken white rice raked into diagonal parallel furrows under low sunlight",
        black: "A circular disc of black rice with a single curved line parted through it on a charcoal surface",
      },
    },
    grain: {
      title: "Look Closely.",
      text: "Put the three side by side and you can tell them apart before you read a label.",
      items: {
        regular: { text: "Pale, whole grains.", imageAlt: "Close-up of whole white rice grains" },
        broken: { text: "Small pieces, uneven in size.", imageAlt: "Close-up of broken rice pieces" },
        black: { text: "Dark grains, from brown to nearly black.", imageAlt: "Close-up of black rice grains" },
      },
    },
    supply: {
      title: "Different Needs. One Reliable Supply Partner.",
      wholesale: {
        title: "Wholesale",
        text: "Looking for rice in bulk? Connect with our team to discuss your product requirements and purchasing quantities.",
        cta: "Wholesale Enquiry",
        imageAlt: "Three full, hand-stitched plain jute sacks stacked against an ivory limewashed wall in slanted sunlight",
      },
      retail: {
        title: "Retail",
        text: "Need rice for your regular requirements? Get in touch with us for product information and availability.",
        cta: "Retail Enquiry",
        imageAlt: "A tilted aged-brass measure pouring a thin stream of white rice into a clear glass jar on an ivory surface",
      },
    },
    why: {
      title: "What Matters in Every Order.",
      items: [
        { title: "Quality Focus", text: "Attention to the quality of the rice products we supply." },
        { title: "Competitive Pricing", text: "Pricing that considers customer and business requirements." },
        { title: "Customer Relationships", text: "Building lasting relationships through clear communication." },
        { title: "Wholesale & Retail", text: "Serving different purchasing needs through our rice trading business." },
      ],
    },
  },
  cta: {
    title: "Let’s Talk About Your Rice Requirements.",
    text: "Whether you’re purchasing for your business or household, get in touch with LK TRADERS.",
  },
  about: {
    label: "About LK TRADERS",
    title: "Focused on Rice. Committed to Relationships.",
    lead: "We buy and sell rice. It is the one thing we do, for shops and businesses that order in bulk and for families who need it at home.",
    heroAlt: "Ripe ears of paddy, close up",
    work: {
      title: "What we do",
      text: "LK TRADERS supplies three kinds of rice to wholesale and retail customers. Some buyers know exactly what they want and how many bags. Others want to ask a few questions first. Both are welcome, and both speak to us directly.",
    },
    range: { title: "What we supply", link: "See the details" },
    wideAlt: "Three wooden spoons of rice on brown paper, with loose grains scattered around them",
    approach: [
      {
        title: "How we think about quality",
        text: "Rice should be what the buyer was told it would be. We pay attention to what we supply, and we would rather answer your questions before the order than after it.",
      },
      {
        title: "Wholesale and retail",
        text: "A bulk buyer needs a clear price for a quantity. A household needs to know what is available. We handle the two differently because they are different.",
      },
      {
        title: "Working with customers",
        text: "People buy rice again and again, so we look beyond a single sale. Call or message us and you will get a straight answer.",
      },
    ],
  },
  productsPage: {
    title: "Three Kinds of Rice.",
    lead: "Regular, broken and black. Availability and prices change, so we share both when you ask.",
    imageAlts: {
      regular: "White rice in a wide wooden bowl with a small wooden scoop",
      broken: "Broken rice in soft daylight, close enough to see each piece",
      black: "Black rice filling a dark bowl",
    },
    specsTitle: "Details",
    askTitle: "Ask us about",
    askItems: ["Current availability", "Price for your quantity", "Packing"],
    bulkPrompt: "Buying for a shop or business?",
    bulkLink: "Send a wholesale enquiry",
  },
  wholesale: {
    title: "Rice for Shops and Businesses.",
    lead: "Tell us which rice you need and how much. We will come back to you about availability and price.",
    heroAlt: "Jute sacks of grain, tied and packed closely together",
    cta: "Fill in the enquiry form",
    detailsTitle: "What helps us answer quickly",
    details: [
      { title: "The rice", text: "Regular, broken or black. Mention it if you need more than one." },
      { title: "The quantity", text: "A rough figure is fine, in kilograms, bags or tonnes." },
      { title: "Your plans", text: "Where the rice should go, how often you buy, and anything else we should know." },
    ],
    formTitle: "Wholesale enquiry",
    formText: "Fill this in and we will turn it into a WhatsApp message for you to check and send.",
  },
  contact: {
    title: "Call, Write or Message.",
    lead: "Ask about a product, a price or an order. WhatsApp is the easiest way to send us your requirement.",
    imageAlt: "White rice spilling from a wooden scoop onto a dark stone surface",
    formTitle: "Send a message",
    locationTitle: "Find us",
  },
  form: {
    name: "Full Name",
    business: "Business Name",
    phone: "Phone Number",
    email: "Email",
    product: "Product Interested In",
    productPlaceholder: "Select a product",
    productSeveral: "More than one product",
    quantity: "Required Quantity",
    quantityHint: "For example: 500 kg or 20 bags",
    message: "Message",
    optional: "optional",
    submit: "Continue on WhatsApp",
    note: "This opens WhatsApp with your details filled in. Your enquiry reaches us only when you press send there. This website does not store it.",
    opened: "Your message is ready in WhatsApp. Press send there to complete your enquiry.",
    openAgain: "WhatsApp did not open? Try this link",
    errors: {
      summary: "Please check the highlighted fields.",
      name: "Enter your full name.",
      phoneRequired: "Enter your phone number.",
      phoneInvalid: "Enter a valid phone number with 10 to 15 digits.",
      email: "Enter a valid email address, such as name@example.com.",
      product: "Select a product.",
      quantity: "Enter the quantity you need.",
      message: "Enter your message.",
    },
  },
  footer: {
    tagline: "Rice trading and distribution. Regular, broken and black rice for wholesale and retail customers.",
    pages: "Pages",
    products: "Rice",
    contact: "Contact",
    rights: "All rights reserved.",
    photos: "Photo credits",
  },
  credits: {
    title: "Photo credits",
    text: "Photographs on this website are stock images used under open licences, cropped and colour-adjusted for layout. They do not show LK TRADERS premises, staff or stock.",
    photoBy: "Photo by",
    licence: "Licence",
  },
  notFound: {
    title: "Page not found",
    text: "The page you are looking for does not exist or has moved.",
    home: "Go to the homepage",
  },
};

const ta: Dictionary = {
  meta: {
    home: {
      title: "LK TRADERS | சாப்பாட்டு அரிசி, நொய் அரிசி, கருப்பு அரிசி",
      description:
        "சாப்பாட்டு அரிசி, நொய் அரிசி, கருப்பு அரிசி ஆகியவற்றை LK TRADERS மொத்தமாகவும் சில்லறையாகவும் வழங்குகிறது. வாட்ஸ்அப் அல்லது தொலைபேசியில் கேளுங்கள்.",
    },
    about: {
      title: "எங்களைப் பற்றி | LK TRADERS அரிசி வணிகம்",
      description:
        "LK TRADERS ஒரு அரிசி வணிக நிறுவனம். மொத்த, சில்லறை வாடிக்கையாளர்களுக்குச் சாப்பாட்டு அரிசி, நொய் அரிசி, கருப்பு அரிசி வழங்குகிறோம்.",
    },
    products: {
      title: "எங்கள் அரிசி வகைகள் | LK TRADERS",
      description:
        "LK TRADERS விற்கும் மூன்று அரிசி வகைகளைப் பாருங்கள். உங்களுக்குத் தேவையான அளவுக்கு இருப்பும் விலையும் கேளுங்கள்.",
    },
    wholesale: {
      title: "மொத்த விற்பனை | LK TRADERS",
      description:
        "மொத்தமாக அரிசி வாங்குகிறீர்களா? எந்த அரிசி, எவ்வளவு என்று LK TRADERS நிறுவனத்திடம் சொல்லுங்கள். வாட்ஸ்அப்பில் பேசலாம்.",
    },
    contact: {
      title: "தொடர்புக்கு | LK TRADERS",
      description:
        "அரிசி வகைகள், இருப்பு, விலை, மொத்த மற்றும் சில்லறை ஆர்டர்கள் பற்றி LK TRADERS நிறுவனத்தை அழைக்கலாம், மின்னஞ்சல் அல்லது வாட்ஸ்அப் அனுப்பலாம்.",
    },
  },
  nav: {
    home: "முகப்பு",
    about: "எங்களைப் பற்றி",
    products: "அரிசி",
    wholesale: "மொத்த விற்பனை",
    contact: "தொடர்புக்கு",
  },
  common: {
    skipToContent: "உள்ளடக்கத்திற்குச் செல்லவும்",
    openMenu: "மெனுவைத் திறக்கவும்",
    closeMenu: "மெனுவை மூடவும்",
    mainNavigation: "முதன்மை மெனு",
    language: "மொழி",
    enquire: "விவரம் கேளுங்கள்",
    enquireAbout: "{product} வேண்டும்",
    whatsappUs: "வாட்ஸ்அப் செய்யுங்கள்",
    call: "எங்களை அழையுங்கள்",
    phone: "தொலைபேசி",
    email: "மின்னஞ்சல்",
    whatsapp: "வாட்ஸ்அப்",
    address: "முகவரி",
    mapTitle: "LK TRADERS இருப்பிடத்தைக் காட்டும் வரைபடம்",
    opensNewTab: "புதிய தாவலில் திறக்கும்",
  },
  whatsapp: {
    general: "வணக்கம் LK TRADERS, உங்கள் அரிசி வகைகளைப் பற்றித் தெரிந்துகொள்ள விரும்புகிறேன்.",
    product: "வணக்கம் LK TRADERS, எனக்கு {product} வேண்டும். இருப்பு, விலை விவரங்களைச் சொல்லுங்கள்.",
    wholesale: "வணக்கம் LK TRADERS, மொத்தமாக அரிசி வாங்க விரும்புகிறேன். விவரங்களைச் சொல்லுங்கள்.",
    retail: "வணக்கம் LK TRADERS, வீட்டுத் தேவைக்கு அரிசி வேண்டும். என்ன அரிசி இருக்கிறது, விலை என்ன என்று சொல்லுங்கள்.",
    formContact: "வணக்கம் LK TRADERS, உங்களிடம் ஒரு விவரம் கேட்க வேண்டும்.",
    formWholesale: "வணக்கம் LK TRADERS, மொத்தமாக அரிசி வாங்க விரும்புகிறேன்.",
  },
  products: {
    regular: {
      name: "சாப்பாட்டு அரிசி",
      description: "அன்றாடத் தேவைக்கான அரிசி. வீடுகள், கடைகள், வணிக வாடிக்கையாளர்கள் எல்லோருக்கும் ஏற்றது.",
      detail:
        "தினமும் சோறாகச் சமைக்கும் அரிசி இது. எதற்கு வேண்டும், யாருக்கு விற்கிறீர்கள் என்று சொல்லுங்கள். எங்களிடம் இருப்பதைச் சொல்கிறோம்.",
      specs: [],
    },
    broken: {
      name: "நொய் அரிசி",
      description: "குறிப்பிட்ட தேவைக்காக வாங்கும் வாடிக்கையாளர்களுக்கும் வணிகங்களுக்கும் நடைமுறைக்கு ஏற்ற அரிசி.",
      detail:
        "அதே அரிசிதான், சிறு துண்டுகளாக. சீக்கிரம் குழைந்து வேகும். அதனால்தான் கஞ்சி, உப்புமா, மாவு அரைக்க எனப் பல வீடுகளில் பயன்படுத்துகிறார்கள்.",
      specs: [],
    },
    black: {
      name: "கருப்பு அரிசி",
      description: "இயற்கையாகவே கருமையான மணிகளால் தனித்துத் தெரியும் அரிசி வகை.",
      detail:
        "கருமை நிறம் அரிசியின் வெளிப்புற அடுக்கில் இருக்கிறது. வெந்ததும் அடர் ஊதாவாக மாறும். வெள்ளை அரிசியைவிடச் சற்று உறுதியாக இருக்கும்.",
      specs: [],
    },
  },
  home: {
    hero: {
      title: ["நல்ல அரிசி.", "நல்ல வணிகம்."],
      text: "சாப்பாட்டு அரிசி, நொய் அரிசி, கருப்பு அரிசி. மொத்தத் தேவைக்கும் சில்லறைத் தேவைக்கும் LK TRADERS வழங்குகிறது.",
      explore: "எங்கள் அரிசியைப் பாருங்கள்",
      enquire: "விவரம் கேளுங்கள்",
      imageAlt: "அடர் பச்சைப் பின்னணியில் மெல்லிய கோடாக விழுந்து வலப்புறம் பரவும் வெள்ளை அரிசி",
      labels: {
        supply: "LK TRADERS / அரிசி விநியோகம்",
        trade: "மொத்தம், சில்லறை",
        range: ["சாப்பாட்டு அரிசி", "நொய் அரிசி", "கருப்பு அரிசி"],
      },
    },
    intro: {
      label: "LK TRADERS பற்றி",
      title: "தரத்தை மையமாகக் கொண்டு, விநியோகத்தில் கவனம்.",
      text: "LK TRADERS மொத்த, சில்லறைச் சந்தைகளில் அரிசி விற்கும் வணிக நிறுவனம். சாப்பாட்டு அரிசி, நொய் அரிசி, கருப்பு அரிசி ஆகிய மூன்றையும் விற்கிறோம். தரம், போட்டியான விலை, நீடித்த வாடிக்கையாளர் உறவு ஆகியவற்றில் கவனமாக இருக்கிறோம்.",
      link: "எங்கள் வணிகம் பற்றி மேலும்",
      imageAlt: "தந்த நிறப் பின்னணியில் விளிம்பு மடித்த சலவை செய்யாத பருத்திப் பை நிறைய வெள்ளை அரிசி",
    },
    products: {
      label: "எங்கள் பொருட்கள்",
      title: "உங்கள் தேவைக்கு ஏற்ற அரிசியைத் தேர்ந்தெடுங்கள்.",
      imageAlts: {
        regular: "ஆலிவ் நிறப் பின்னணியில் பித்தளைப் படியில் குவித்த வெள்ளை அரிசி",
        broken: "வெயிலில் சாய்வான வரப்புகளாக வாரப்பட்ட நொய் அரிசி",
        black: "கரி நிறப் பின்னணியில் வட்டமாகப் பரப்பி நடுவே வளைவான கோடு இட்ட கருப்பு அரிசி",
      },
    },
    grain: {
      title: "அருகில் பாருங்கள்.",
      text: "மூன்றையும் பக்கத்தில் வைத்துப் பார்த்தால், பெயரைப் படிக்காமலே வித்தியாசம் தெரியும்.",
      items: {
        regular: { text: "வெளிர் நிற முழு அரிசி.", imageAlt: "முழு வெள்ளை அரிசியின் நெருக்கமான படம்" },
        broken: { text: "ஒரே அளவில் இல்லாத சிறு துண்டுகள்.", imageAlt: "நொய் அரிசியின் நெருக்கமான படம்" },
        black: { text: "பழுப்பு முதல் கருப்பு வரை, கருமையான மணிகள்.", imageAlt: "கருப்பு அரிசியின் நெருக்கமான படம்" },
      },
    },
    supply: {
      title: "தேவைகள் வேறு. நம்பி வாங்க ஒரே இடம்.",
      wholesale: {
        title: "மொத்த விற்பனை",
        text: "மொத்தமாக அரிசி தேடுகிறீர்களா? எந்த அரிசி, எவ்வளவு வேண்டும் என்று எங்களிடம் பேசுங்கள்.",
        cta: "மொத்த விலை கேளுங்கள்",
        imageAlt: "தந்த நிறச் சுவரின் முன் சாய்வான வெயிலில் அடுக்கிய மூன்று வெற்றுச் சணல் மூட்டைகள்",
      },
      retail: {
        title: "சில்லறை விற்பனை",
        text: "வழக்கமான தேவைக்கு அரிசி வேண்டுமா? என்ன அரிசி இருக்கிறது என்று எங்களைத் தொடர்பு கொண்டு கேளுங்கள்.",
        cta: "சில்லறை விலை கேளுங்கள்",
        imageAlt: "தந்த நிறப் பின்னணியில் சாய்ந்த பித்தளைப் படியிலிருந்து கண்ணாடி ஜாடியில் விழும் வெள்ளை அரிசி",
      },
    },
    why: {
      title: "ஒவ்வொரு ஆர்டரிலும் முக்கியமானவை.",
      items: [
        { title: "தரத்தில் கவனம்", text: "நாங்கள் வழங்கும் அரிசியின் தரத்தைக் கவனமாகப் பார்க்கிறோம்." },
        { title: "போட்டியான விலை", text: "வாடிக்கையாளர், வணிகம் இருவரின் தேவையையும் கருத்தில் கொண்ட விலை." },
        { title: "வாடிக்கையாளர் உறவு", text: "தெளிவாகப் பேசி, நீண்ட நாள் நீடிக்கும் உறவை வளர்க்கிறோம்." },
        { title: "மொத்தம், சில்லறை", text: "வெவ்வேறு கொள்முதல் தேவைகளுக்கு எங்கள் அரிசி வணிகம் உதவுகிறது." },
      ],
    },
  },
  cta: {
    title: "உங்களுக்கு என்ன அரிசி வேண்டும்? பேசுவோம்.",
    text: "வணிகத்திற்கோ வீட்டிற்கோ, அரிசி வாங்க LK TRADERS நிறுவனத்தைத் தொடர்பு கொள்ளுங்கள்.",
  },
  about: {
    label: "LK TRADERS பற்றி",
    title: "அரிசியில் கவனம். உறவில் உறுதி.",
    lead: "அரிசி வாங்கி விற்பதே எங்கள் வேலை. மொத்தமாக வாங்கும் கடைகளுக்கும் வணிகங்களுக்கும், வீட்டுக்கு வாங்கும் குடும்பங்களுக்கும் விற்கிறோம்.",
    heroAlt: "முற்றிய நெற்கதிர்களின் நெருக்கமான படம்",
    work: {
      title: "நாங்கள் செய்வது",
      text: "LK TRADERS மூன்று வகை அரிசியை மொத்த, சில்லறை வாடிக்கையாளர்களுக்கு வழங்குகிறது. சிலருக்கு எந்த அரிசி, எத்தனை மூட்டை என்று முன்பே தெரியும். சிலர் முதலில் சில கேள்விகள் கேட்பார்கள். இருவரும் எங்களிடம் நேரடியாகப் பேசலாம்.",
    },
    range: { title: "நாங்கள் விற்கும் அரிசி", link: "விவரங்களைப் பாருங்கள்" },
    wideAlt: "பழுப்புக் காகிதத்தில் மூன்று மரக்கரண்டி அரிசி, சுற்றிலும் சிதறிய அரிசி",
    approach: [
      {
        title: "தரம் பற்றி எங்கள் எண்ணம்",
        text: "சொன்ன அரிசிதான் வாங்குபவருக்குக் கிடைக்க வேண்டும். வழங்கும் அரிசியைக் கவனமாகப் பார்க்கிறோம். ஆர்டருக்குப் பிறகு அல்ல, முன்பே உங்கள் கேள்விகளுக்குப் பதில் சொல்ல விரும்புகிறோம்.",
      },
      {
        title: "மொத்தமும் சில்லறையும்",
        text: "மொத்தமாக வாங்குபவருக்கு அளவுக்கேற்ற தெளிவான விலை வேண்டும். வீட்டுக்கு வாங்குபவருக்கு என்ன இருக்கிறது என்று தெரிய வேண்டும். இரண்டும் வேறு என்பதால் தனித்தனியாகக் கவனிக்கிறோம்.",
      },
      {
        title: "உறவு நீடிக்க",
        text: "அரிசி மீண்டும் மீண்டும் வாங்கும் பொருள். அதனால் ஒரு விற்பனையோடு நாங்கள் நிறுத்திக்கொள்வதில்லை. அழையுங்கள், செய்தி அனுப்புங்கள், நேரடியான பதில் கிடைக்கும்.",
      },
    ],
  },
  productsPage: {
    title: "மூன்று வகை அரிசி.",
    lead: "சாப்பாட்டு அரிசி, நொய் அரிசி, கருப்பு அரிசி. இருப்பும் விலையும் மாறும் என்பதால் நீங்கள் கேட்கும்போது சொல்கிறோம்.",
    imageAlts: {
      regular: "அகலமான மரக் கிண்ணத்தில் வெள்ளை அரிசி, மேலே சிறு மர அள்ளி",
      broken: "மென்மையான வெளிச்சத்தில் நொய் அரிசியின் நெருக்கமான படம்",
      black: "கருநிறக் கிண்ணம் நிறையக் கருப்பு அரிசி",
    },
    specsTitle: "விவரங்கள்",
    askTitle: "எங்களிடம் கேட்கலாம்",
    askItems: ["இப்போது உள்ள இருப்பு", "உங்கள் அளவுக்கான விலை", "பேக்கிங்"],
    bulkPrompt: "கடைக்கோ வணிகத்திற்கோ வாங்குகிறீர்களா?",
    bulkLink: "மொத்த விலை கேளுங்கள்",
  },
  wholesale: {
    title: "கடைகளுக்கும் வணிகங்களுக்கும் அரிசி.",
    lead: "எந்த அரிசி, எவ்வளவு வேண்டும் என்று சொல்லுங்கள். இருப்பு, விலை விவரங்களுடன் உங்களைத் தொடர்பு கொள்கிறோம்.",
    heroAlt: "நெருக்கமாக அடுக்கிக் கட்டிய தானியச் சணல் மூட்டைகள்",
    cta: "படிவத்தை நிரப்புங்கள்",
    detailsTitle: "விரைவாகப் பதில் சொல்ல உதவுபவை",
    details: [
      { title: "எந்த அரிசி", text: "சாப்பாட்டு அரிசி, நொய் அரிசி அல்லது கருப்பு அரிசி. ஒன்றுக்கு மேல் வேண்டுமென்றால் குறிப்பிடுங்கள்." },
      { title: "எவ்வளவு", text: "கிலோ, மூட்டை அல்லது டன் கணக்கில் தோராயமாகச் சொன்னால் போதும்." },
      { title: "உங்கள் திட்டம்", text: "அரிசி எங்கே போக வேண்டும், எவ்வளவு அடிக்கடி வாங்குவீர்கள், வேறு ஏதேனும் இருந்தால் அதுவும்." },
    ],
    formTitle: "மொத்த கொள்முதல் படிவம்",
    formText: "இதை நிரப்புங்கள். வாட்ஸ்அப் செய்தியாகத் தயார் செய்கிறோம். நீங்கள் பார்த்துவிட்டு அனுப்பலாம்.",
  },
  contact: {
    title: "அழையுங்கள், எழுதுங்கள், செய்தி அனுப்புங்கள்.",
    lead: "அரிசி, விலை, ஆர்டர் எதுவானாலும் கேளுங்கள். உங்கள் தேவையைச் சொல்ல வாட்ஸ்அப் எளிதான வழி.",
    imageAlt: "மர அள்ளியிலிருந்து கருங்கல் மேல் சிதறும் வெள்ளை அரிசி",
    formTitle: "செய்தி அனுப்புங்கள்",
    locationTitle: "எங்கள் இருப்பிடம்",
  },
  form: {
    name: "முழுப் பெயர்",
    business: "நிறுவனத்தின் பெயர்",
    phone: "தொலைபேசி எண்",
    email: "மின்னஞ்சல்",
    product: "தேவையான அரிசி வகை",
    productPlaceholder: "வகையைத் தேர்ந்தெடுக்கவும்",
    productSeveral: "ஒன்றுக்கு மேற்பட்ட வகைகள்",
    quantity: "தேவையான அளவு",
    quantityHint: "எடுத்துக்காட்டு: 500 கிலோ அல்லது 20 மூட்டை",
    message: "செய்தி",
    optional: "விருப்பத்திற்குரியது",
    submit: "வாட்ஸ்அப்பில் தொடரவும்",
    note: "உங்கள் விவரங்களுடன் வாட்ஸ்அப் திறக்கும். அங்கே அனுப்பு பொத்தானை அழுத்தினால் மட்டுமே உங்கள் செய்தி எங்களை வந்தடையும். இந்த இணையதளம் அதைச் சேமிப்பதில்லை.",
    opened: "உங்கள் செய்தி வாட்ஸ்அப்பில் தயாராக உள்ளது. எங்களுக்கு அனுப்ப அங்கே அனுப்பு பொத்தானை அழுத்தவும்.",
    openAgain: "வாட்ஸ்அப் திறக்கவில்லையா? இந்த இணைப்பைப் பயன்படுத்தவும்",
    errors: {
      summary: "குறிக்கப்பட்ட புலங்களைச் சரிபார்க்கவும்.",
      name: "உங்கள் முழுப் பெயரை உள்ளிடவும்.",
      phoneRequired: "உங்கள் தொலைபேசி எண்ணை உள்ளிடவும்.",
      phoneInvalid: "10 முதல் 15 இலக்கங்கள் கொண்ட சரியான எண்ணை உள்ளிடவும்.",
      email: "சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும். எடுத்துக்காட்டு: name@example.com",
      product: "அரிசி வகையைத் தேர்ந்தெடுக்கவும்.",
      quantity: "தேவையான அளவை உள்ளிடவும்.",
      message: "உங்கள் செய்தியை உள்ளிடவும்.",
    },
  },
  footer: {
    tagline: "அரிசி வணிகம், விநியோகம். மொத்த, சில்லறை வாடிக்கையாளர்களுக்குச் சாப்பாட்டு அரிசி, நொய் அரிசி, கருப்பு அரிசி.",
    pages: "பக்கங்கள்",
    products: "அரிசி",
    contact: "தொடர்புக்கு",
    rights: "அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.",
    photos: "பட உரிமைகள்",
  },
  credits: {
    title: "பட உரிமைகள்",
    text: "இந்த இணையதளத்தில் உள்ள படங்கள் திறந்த உரிமங்களின் கீழ் பயன்படுத்தப்படும் பொதுப் படங்கள். வடிவமைப்பிற்காக வெட்டி, நிறம் சரிசெய்யப்பட்டுள்ளன. இவை LK TRADERS நிறுவனத்தின் இடத்தையோ, பணியாளர்களையோ, இருப்பையோ காட்டுபவை அல்ல.",
    photoBy: "படம்",
    licence: "உரிமம்",
  },
  notFound: {
    title: "பக்கம் கிடைக்கவில்லை",
    text: "நீங்கள் தேடும் பக்கம் இல்லை அல்லது மாற்றப்பட்டுள்ளது.",
    home: "முகப்புப் பக்கத்திற்குச் செல்லவும்",
  },
};

/** To add a language: add its code to `locales` in i18n.ts, then its dictionary here. */
export const dictionaries: Record<Locale, Dictionary> = { en, ta };
