// ==========================================================================
// APAN BAZAR - MAIN APPLICATION SCRIPT (app.js)
// Contains state management, UI handlers, products DB, and payment simulation
// ==========================================================================

// 1. PRODUCTS LOCAL DATABASE
const PRODUCTS_DB = [
  // ==========================================
  // 1. DRY FRUITS / ড্রাই ফ্রুটস আইটেম
  // ==========================================
  {
    id: 1,
    name: "প্রিমিয়াম আজওয়া খেজুর (Premium Ajwa Dates)",
    category: "dryfruits",
    categoryLabel: "🍇 ড্রাই ফ্রুটস",
    price: 850,
    oldPrice: 1000,
    rating: 4.9,
    reviewsCount: 142,
    image: "https://images.unsplash.com/photo-1569870499745-46b73a6a9ef3?auto=format&fit=crop&q=80&w=400",
    benefits: "সৌদি আরবের মদিনা শরিফের সেরা মানের আজওয়া খেজুর। প্রাকৃতিকভাবে মিষ্টি, পুষ্টিগুণে ভরপুর এবং অত্যন্ত সুস্বাদু।",
    specifications: { origin: "Medina, Saudi Arabia", weight: "500g", type: "Premium Organic Ajwa", shelfLife: "1 Year" }
  },
  {
    id: 2,
    name: "প্রিমিয়াম কাজুবাদাম (Premium Cashew Nuts)",
    category: "dryfruits",
    categoryLabel: "🍇 ড্রাই ফ্রুটস",
    price: 450,
    oldPrice: 520,
    rating: 4.8,
    reviewsCount: 96,
    image: "https://images.unsplash.com/photo-1508061253366-f7da158b6d96?auto=format&fit=crop&q=80&w=400",
    benefits: "বাছাইকৃত বড় সাইজের প্রিমিয়াম কাঁচা বা ভাজা কাজুবাদাম। স্বাস্থ্যকর ফ্যাট ও খনিজ উপাদানের চমৎকার উৎস।",
    specifications: { origin: "Bandarban, Bangladesh", weight: "250g", type: "Premium Raw/Roasted", shelfLife: "6 Months" }
  },
  {
    id: 3,
    name: "প্রিমিয়াম কাঠবাদাম (Premium Almonds)",
    category: "dryfruits",
    categoryLabel: "🍇 ড্রাই ফ্রুটস",
    price: 380,
    oldPrice: 450,
    rating: 4.9,
    reviewsCount: 112,
    image: "https://images.unsplash.com/photo-1508061458087-0cf3b7cf3b4b?auto=format&fit=crop&q=80&w=400",
    benefits: "সেরা মানের ক্যালিফোর্নিয়া কাঠবাদাম। হৃদযন্ত্র ভালো রাখতে এবং স্মৃতিশক্তি বৃদ্ধিতে সাহায্য করে।",
    specifications: { origin: "California, USA", weight: "250g", type: "Premium Whole Almonds", shelfLife: "8 Months" }
  },
  {
    id: 4,
    name: "প্রিমিয়াম পেস্তাবাদাম (Premium Pistachios)",
    category: "dryfruits",
    categoryLabel: "🍇 ড্রাই ফ্রুটস",
    price: 650,
    oldPrice: 750,
    rating: 4.7,
    reviewsCount: 78,
    image: "https://images.unsplash.com/photo-1567894250201-7c22d03a2153?auto=format&fit=crop&q=80&w=400",
    benefits: "লবণাক্ত ও মুচমুচে প্রিমিয়াম পেস্তাবাদাম। এটি ডায়েটের জন্য একটি চমৎকার এনার্জি বুস্টার স্ন্যাকস।",
    specifications: { origin: "Iran", weight: "250g", type: "Salted Pistachios", shelfLife: "6 Months" }
  },
  {
    id: 5,
    name: "প্রিমিয়াম আখরোট (Premium Walnuts)",
    category: "dryfruits",
    categoryLabel: "🍇 ড্রাই ফ্রুটস",
    price: 550,
    oldPrice: 650,
    rating: 4.8,
    reviewsCount: 84,
    image: "https://images.unsplash.com/photo-1589883661923-6476cb0ae9f2?auto=format&fit=crop&q=80&w=400",
    benefits: "সেরা মানের ওমেগা-৩ সমৃদ্ধ প্রিমিয়াম আখরোট। মস্তিষ্কের কার্যক্ষমতা উন্নত করতে সাহায্য করে।",
    specifications: { origin: "Chile", weight: "250g", type: "Shelled Walnut Halves", shelfLife: "6 Months" }
  },
  {
    id: 6,
    name: "মধুময় বাদাম (Honey Nuts Superfood)",
    category: "dryfruits",
    categoryLabel: "🍇 ড্রাই ফ্রুটস",
    price: 1250,
    oldPrice: 1700,
    rating: 4.9,
    reviewsCount: 184,
    image: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?auto=format&fit=crop&q=80&w=400",
    benefits: "সুন্দরবনের খাঁটি মধুর সাথে কাজু, পেস্তা, কাঠবাদাম, আখরোট ও কিশমিশের পুষ্টিকর মিশ্রণ।",
    specifications: { origin: "Apan Bazar, Bangladesh", weight: "500g", type: "Honey Nut Mix", shelfLife: "1 Year" }
  },
  {
    id: 7,
    name: "প্রিমিয়াম ত্বীন ফল (Dried Figs / Tin Fruit)",
    category: "dryfruits",
    categoryLabel: "🍇 ড্রাই ফ্রুটস",
    price: 950,
    oldPrice: 1100,
    rating: 4.9,
    reviewsCount: 65,
    image: "https://images.unsplash.com/photo-1560180474-e8563fd75bab?auto=format&fit=crop&q=80&w=400",
    benefits: "ঐতিহ্যবাহী মরুভূমির ডুমুর বা ত্বীন ফল। কোষ্ঠকাঠিন্য দূর করতে ও শক্তি বাড়াতে কার্যকরী।",
    specifications: { origin: "Turkey", weight: "500g", type: "Dried Soft Figs", shelfLife: "1 Year" }
  },
  {
    id: 8,
    name: "প্রিমিয়াম ড্রাই এপ্রিকোট (Dried Apricots)",
    category: "dryfruits",
    categoryLabel: "🍇 ড্রাই ফ্রুটস",
    price: 750,
    oldPrice: 850,
    rating: 4.8,
    reviewsCount: 52,
    image: "https://images.unsplash.com/photo-1506084868230-bb9d95c24759?auto=format&fit=crop&q=80&w=400",
    benefits: "প্রাকৃতিক উপায়ে শুকানো সুস্বাদু খোবানি বা এপ্রিকোট। প্রচুর ভিটামিন-এ ও ফাইবার সমৃদ্ধ।",
    specifications: { origin: "Turkey", weight: "500g", type: "Dried Orange Apricots", shelfLife: "1 Year" }
  },

  // ==========================================
  // 2. HONEY / হানি ক্যাটাগরি
  // ==========================================
  {
    id: 9,
    name: "সুন্দরবনের গহীন অরণ্যের মধু (Deep Sundarban Honey)",
    category: "honey",
    categoryLabel: "🍯 খাঁটি মধু",
    price: 650,
    oldPrice: 750,
    rating: 4.9,
    reviewsCount: 142,
    image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=400",
    benefits: "সুন্দরবনের গহীন অঞ্চলের খলিশা ও গড়ান ফুলের খাঁটি প্রাকৃতিক অপরিশোধিত কাঁচা মধু।",
    specifications: { origin: "Sundarbans, Bangladesh", weight: "500g", type: "100% Raw Forest Honey", shelfLife: "2 Years" }
  },
  {
    id: 10,
    name: "খাঁটি কালোজিরা ফুলের মধু (Premium Black Seed Honey)",
    category: "honey",
    categoryLabel: "🍯 খাঁটি মধু",
    price: 850,
    oldPrice: 980,
    rating: 4.9,
    reviewsCount: 76,
    image: "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?auto=format&fit=crop&q=80&w=400",
    benefits: "প্রাকৃতিক কালোজিরা ফুলের নির্যাস থেকে মৌমাছির তৈরি ঔষধি গুণসম্পন্ন ঘন ও সুস্বাদু মধু।",
    specifications: { origin: "Tangail, Bangladesh", weight: "500g", type: "Pure Black Seed Honey", shelfLife: "2 Years" }
  },
  {
    id: 11,
    name: "সরিষা ফুলের মধু (Natural Mustard Honey)",
    category: "honey",
    categoryLabel: "🍯 খাঁটি মধু",
    price: 450,
    oldPrice: 550,
    rating: 4.7,
    reviewsCount: 92,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=400",
    benefits: "সরিষা ক্ষেত থেকে সংগৃহীত হালকা সোনালী রঙের খাঁটি মধু। ঠাণ্ডা কাশির জন্য বিশেষ উপকারি।",
    specifications: { origin: "Sirajganj, Bangladesh", weight: "500g", type: "Raw Mustard Honey", shelfLife: "2 Years" }
  },
  {
    id: 12,
    name: "লিচু ফুলের মধু (Lychee Flower Honey)",
    category: "honey",
    categoryLabel: "🍯 খাঁটি মধু",
    price: 500,
    oldPrice: 600,
    rating: 4.8,
    reviewsCount: 88,
    image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=400",
    benefits: "তাজা লিচু বাগান থেকে মৌমাছিদের মাধ্যমে সংগৃহীত সুগন্ধযুক্ত পাতলা ধরনের অত্যন্ত মিষ্টি মধু।",
    specifications: { origin: "Pabna, Bangladesh", weight: "500g", type: "Lychee Blossom Honey", shelfLife: "2 Years" }
  },
  {
    id: 13,
    name: "তুর্কি চাকের মধু (Turkish Beehive Comb Honey)",
    category: "honey",
    categoryLabel: "🍯 খাঁটি মধু",
    price: 1250,
    oldPrice: 1500,
    rating: 5.0,
    reviewsCount: 42,
    image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=400",
    benefits: "চাকসহ সরাসরি আমদানি করা আসল তুর্কি মোমের চাকের প্রাকৃতিক মোচাক মধু (Comb Honey)।",
    specifications: { origin: "Turkey", weight: "400g Pouch", type: "Imported Comb Honey", shelfLife: "2 Years" }
  },
  {
    id: 14,
    name: "সেভেন বাহার তুর্কি মধু (Turkish Seven Bahar Honey)",
    category: "honey",
    categoryLabel: "🍯 খাঁটি মধু",
    price: 1450,
    oldPrice: 1750,
    rating: 4.9,
    reviewsCount: 39,
    image: "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?auto=format&fit=crop&q=80&w=400",
    benefits: "তুরস্কের পাহাড়ি অঞ্চলের ৭টি ভিন্ন বুনো ফুলের নির্যাস সমৃদ্ধ অত্যন্ত প্রিমিয়াম ঔষধী মধু।",
    specifications: { origin: "Anatolia, Turkey", weight: "450g Jar", type: "Wild Flower Honey", shelfLife: "2 Years" }
  },

  // ==========================================
  // 3. ORGANIC / অর্গানিক ফুড ক্যাটাগরি
  // ==========================================
  {
    id: 15,
    name: "সিরাজগঞ্জের খাঁটি গাওয়া ঘি - প্রিমিয়াম (Premium Sirajganj Cow Ghee)",
    category: "organic",
    categoryLabel: "🌱 অর্গানিক",
    price: 950,
    oldPrice: 1100,
    rating: 4.9,
    reviewsCount: 167,
    image: "https://images.unsplash.com/photo-1589733901241-5e53429e1db4?auto=format&fit=crop&q=80&w=400",
    benefits: "খাঁটি গরুর দুধের জ্বাল দেওয়া মাখন থেকে তৈরি অসাধারণ সুঘ্রাণযুক্ত সোনালী দানাদার ঘি।",
    specifications: { origin: "Sirajganj, Bangladesh", weight: "500g", type: "Pure Clarified Ghee", shelfLife: "1 Year" }
  },
  {
    id: 16,
    name: "তেতুল কাঠের ঘানি ভাঙা সরিষার তেল (Tamarind Wood Mustard Oil)",
    category: "organic",
    categoryLabel: "🌱 অর্গানিক",
    price: 320,
    oldPrice: 380,
    rating: 4.9,
    reviewsCount: 154,
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80&w=400",
    benefits: "তেঁতুল কাঠের ঘানিতে কোল্ড-প্রেসড উপায়ে তৈরি শতভাগ খাঁটি ঝাঁঝালো ও স্বাস্থ্যকর সরিষার তেল।",
    specifications: { origin: "Pabna, Bangladesh", weight: "1 Litre", type: "Cold-Pressed Mustard Oil", shelfLife: "1 Year" }
  },
  {
    id: 17,
    name: "অর্গানিক আস্ত কালো জিরা (Organic Black Seed / Kalojira)",
    category: "organic",
    categoryLabel: "🌱 অর্গানিক",
    price: 180,
    oldPrice: 220,
    rating: 4.8,
    reviewsCount: 64,
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=400",
    benefits: "ক্লিন ও সর্টেড আস্ত অর্গানিক কালোজিরা যা সব রোগের মহৌষধ হিসেবে সমাদৃত।",
    specifications: { origin: "Pabna, Bangladesh", weight: "250g", type: "Cleaned Black Seed", shelfLife: "1 Year" }
  },
  {
    id: 18,
    name: "প্রিমিয়াম চিয়া সীড - প্যারাগুয়ে (Premium Chia Seeds)",
    category: "organic",
    categoryLabel: "🌱 অর্গানিক",
    price: 290,
    oldPrice: 350,
    rating: 4.9,
    reviewsCount: 148,
    image: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?auto=format&fit=crop&q=80&w=400",
    benefits: "উচ্চ ফাইবার ও ওমেগা-৩ সমৃদ্ধ প্রিমিয়াম কোয়ালিটির চিয়া সীড। ওজন নিয়ন্ত্রণে কার্যকরী সুপারফুড।",
    specifications: { origin: "Paraguay", weight: "250g", type: "Organic Raw Chia Seeds", shelfLife: "1 Year" }
  },
  {
    id: 19,
    name: "স্প্রে ড্রাই বিটরুট পাউডার (Spray Dried Beetroot Powder)",
    category: "organic",
    categoryLabel: "🌱 অর্গানিক",
    price: 350,
    oldPrice: 420,
    rating: 4.8,
    reviewsCount: 42,
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=400",
    benefits: "রক্তস্বল্পতা দূর করতে ও এনার্জি বাড়াতে সাহায্যকারী ১০০% বিশুদ্ধ অর্গানিক বিটরুট পাউডার।",
    specifications: { origin: "India", weight: "150g", type: "Fine Spray Dried Powder", shelfLife: "1 Year" }
  },
  {
    id: 20,
    name: "অর্গানিক মরিঙ্গা পাউডার - সজিনা পাতা (Moringa Leaf Powder)",
    category: "organic",
    categoryLabel: "🌱 অর্গানিক",
    price: 220,
    oldPrice: 280,
    rating: 4.9,
    reviewsCount: 79,
    image: "https://images.unsplash.com/photo-1508061458087-0cf3b7cf3b4b?auto=format&fit=crop&q=80&w=400",
    benefits: "পুষ্টির অফুরন্ত ভাণ্ডার সজিনা পাতার পাউডার। রোগ প্রতিরোধ ক্ষমতা ও ডায়াবেটিস নিয়ন্ত্রণে অত্যন্ত কার্যকর।",
    specifications: { origin: "Rajshahi, Bangladesh", weight: "200g", type: "Dried Moringa Leaf Powder", shelfLife: "1 Year" }
  },
  {
    id: 21,
    name: "প্রিমিয়াম ইসুবগুলের ভুসি (Premium Psyllium Husk)",
    category: "organic",
    categoryLabel: "🌱 অর্গানিক",
    price: 250,
    oldPrice: 300,
    rating: 4.8,
    reviewsCount: 94,
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=400",
    benefits: "আঁশযুক্ত ও বড় দানার ইসুবগুলের ভুষি যা কোষ্ঠকাঠিন্য ও গ্যাস্ট্রিকের সমস্যায় অত্যন্ত উপকারি।",
    specifications: { origin: "India", weight: "200g", type: "Psyllium Husk Flakes", shelfLife: "1 Year" }
  },
  {
    id: 22,
    name: "প্রিমিয়াম ব্ল্যাক গার্লিক (Premium Black Garlic)",
    category: "organic",
    categoryLabel: "🌱 অর্গানিক",
    price: 480,
    oldPrice: 550,
    rating: 5.0,
    reviewsCount: 31,
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=400",
    benefits: "ফার্মেন্টেড রসুন বা ব্ল্যাক গার্লিক। উচ্চ রক্তচাপ কমাতে ও হার্ট সুস্থ রাখতে জাদুকরি কাজ করে।",
    specifications: { origin: "Apan Bazar, Bangladesh", weight: "150g", type: "Fermented Black Garlic", shelfLife: "6 Months" }
  },

  // ==========================================
  // 4. GLOBAL COLLECTION / গ্লোবাল কালেকশন
  // ==========================================
  {
    id: 23,
    name: "আল-মারাই গুঁড়া দুধ (Almarai Milk Powder - Saudi Arabia)",
    category: "global",
    categoryLabel: "🌍 গ্লোবাল কালেকশন",
    price: 1450,
    oldPrice: 1600,
    rating: 4.9,
    reviewsCount: 85,
    image: "https://images.unsplash.com/photo-1560963661-300459c99d2b?auto=format&fit=crop&q=80&w=400",
    benefits: "সৌদি আরবের জনপ্রিয় আল-মারাই ব্র্যান্ডের অত্যন্ত সুস্বাদু ফুল ক্রিম গুঁড়া দুধ।",
    specifications: { origin: "Saudi Arabia", weight: "900g Pouch", type: "Full Cream Milk Powder", shelfLife: "1 Year" }
  },
  {
    id: 24,
    name: "নিডো ফুল ক্রিম গুঁড়া দুধ (Nido Milk Powder - Saudi Arabia)",
    category: "global",
    categoryLabel: "🌍 গ্লোবাল কালেকশন",
    price: 1550,
    oldPrice: 1750,
    rating: 4.9,
    reviewsCount: 94,
    image: "https://images.unsplash.com/photo-1560963661-300459c99d2b?auto=format&fit=crop&q=80&w=400",
    benefits: "সৌদি আরব থেকে আমদানিকৃত নেসলে ব্র্যান্ডের পুষ্টিকর ও চমৎকার স্বাদের নিডো দুধ।",
    specifications: { origin: "Saudi Arabia", weight: "900g Tin", type: "Fortified Full Cream Milk", shelfLife: "1 Year" }
  },
  {
    id: 25,
    name: "এনকোর ফুল ক্রিম দুধ (Anchor Milk Powder - New Zealand)",
    category: "global",
    categoryLabel: "🌍 গ্লোবাল কালেকশন",
    price: 1350,
    oldPrice: 1500,
    rating: 4.8,
    reviewsCount: 76,
    image: "https://images.unsplash.com/photo-1560963661-300459c99d2b?auto=format&fit=crop&q=80&w=400",
    benefits: "নিউজিল্যান্ডের সেরা দুগ্ধ খামার থেকে আমদানিকৃত ক্যালসিয়াম ও ভিটামিন সমৃদ্ধ গুঁড়ো দুধ।",
    specifications: { origin: "New Zealand", weight: "1 Kg Pack", type: "Full Cream Milk Powder", shelfLife: "1 Year" }
  },
  {
    id: 26,
    name: "আল-মুধিশ গুঁড়া দুধ (Al Mudhish Milk Powder - Oman)",
    category: "global",
    categoryLabel: "🌍 গ্লোবাল কালেকশন",
    price: 1250,
    oldPrice: 1400,
    rating: 4.8,
    reviewsCount: 53,
    image: "https://images.unsplash.com/photo-1560963661-300459c99d2b?auto=format&fit=crop&q=80&w=400",
    benefits: "ওমান থেকে আমদানিকৃত অত্যন্ত জনপ্রিয় ও সুস্বাদু আল-মুধিশ ফুল ক্রিম মিল্ক পাউডার।",
    specifications: { origin: "Oman", weight: "900g Pouch", type: "Full Cream Milk Powder", shelfLife: "1 Year" }
  },
  {
    id: 27,
    name: "প্রিমিয়াম চিজ ব্লক (Premium Global Cheese)",
    category: "global",
    categoryLabel: "🌍 গ্লোবাল কালেকশন",
    price: 650,
    oldPrice: 750,
    rating: 4.7,
    reviewsCount: 42,
    image: "https://images.unsplash.com/photo-1486299267070-8382e21b471a?auto=format&fit=crop&q=80&w=400",
    benefits: "উন্নত মানের মোজারেলা/চেডার চিজ যা পাস্তা, পিজ্জা ও স্যান্ডউইচ এর স্বাদ বাড়িয়ে দেয় বহুগুণ।",
    specifications: { origin: "Australia", weight: "250g Block", type: "Processed Cheese", shelfLife: "6 Months" }
  },
  {
    id: 28,
    name: "ট্যাং ওরেঞ্জ ইনস্ট্যান্ট ড্রিংক (Tang Orange - Oman)",
    category: "global",
    categoryLabel: "🌍 গ্লোবাল কালেকশন",
    price: 850,
    oldPrice: 950,
    rating: 4.9,
    reviewsCount: 110,
    image: "https://images.unsplash.com/photo-1508061458087-0cf3b7cf3b4b?auto=format&fit=crop&q=80&w=400",
    benefits: "ওমানের রিফ্রেশিং ট্যাং ওরেঞ্জ ফ্লেভার যা ইফতারে বা গরমে ক্লান্তি দূর করতে দারুণ জুস।",
    specifications: { origin: "Oman", weight: "750g Jar", type: "Instant Drink Powder", shelfLife: "18 Months" }
  },
  {
    id: 29,
    name: "ট্যাং ম্যাংগো ইনস্ট্যান্ট ড্রিংক (Tang Mango - Oman)",
    category: "global",
    categoryLabel: "🌍 গ্লোবাল কালেকশন",
    price: 850,
    oldPrice: 950,
    rating: 4.8,
    reviewsCount: 88,
    image: "https://images.unsplash.com/photo-1508061458087-0cf3b7cf3b4b?auto=format&fit=crop&q=80&w=400",
    benefits: "তাজা আমের স্বাদযুক্ত সুস্বাদু ট্যাং ম্যাঙ্গো ড্রিংক পাউডার যা সবার অত্যন্ত পছন্দের।",
    specifications: { origin: "Oman", weight: "750g Jar", type: "Instant Drink Powder", shelfLife: "18 Months" }
  },
  {
    id: 30,
    name: "এক্সট্রা ভার্জিন অলিভ ওয়েল (Extra Virgin Olive Oil)",
    category: "global",
    categoryLabel: "🌍 গ্লোবাল কালেকশন",
    price: 950,
    oldPrice: 1100,
    rating: 4.9,
    reviewsCount: 120,
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80&w=400",
    benefits: "কোল্ড-প্রেসড উপায়ে সংগৃহীত সেরা মানের স্প্যানিশ এক্সট্রা ভার্জিন অলিভ অয়েল।",
    specifications: { origin: "Spain", weight: "500ml Glass Bottle", type: "100% Extra Virgin Olive Oil", shelfLife: "2 Years" }
  },

  // ==========================================
  // 5. BABY SUPPLEMENT / বেবী সাপ্লিমেন্ট
  // ==========================================
  {
    id: 31,
    name: "Nestle Nan Pro 1,2,3 (Premium Baby Formula)",
    category: "global",
    categoryLabel: "👶 বেবী সাপ্লিমেন্ট",
    price: 2250,
    oldPrice: 2500,
    rating: 4.9,
    reviewsCount: 115,
    image: "https://images.unsplash.com/photo-1560963661-300459c99d2b?auto=format&fit=crop&q=80&w=400",
    benefits: "নেসলে ব্র্যান্ডের অত্যন্ত বিশ্বস্ত শিশু খাদ্য ফর্মুলা যা শিশুর প্রয়োজনীয় পুষ্টি নিশ্চিত করে।",
    specifications: { origin: "Switzerland / Philippines", weight: "400g Tin", type: "Infant Formula with Iron", shelfLife: "1.5 Years" }
  },
  {
    id: 32,
    name: "Nestle Nan Optipro 1,2,3 (Premium Formula)",
    category: "baby",
    categoryLabel: "👶 বেবী সাপ্লিমেন্ট",
    price: 2450,
    oldPrice: 2700,
    rating: 4.9,
    reviewsCount: 96,
    image: "https://images.unsplash.com/photo-1560963661-300459c99d2b?auto=format&fit=crop&q=80&w=400",
    benefits: "শিশুর বিকাশ ও ইমিউনিটি বুস্ট করতে অপ্টিমাল প্রোটিন এবং ভিটামিন সমৃদ্ধ প্রিমিয়াম ফর্মুলা।",
    specifications: { origin: "Switzerland", weight: "400g Tin", type: "Premium Infant Formula", shelfLife: "1.5 Years" }
  },
  {
    id: 33,
    name: "Aptamil Baby Formula 1,2,3 (Premium Import)",
    category: "baby",
    categoryLabel: "👶 বেবী সাপ্লিমেন্ট",
    price: 2650,
    oldPrice: 2900,
    rating: 5.0,
    reviewsCount: 84,
    image: "https://images.unsplash.com/photo-1560963661-300459c99d2b?auto=format&fit=crop&q=80&w=400",
    benefits: "ইউরোপ থেকে আমদানিকৃত অ্যাপ্টামিল ফর্মুলা যা শিশুর মস্তিষ্ক ও শারীরিক বিকাশে আদর্শ।",
    specifications: { origin: "United Kingdom", weight: "800g Tin", type: "Infant Milk Powder", shelfLife: "1 Year" }
  },
  {
    id: 34,
    name: "Nestle Cerelac (Baby Cereal with Milk)",
    category: "baby",
    categoryLabel: "👶 বেবী সাপ্লিমেন্ট",
    price: 650,
    oldPrice: 720,
    rating: 4.8,
    reviewsCount: 140,
    image: "https://images.unsplash.com/photo-1560963661-300459c99d2b?auto=format&fit=crop&q=80&w=400",
    benefits: "৬ মাস ঊর্ধ্ব শিশুদের প্রথম বাড়তি খাবার হিসেবে অত্যন্ত উপাদেয় সিরিল্যাক পুষ্টিকর চাল-গম-ফল মিশ্রণ।",
    specifications: { origin: "Bangladesh / India", weight: "400g Pack", type: "Infant Cereal", shelfLife: "1 Year" }
  },
  {
    id: 35,
    name: "Nido Baby Milk 1+, 3+ (Nestle Baby Supplement)",
    category: "baby",
    categoryLabel: "👶 বেবী সাপ্লিমেন্ট",
    price: 1850,
    oldPrice: 2100,
    rating: 4.9,
    reviewsCount: 77,
    image: "https://images.unsplash.com/photo-1560963661-300459c99d2b?auto=format&fit=crop&q=80&w=400",
    benefits: "১ থেকে ৫ বছর বয়সী শিশুদের জন্য রোগ প্রতিরোধ ক্ষমতা ও হজমশক্তি বাড়ানোর বিশেষ নিডো বেবি ফর্মুলা।",
    specifications: { origin: "Switzerland / Saudi", weight: "800g Tin", type: "Toddler Milk Powder", shelfLife: "1 Year" }
  },

  // ==========================================
  // 6. MASALA / মাসালা
  // ==========================================
  {
    id: 36,
    name: "আপন বাজার অথেন্টিক মেজবানি মাংসের মশলা (Authentic Mezban Beef Masala)",
    category: "masala",
    categoryLabel: "🌶️ মাসালা",
    price: 220,
    oldPrice: 280,
    rating: 5.0,
    reviewsCount: 124,
    image: "assets/mezban_masala.png",
    benefits: "চট্টগ্রামের ঐতিহ্যবাহী মেজবানি স্বাদ এখন ঘরেই! দেশি-বিদেশি প্রায় ২৪-২৫টি বাছাইকৃত প্রাকৃতিক মশলার সংমিশ্রণে তৈরি প্রিমিয়াম মেজবানি মশলা।",
    specifications: {
      origin: "Chittagong, Bangladesh",
      weight: "200g",
      type: "Premium Mezban Spice Mix",
      shelfLife: "1 Year"
    },
    detailsHTML: `
<span class="mezban-details">
  <span style="display: block; margin-bottom: 8px;"><strong>চট্টগ্রামের ঐতিহ্যবাহী মেজবানি স্বাদ এখন ঘরেই! 😍</strong></span>
  <span style="display: block; margin-bottom: 8px;">“আপন বাজার” নিয়ে এসেছে প্রিমিয়াম কোয়ালিটির অথেন্টিক মেজবানি মাংসের মশলা, যা প্রস্তুত করা হয়েছে দেশি-বিদেশি প্রায় ২৪-২৫টি বাছাইকৃত প্রাকৃতিক মশলার বিশেষ সংমিশ্রণে।</span>
  <span style="display: block; margin-bottom: 12px;"><strong>মশলার উপাদানসমূহ:</strong> চুইঝাল, জয়ত্রী, জায়ফল, এলাচ, লবঙ্গ, দারুচিনি, কাবাব চিনি, স্টার অ্যানিস, ইরানি শাহী জিরা, গোলমরিচ, কাজুবাদাম, কাঠবাদাম, পেস্তাবাদাম, চিনাবাদামসহ আরও অসংখ্য প্রিমিয়াম মশলা (শতভাগ অর্গানিক)।</span>
  
  <span style="display: block; font-weight: 700; color: var(--primary); margin-top: 12px; margin-bottom: 6px;">✅ কেন “আপন বাজার” মেজবানি মশলা আলাদা?</span>
  <span style="display: block; padding-left: 8px; margin-bottom: 12px; line-height: 1.6;">
    ✔️ চট্টগ্রামের অথেন্টিক মেজবানি টেস্ট<br>
    ✔️ দেশি-বিদেশি প্রায় ২৪-২৫টি বাছাইকৃত মশলার সংমিশ্রণ<br>
    ✔️ চট্টগ্রামের দক্ষ ও অভিজ্ঞ বাবুর্চিদের পরামর্শে প্রস্তুত<br>
    ✔️ সিক্রেট রেসিপিতে তৈরি প্রিমিয়াম মশলা<br>
    ✔️ কোনো কৃত্রিম রং, সেন্ট, কেমিক্যাল বা প্রিজার্ভেティブ নেই<br>
    ✔️ হাইজিন ও কোয়ালিটি মেইনটেইন করে প্রস্তুত<br>
    ✔️ রান্নায় দেয় গভীর রং, ঘ্রাণ ও অসাধারণ স্বাদ
  </span>
  
  <span style="display: block; font-weight: 700; color: var(--primary); margin-top: 12px; margin-bottom: 6px;">🍖 যেসব রান্নায় ব্যবহার করতে পারবেন:</span>
  <span style="display: block; padding-left: 8px; line-height: 1.6;">
    ✅ মেজবানি গরুর মাংস (অথেন্টিক)<br>
    ✅ গরুর নেহারি | খাসির মাংস | মহিষের মাংস<br>
    ✅ মুরগি | হাঁস | কালাভুনা | রেজালা<br>
    ✅ রোস্ট | ভুনা | স্পেশাল কারি
  </span>
  <span style="display: block; margin-top: 12px; font-style: italic; color: var(--primary-dark);">🌿 আপন বাজার — পণ্যে শতভাগ বিশ্বাস।</span>
  <span style="display: block; margin-top: 8px; font-weight: 700; color: var(--primary-dark);">📞 অর্ডার ও যোগাযোগ: <a href="tel:01816500590" style="color: var(--primary); text-decoration: none; border-bottom: 1px dashed var(--primary);">01816500590</a></span>
</span>
    `
  },
  {
    id: 37,
    name: "রোদে শুকানো মরিচ গুঁড়া (Premium Red Chili Powder)",
    category: "masala",
    categoryLabel: "🌶️ মাসালা",
    price: 190,
    oldPrice: 240,
    rating: 4.8,
    reviewsCount: 88,
    image: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&q=80&w=400",
    benefits: "রোদে শুকানো সেরা লাল মরিচ থেকে তৈরি ঝাল ও রঙের পারফেক্ট কম্বিনেশন। কোনো প্রকার কৃত্রিম রঙ ছাড়াই প্রস্তুতকৃত খাঁটি গুঁড়ো মশলা।",
    specifications: { origin: "Bogra, Bangladesh", weight: "250g", type: "Traditional Ground Red Chili", shelfLife: "1 Year" }
  },
  {
    id: 38,
    name: "হাতে-ভাঙা প্রিমিয়াম গুড়া হলুদ (Premium Pure Turmeric Powder)",
    category: "masala",
    categoryLabel: "🌶️ মাসালা",
    price: 180,
    oldPrice: 220,
    rating: 4.9,
    reviewsCount: 94,
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=400",
    benefits: "শতভাগ ভেজালমুক্ত এবং কেমিক্যাল-মুক্ত প্রিমিয়াম কোয়ালিটির গুড়া হলুদ। রান্নায় আনে চমৎকার রঙ ও প্রাকৃতিক সুঘ্রাণ।",
    specifications: { origin: "Pabna, Bangladesh", weight: "250g", type: "100% Pure Organic Spices", shelfLife: "1 Year" }
  },
  {
    id: 39,
    name: "প্রিমিয়াম কাশ্মিরি জাফরান (Premium Saffron)",
    category: "masala",
    categoryLabel: "🌶️ মাসালা",
    price: 450,
    oldPrice: 550,
    rating: 5.0,
    reviewsCount: 61,
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=400",
    benefits: "বিশ্বের সেরা কাশ্মিরি লাল জাফরান ফুল থেকে সংগৃহীত। পোলাও, বিরিয়ানি ও জাফরানি শরবতের অসাধারণ ফ্লেভার বাড়াতে সেরা।",
    specifications: { origin: "Kashmir, India", weight: "1g Pouch", type: "100% Natural Saffron Threads", shelfLife: "2 Years" }
  },

  // ==========================================
  // 7. SHUTKI / শুটকি
  // ==========================================
  {
    id: 40,
    name: "কক্সবাজারের স্পেশাল বালাচাও (Premium Balachao Mix)",
    category: "shutki",
    categoryLabel: "🐟 শুটকি",
    price: 250,
    oldPrice: 300,
    rating: 4.9,
    reviewsCount: 120,
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&q=80&w=400",
    benefits: "মুচমুচে ভাজা চিংড়ি শুটকি, পেঁয়াজ বেরেস্তা ও রসুনের স্পেশাল মসলাদার ঐতিহ্যবাহী কক্সবাজারের বালাচাও।",
    specifications: { origin: "Cox's Bazar, Bangladesh", weight: "200g Jar", type: "Ready-to-eat Balachao", shelfLife: "6 Months" }
  },
  {
    id: 41,
    name: "ছুড়ি শুটকি - রাঙ্গাবালী (Churi Shutki - Rangabali)",
    category: "shutki",
    categoryLabel: "🐟 শুটকি",
    price: 350,
    oldPrice: 420,
    rating: 4.8,
    reviewsCount: 76,
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&q=80&w=400",
    benefits: "রাঙ্গাবালীর চরে প্রাকৃতিকভাবে রোদে শুকানো পরিষ্কার ও ফ্রেশ প্রিমিয়াম কোয়ালিটির ছুড়ি শুটকি।",
    specifications: { origin: "Rangabali, Bangladesh", weight: "250g", type: "Dried Ribbon Fish", shelfLife: "1 Year" }
  },
  {
    id: 42,
    name: "ছুড়ি শুটকি - সোনাদিয়া (Churi Shutki - Sonadia)",
    category: "shutki",
    categoryLabel: "🐟 শুটকি",
    price: 380,
    oldPrice: 450,
    rating: 4.9,
    reviewsCount: 54,
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&q=80&w=400",
    benefits: "সোনাদিয়া দ্বীপের সেরা মানের শতভাগ লবনমুক্ত ও হাইজেনিক উপায়ে শুকানো ছুড়ি শুটকি।",
    specifications: { origin: "Sonadia, Bangladesh", weight: "250g", type: "Premium Dried Ribbon Fish", shelfLife: "1 Year" }
  },
  {
    id: 43,
    name: "লইট্টা শুটকি - কক্সবাজার (Loitta Shutki - Cox's Bazar)",
    category: "shutki",
    categoryLabel: "🐟 শুটকি",
    price: 290,
    oldPrice: 350,
    rating: 4.9,
    reviewsCount: 110,
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&q=80&w=400",
    benefits: "মুচমুচে ও সুস্বাদু লইট্টা শুটকি। ঝাল কারি বা শুটকি ভর্তা তৈরিতে অত্যন্ত সুস্বাদু।",
    specifications: { origin: "Cox's Bazar, Bangladesh", weight: "250g", type: "Dried Bombay Duck", shelfLife: "1 Year" }
  },
  {
    id: 44,
    name: "ইছা শুটকি - লাল চিংড়ি (Premium Shrimp / Ichha Shutki)",
    category: "shutki",
    categoryLabel: "🐟 শুটকি",
    price: 320,
    oldPrice: 380,
    rating: 4.8,
    reviewsCount: 94,
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&q=80&w=400",
    benefits: "কোনো বালু বা ময়লা ছাড়া পরিষ্কার করা তাজা লাল চিংড়ি বা ইছা শুটকি। অসাধারণ স্বাদের নিশ্চয়তা।",
    specifications: { origin: "Cox's Bazar, Bangladesh", weight: "200g", type: "Dried Shrimp", shelfLife: "1 Year" }
  },
  {
    id: 45,
    name: "নুনিয়া ইলিশ শুটকি (Premium Nunia Ilish Shutki)",
    category: "shutki",
    categoryLabel: "🐟 শুটকি",
    price: 450,
    oldPrice: 520,
    rating: 4.9,
    reviewsCount: 65,
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&q=80&w=400",
    benefits: "ঐতিহ্যবাহী নুনিয়া ইলিশ যা নোনা ইলিশ নামে সমাদৃত। গরম ভাতের সাথে শুটকির ঘ্রাণ অনন্য স্বাদ এনে দেবে।",
    specifications: { origin: "Cox's Bazar, Bangladesh", weight: "250g", type: "Salted Hilsa Shutki", shelfLife: "1 Year" }
  },
  {
    id: 46,
    name: "সিলেট ও কুমিল্লার চ্যাপা শুটকি (Premium Chepa Shutki)",
    category: "shutki",
    categoryLabel: "🐟 শুটকি",
    price: 220,
    oldPrice: 280,
    rating: 4.8,
    reviewsCount: 83,
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&q=80&w=400",
    benefits: "ঐতিহ্যবাহী উপায়ে গাঁজানো বা সেমি-ফার্মেন্টেড পুঁটি মাছের প্রিমিয়াম চ্যাপা শুটকি। শুটকি প্রেমীদের জন্য বিশেষ উপাদেয়।",
    specifications: { origin: "Comilla, Bangladesh", weight: "200g Pack", type: "Semi-Fermented Chepa", shelfLife: "6 Months" }
  },
  {
    id: 47,
    name: "কোরাল শুটকি (Premium Koral / Sea Bass Shutki)",
    category: "shutki",
    categoryLabel: "🐟 শুটকি",
    price: 480,
    oldPrice: 550,
    rating: 4.9,
    reviewsCount: 41,
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&q=80&w=400",
    benefits: "সাগরের তাজা বড় কোরাল মাছ কেটে চরে শুকানো প্রিমিয়াম কোরাল শুটকি। মাংসে রান্না করলে অতুলনীয় স্বাদ দেয়।",
    specifications: { origin: "Dublar Char, Bangladesh", weight: "250g", type: "Dried Sea Bass", shelfLife: "1 Year" }
  },
  {
    id: 48,
    name: "চইক্কা শুটকি (Premium Choikka / Croaker Shutki)",
    category: "shutki",
    categoryLabel: "🐟 শুটকি",
    price: 240,
    oldPrice: 300,
    rating: 4.7,
    reviewsCount: 49,
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&q=80&w=400",
    benefits: "পরিষ্কার চইক্কা শুটকি। ঝাল পেয়াজ দিয়ে ভুনা রান্না করলে গরম ভাতের সাথে দারুণ জমে ওঠে।",
    specifications: { origin: "Dublar Char, Bangladesh", weight: "250g", type: "Dried Croaker Fish", shelfLife: "1 Year" }
  },
  {
    id: 49,
    name: "ফাইসস্যা শুটকি (Premium Faissa / Anchovy Shutki)",
    category: "shutki",
    categoryLabel: "🐟 শুটকি",
    price: 250,
    oldPrice: 300,
    rating: 4.8,
    reviewsCount: 52,
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&q=80&w=400",
    benefits: "তাজা ছোট ফাইস্যা মাছের হাইজেনিক পদ্ধতিতে প্রস্তুত করা পরিষ্কার সোনালী ফাইস্যা শুটকি।",
    specifications: { origin: "Dublar Char, Bangladesh", weight: "250g", type: "Dried Anchovy Fish", shelfLife: "1 Year" }
  }
];

// 2. STATE MANAGEMENT
let state = {
  cart: JSON.parse(localStorage.getItem("apanbazar_cart")) || [],
  categoryFilter: "all",
  searchQuery: ""
};

// 3. SECTIONS & ELEMENTS DOM CACHE
let DOM = {};

function initDOMCache() {
  DOM = {
    productsGrid: document.getElementById("products-grid"),
    filterContainer: document.getElementById("filter-container"),
    searchInputs: document.querySelectorAll(".search-input"),
    cartBtn: document.getElementById("cart-btn"),
    cartBadge: document.getElementById("cart-badge"),
    cartDrawer: document.getElementById("cart-drawer"),
    cartOverlay: document.getElementById("cart-overlay"),
    cartClose: document.getElementById("cart-close"),
    cartBody: document.getElementById("cart-body"),
    cartSubtotal: document.getElementById("cart-subtotal"),
    cartTotal: document.getElementById("cart-total"),
    checkoutBtn: document.getElementById("checkout-btn"),
    
    // Quick View Modal
    qvModal: document.getElementById("quickview-modal"),
    qvClose: document.getElementById("qv-close"),
    qvImg: document.getElementById("qv-img"),
    qvTitle: document.getElementById("qv-title"),
    qvPrice: document.getElementById("qv-price"),
    qvOldPrice: document.getElementById("qv-price-old"),
    qvDesc: document.getElementById("qv-desc"),
    qvOrigin: document.getElementById("qv-origin"),
    qvWeight: document.getElementById("qv-weight"),
    qvType: document.getElementById("qv-type"),
    qvShelf: document.getElementById("qv-shelf"),
    qvAddBtn: document.getElementById("qv-add-btn"),
    qvQtyMinus: document.getElementById("qv-qty-minus"),
    qvQtyPlus: document.getElementById("qv-qty-plus"),
    qvQtyVal: document.getElementById("qv-qty-val"),
    
    // Checkout Modal
    checkoutModal: document.getElementById("checkout-modal"),
    checkoutClose: document.getElementById("checkout-close"),
    checkoutForm: document.getElementById("checkout-form"),
    checkoutProductsList: document.getElementById("checkout-products-list"),
    checkoutSubtotal: document.getElementById("checkout-subtotal"),
    checkoutDelivery: document.getElementById("checkout-delivery"),
    checkoutTotal: document.getElementById("checkout-total"),
    checkoutLocationSelect: document.getElementById("checkout-location"),
    paymentOptions: document.querySelectorAll(".payment-option"),
    
    // Toast Container
    toastContainer: document.getElementById("toast-container"),
    
    // Nav Toggle
    menuToggle: document.getElementById("menu-toggle"),
    navLinks: document.getElementById("nav-links"),
    headerNav: document.getElementById("header-nav")
  };
}

// 4. RENDERING PRODUCTS
function renderProducts() {
  if (!DOM.productsGrid) return;
  
  DOM.productsGrid.innerHTML = "";
  
  const filteredProducts = PRODUCTS_DB.filter(product => {
    const matchesCategory = state.categoryFilter === "all" || product.category === state.categoryFilter;
    const matchesSearch = product.name.toLowerCase().includes(state.searchQuery.toLowerCase()) || 
                          product.benefits.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
                          product.categoryLabel.toLowerCase().includes(state.searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });
  
  if (filteredProducts.length === 0) {
    DOM.productsGrid.innerHTML = `
      <div class="empty-products">
        <svg viewBox="0 0 24 24" width="80" height="80">
          <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
        </svg>
        <h3>কোনো প্রোডাক্ট পাওয়া যায়নি!</h3>
        <p class="light-text">অন্য কোনো শব্দ দিয়ে সার্চ করে দেখুন বা ফিল্টার পরিবর্তন করুন।</p>
      </div>
    `;
    return;
  }
  
  filteredProducts.forEach(product => {
    const savedInCart = state.cart.find(item => item.id === product.id);
    const inCartQty = savedInCart ? savedInCart.quantity : 0;
    
    const card = document.createElement("div");
    card.className = "product-card";
    card.setAttribute("data-id", product.id);
    
    // Check if discount exists
    const discount = product.oldPrice ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100) : 0;
    const discountBadge = discount > 0 ? `<div class="badge-discount">-${discount}% ছাড়</div>` : "";
    
    card.innerHTML = `
      ${discountBadge}
      <div class="product-img-wrapper" onclick="openQuickView(${product.id})">
        <img class="product-img" src="${product.image}" alt="${product.name}" loading="lazy">
        <div class="product-actions">
          <button class="action-btn" title="দ্রুত দেখুন" onclick="event.stopPropagation(); openQuickView(${product.id})">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg>
          </button>
        </div>
      </div>
      <div class="product-info">
        <span class="badge-tag">${product.categoryLabel}</span>
        <h3 class="product-title" onclick="openQuickView(${product.id})">${product.name}</h3>
        <p class="product-benefits">${product.benefits}</p>
        <div class="product-rating">
          <span class="rating-stars">★ ★ ★ ★ ★</span>
          <span class="rating-count">(${product.reviewsCount} জন ক্রেতা)</span>
        </div>
        <div class="product-price-action">
          <div class="price-container">
            ${product.oldPrice ? `<span class="old-price">৳${product.oldPrice}</span>` : ""}
            <span class="current-price">৳${product.price}</span>
          </div>
          <button class="add-cart-btn" onclick="addToCart(${product.id})" title="কার্টে যোগ করুন">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M11 9h2V6h3V4h-3V1h-2v3H8v2h3v3zm-4 9c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-1.99.9-1.99 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-9.83-3.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.86-7.01L19.42 4h-.01l-1.1 2-2.76 5H8.53L4.27 2H1v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.13 0-.25-.11-.25-.25z"/></svg>
          </button>
        </div>
      </div>
    `;
    
    DOM.productsGrid.appendChild(card);
  });
}

// 5. TOAST NOTIFICATION UTILITY
function showToast(message, type = "success") {
  if (!DOM.toastContainer) return;
  
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  
  const icon = type === "success" 
    ? `<span style="color:var(--success)">✔</span>` 
    : `<span style="color:var(--secondary)">✖</span>`;
  
  toast.innerHTML = `
    <div style="display:flex; align-items:center; gap:8px;">
      ${icon}
      <span>${message}</span>
    </div>
    <button class="toast-close" onclick="this.parentElement.remove()">×</button>
  `;
  
  DOM.toastContainer.appendChild(toast);
  
  // Auto remove after 3.5s
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(120%)';
    toast.style.transition = 'all 0.4s ease';
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

// 6. CART MANAGEMENT LOGIC
function saveCart() {
  localStorage.setItem("apanbazar_cart", JSON.stringify(state.cart));
  updateCartBadge();
  renderCartDrawer();
}

function updateCartBadge() {
  if (!DOM.cartBadge) return;
  
  const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  DOM.cartBadge.textContent = totalItems;
  
  if (totalItems > 0) {
    DOM.cartBadge.style.display = "flex";
  } else {
    DOM.cartBadge.style.display = "none";
  }
}

function addToCart(productId, qty = 1) {
  const product = PRODUCTS_DB.find(p => p.id === productId);
  if (!product) return;
  
  const existingItemIndex = state.cart.findIndex(item => item.id === productId);
  
  if (existingItemIndex > -1) {
    state.cart[existingItemIndex].quantity += qty;
  } else {
    state.cart.push({
      id: productId,
      quantity: qty
    });
  }
  
  saveCart();
  showToast(`"${product.name.split(' (')[0]}" কার্টে যোগ করা হয়েছে!`);
  
  // Trigger small animation on badge
  if (DOM.cartBtn) {
    DOM.cartBtn.style.animation = "bounce 0.3s ease";
    setTimeout(() => {
      DOM.cartBtn.style.animation = "";
    }, 300);
  }
}

function updateQuantity(productId, newQty) {
  const existingItemIndex = state.cart.findIndex(item => item.id === productId);
  if (existingItemIndex === -1) return;
  
  if (newQty <= 0) {
    removeFromCart(productId);
    return;
  }
  
  state.cart[existingItemIndex].quantity = newQty;
  saveCart();
}

function removeFromCart(productId) {
  const product = PRODUCTS_DB.find(p => p.id === productId);
  state.cart = state.cart.filter(item => item.id !== productId);
  saveCart();
  if (product) {
    showToast(`"${product.name.split(' (')[0]}" কার্ট থেকে সরানো হয়েছে।`, "warning");
  }
}

function getCartTotals() {
  let subtotal = 0;
  state.cart.forEach(item => {
    const product = PRODUCTS_DB.find(p => p.id === item.id);
    if (product) {
      subtotal += product.price * item.quantity;
    }
  });
  
  return {
    subtotal: subtotal,
    total: subtotal // (can add taxes or discounts if required)
  };
}

function renderCartDrawer() {
  if (!DOM.cartBody) return;
  
  DOM.cartBody.innerHTML = "";
  
  if (state.cart.length === 0) {
    DOM.cartBody.innerHTML = `
      <div class="cart-empty-message">
        <svg viewBox="0 0 24 24" width="80" height="80">
          <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-1.99.9-1.99 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-8.9-5.12l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.86-7.01L19.42 4h-.01l-1.1 2-2.76 5H8.53L4.27 2H1v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.13 0-.25-.11-.25-.25z"/>
        </svg>
        <h3>আপনার কার্টটি সম্পূর্ণ খালি!</h3>
        <p class="light-text" style="margin-top:8px;">আপন বাজারের খাঁটি ও অর্গানিক প্রোডাক্টগুলো ঘুরে দেখুন এবং অর্ডার করুন।</p>
      </div>
    `;
    DOM.cartSubtotal.textContent = "৳0";
    DOM.cartTotal.textContent = "৳0";
    if (DOM.checkoutBtn) DOM.checkoutBtn.disabled = true;
    return;
  }
  
  if (DOM.checkoutBtn) DOM.checkoutBtn.disabled = false;
  
  state.cart.forEach(item => {
    const product = PRODUCTS_DB.find(p => p.id === item.id);
    if (!product) return;
    
    const itemRow = document.createElement("div");
    itemRow.className = "cart-item";
    
    itemRow.innerHTML = `
      <img class="cart-item-img" src="${product.image}" alt="${product.name}">
      <div class="cart-item-info">
        <h4 class="cart-item-title">${product.name.split(' (')[0]}</h4>
        <div class="cart-item-price">৳${product.price}</div>
        <div class="cart-item-actions">
          <div class="qty-selector">
            <button class="qty-btn" onclick="updateQuantity(${product.id}, ${item.quantity - 1})">-</button>
            <span class="qty-val">${item.quantity}</span>
            <button class="qty-btn" onclick="updateQuantity(${product.id}, ${item.quantity + 1})">+</button>
          </div>
          <button class="remove-item-btn" onclick="removeFromCart(${product.id})">মুছে ফেলুন</button>
        </div>
      </div>
    `;
    
    DOM.cartBody.appendChild(itemRow);
  });
  
  const totals = getCartTotals();
  DOM.cartSubtotal.textContent = `৳${totals.subtotal}`;
  DOM.cartTotal.textContent = `৳${totals.total}`;
}

// 7. QUICK VIEW MODAL FLOWS
let currentQuickViewProduct = null;
let currentQuickViewQty = 1;

function openQuickView(productId) {
  const product = PRODUCTS_DB.find(p => p.id === productId);
  if (!product) return;
  
  currentQuickViewProduct = product;
  currentQuickViewQty = 1;
  
  DOM.qvImg.src = product.image;
  DOM.qvImg.alt = product.name;
  DOM.qvTitle.textContent = product.name;
  DOM.qvPrice.innerHTML = `৳${product.price} ${product.oldPrice ? `<span class="qv-price-old" id="qv-price-old">৳${product.oldPrice}</span>` : ""}`;
  if (product.detailsHTML) {
    DOM.qvDesc.innerHTML = product.detailsHTML;
  } else {
    DOM.qvDesc.textContent = product.benefits;
  }
  
  DOM.qvOrigin.textContent = product.specifications.origin;
  DOM.qvWeight.textContent = product.specifications.weight;
  DOM.qvType.textContent = product.specifications.type;
  DOM.qvShelf.textContent = product.specifications.shelfLife;
  
  DOM.qvQtyVal.textContent = currentQuickViewQty;
  
  DOM.qvModal.classList.add("open");
  document.body.style.overflow = "hidden"; // disable scroll
}

function closeQuickView() {
  DOM.qvModal.classList.remove("open");
  document.body.style.overflow = ""; // enable scroll
  currentQuickViewProduct = null;
}

// 8. CHECKOUT PROCESS & PAYMENT GATEWAY SIMULATION
function openCheckout() {
  if (state.cart.length === 0) {
    showToast("দয়া করে চেকআউটের আগে কার্টে প্রোডাক্ট যোগ করুন!", "warning");
    return;
  }
  
  // Close Cart Drawer first
  closeCart();
  
  // Populate Checkout Modal
  DOM.checkoutProductsList.innerHTML = "";
  
  state.cart.forEach(item => {
    const product = PRODUCTS_DB.find(p => p.id === item.id);
    if (!product) return;
    
    const row = document.createElement("div");
    row.className = "checkout-prod-row";
    row.innerHTML = `
      <span class="checkout-prod-name">${product.name.split(' (')[0]} <strong class="light-text">x${item.quantity}</strong></span>
      <span class="checkout-prod-price">৳${product.price * item.quantity}</span>
    `;
    DOM.checkoutProductsList.appendChild(row);
  });
  
  updateCheckoutPrices();
  
  DOM.checkoutModal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeCheckout() {
  DOM.checkoutModal.classList.remove("open");
  document.body.style.overflow = "";
  
  // Reset screen back to form just in case it had success screen
  resetCheckoutScreen();
}

function updateCheckoutPrices() {
  const totals = getCartTotals();
  const location = DOM.checkoutLocationSelect.value;
  const shippingCost = location === "inside" ? 60 : 120; // 60 TK Inside Dhaka, 120 TK Outside
  
  DOM.checkoutSubtotal.textContent = `৳${totals.subtotal}`;
  DOM.checkoutDelivery.textContent = `৳${shippingCost}`;
  DOM.checkoutTotal.textContent = `৳${totals.subtotal + shippingCost}`;
}

function resetCheckoutScreen() {
  const successScreen = DOM.checkoutModal.querySelector(".order-success-screen");
  if (successScreen) {
    successScreen.remove();
  }
  DOM.checkoutForm.style.display = "block";
  DOM.checkoutModal.querySelector(".checkout-grid").style.display = "grid";
}

// Payment Selection Active States
let selectedPaymentMethod = "cod"; // Cash on delivery default

function selectPaymentMethod(element) {
  DOM.paymentOptions.forEach(opt => opt.classList.remove("active"));
  element.classList.add("active");
  selectedPaymentMethod = element.getAttribute("data-method");
  
  // Dynamic fields addition depending on payment method
  const dynamicFieldContainer = document.getElementById("dynamic-payment-fields");
  if (!dynamicFieldContainer) return;
  
  dynamicFieldContainer.innerHTML = "";
  
  if (selectedPaymentMethod === "bkash" || selectedPaymentMethod === "nagad") {
    dynamicFieldContainer.innerHTML = `
      <div class="form-group" style="margin-top: 10px; animation: scale-up 0.3s ease-out;">
        <label>আপনার ${selectedPaymentMethod === 'bkash' ? 'বিকাশ' : 'নগদ'} পার্সোনাল নম্বর দিন</label>
        <input type="tel" placeholder="01XXXXXXXXX" required pattern="[0-9]{11}">
      </div>
      <div class="form-group" style="animation: scale-up 0.3s ease-out;">
        <label>ট্রানজেকশন আইডি (Transaction ID)</label>
        <input type="text" placeholder="TrxID (ঐচ্ছিক - ডেমো পেমেন্টের জন্য)" style="text-transform: uppercase;">
        <small class="light-text" style="font-size:0.75rem;">আমাদের মার্চেন্ট নাম্বারে সেন্ড মানি করার পর TrxID প্রদান করুন।</small>
      </div>
    `;
  }
}

// 9. SUBMITTING ORDER (SIMULATION)
function handleOrderSubmit(event) {
  event.preventDefault();
  
  // Basic validation
  const name = document.getElementById("checkout-name").value;
  const phone = document.getElementById("checkout-phone").value;
  const address = document.getElementById("checkout-address").value;
  
  if (!name || !phone || !address) {
    showToast("দয়া করে সমস্ত প্রয়োজনীয় ঘরগুলো পূরণ করুন।", "warning");
    return;
  }
  
  // Form submission overlay animation loader simulation
  const gridContainer = DOM.checkoutModal.querySelector(".checkout-grid");
  const modalContent = DOM.checkoutModal.querySelector(".modal-content");
  
  gridContainer.style.display = "none";
  
  // Generate random order ID
  const orderId = "AB-" + Math.floor(100000 + Math.random() * 900000);
  const location = DOM.checkoutLocationSelect.value;
  const shippingCost = location === "inside" ? 60 : 120;
  const finalTotal = getCartTotals().subtotal + shippingCost;
  
  // Add Order Success screen dynamically
  const successScreen = document.createElement("div");
  successScreen.className = "order-success-screen";
  successScreen.innerHTML = `
    <div class="success-icon-container">✔</div>
    <h3>অর্ডারটি সফলভাবে সম্পন্ন হয়েছে!</h3>
    <p>ধন্যবাদ <strong>${name}</strong>, আপনার অর্ডারটি সফলভাবে গ্রহণ করা হয়েছে। আমাদের একজন প্রতিনিধি খুব শীঘ্রই আপনার <strong>${phone}</strong> নম্বরে কল করে অর্ডারটি নিশ্চিত করবেন।</p>
    
    <div style="background-color: var(--soft-bg); border-radius: var(--border-radius); padding: 20px; width: 100%; max-width: 500px; text-align: left; margin-bottom: 30px; border: 1px solid var(--border-color);">
      <h4 style="margin-bottom:12px; border-bottom:1px solid var(--border-color); padding-bottom:6px;">অর্ডার ডিটেইলস:</h4>
      <div style="display:flex; justify-content:space-between; margin-bottom:6px; font-size:0.9rem;">
        <span>অর্ডার আইডি:</span>
        <strong style="color:var(--primary)">${orderId}</strong>
      </div>
      <div style="display:flex; justify-content:space-between; margin-bottom:6px; font-size:0.9rem;">
        <span>মোট পেমেন্ট:</span>
        <strong>৳${finalTotal}</strong>
      </div>
      <div style="display:flex; justify-content:space-between; margin-bottom:6px; font-size:0.9rem;">
        <span>পেমেন্ট মেথড:</span>
        <strong style="text-transform: uppercase;">${selectedPaymentMethod === 'cod' ? 'ক্যাশ অন ডেলিভারি' : selectedPaymentMethod}</strong>
      </div>
      <div style="display:flex; justify-content:space-between; font-size:0.9rem;">
        <span>ডেলিভারি ঠিকানা:</span>
        <span style="font-weight:600; text-align:right; max-width:240px;">${address}</span>
      </div>
    </div>
    
    <button class="btn btn-primary" onclick="closeCheckout()">শপিং চালিয়ে যান</button>
  `;
  
  modalContent.appendChild(successScreen);
  
  // Clear cart state completely
  state.cart = [];
  saveCart();
  showToast("অর্ডার সফলভাবে সম্পন্ন হয়েছে!", "success");
}

// 10. UI HANDLERS (CART OPEN/CLOSE, FILTERING)
function openCart() {
  if (DOM.cartDrawer) {
    DOM.cartDrawer.classList.add("open");
  }
  if (DOM.cartOverlay) {
    DOM.cartOverlay.classList.add("show");
  }
}

function closeCart() {
  if (DOM.cartDrawer) {
    DOM.cartDrawer.classList.remove("open");
  }
  if (DOM.cartOverlay) {
    DOM.cartOverlay.classList.remove("show");
  }
}

function handleCategoryFilter(category) {
  state.categoryFilter = category;
  
  // Update shop tab styles
  if (DOM.filterContainer) {
    const tabs = DOM.filterContainer.querySelectorAll(".filter-btn");
    tabs.forEach(tab => {
      if (tab.getAttribute("data-category") === category) {
        tab.classList.add("active");
      } else {
        tab.classList.remove("active");
      }
    });
  }
  
  // Update section categories active highlights
  const catCards = document.querySelectorAll(".category-card");
  catCards.forEach(card => {
    if (card.getAttribute("data-category") === category) {
      card.classList.add("active");
    } else {
      card.classList.remove("active");
    }
  });
  
  renderProducts();
}

// Testimonials Carousel Autoslide
let activeTestimonialIndex = 0;
let testimonialsInterval = null;

function setupTestimonials() {
  const slides = document.querySelectorAll(".testimonial-slide");
  const dots = document.querySelectorAll(".carousel-dot");
  if (slides.length === 0) return;
  
  function showSlide(index) {
    slides.forEach(slide => slide.classList.remove("active"));
    dots.forEach(dot => dot.classList.remove("active"));
    
    slides[index].classList.add("active");
    dots[index].classList.add("active");
    activeTestimonialIndex = index;
  }
  
  dots.forEach((dot, idx) => {
    dot.addEventListener("click", () => {
      showSlide(idx);
      resetTestimonialsTimer();
    });
  });
  
  function autoSlide() {
    let nextIdx = (activeTestimonialIndex + 1) % slides.length;
    showSlide(nextIdx);
  }
  
  function resetTestimonialsTimer() {
    clearInterval(testimonialsInterval);
    testimonialsInterval = setInterval(autoSlide, 5000); // every 5 seconds
  }
  
  resetTestimonialsTimer();
}

// Best Sellers Carousel Auto-scroll and manual navigation
function setupBestsellersCarousel() {
  const track = document.getElementById("bestsellers-track");
  const prevBtn = document.getElementById("bs-prev");
  const nextBtn = document.getElementById("bs-next");
  if (!track) return;

  let scrollInterval = null;
  const scrollAmount = 300; // scroll amount per click/tick

  function startAutoScroll() {
    scrollInterval = setInterval(() => {
      // Check if we reached the right end, if so scroll back to 0
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 5) {
        track.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        track.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }, 3000); // auto scroll every 3 seconds
  }

  function stopAutoScroll() {
    clearInterval(scrollInterval);
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      stopAutoScroll();
      track.scrollBy({ left: -scrollAmount, behavior: "smooth" });
      startAutoScroll();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      stopAutoScroll();
      track.scrollBy({ left: scrollAmount, behavior: "smooth" });
      startAutoScroll();
    });
  }

  // Pause on hover
  track.addEventListener("mouseenter", stopAutoScroll);
  track.addEventListener("mouseleave", startAutoScroll);

  startAutoScroll();
}

// 11. INITIALIZATION & SCROLL HANDLERS
document.addEventListener("DOMContentLoaded", () => {
  initDOMCache();
  
  // Set category filter if we are on a category-specific page
  if (window.PAGE_CATEGORY) {
    state.categoryFilter = window.PAGE_CATEGORY;
  }
  
  // Initial Renders
  renderProducts();
  updateCartBadge();
  renderCartDrawer();
  setupTestimonials();
  setupBestsellersCarousel();
  
  // Bind Header Scroll Effect
  window.addEventListener("scroll", () => {
    if (DOM.headerNav) {
      if (window.scrollY > 50) {
        DOM.headerNav.classList.add("scrolled");
      } else {
        DOM.headerNav.classList.remove("scrolled");
      }
    }
  });
  
  // Bind Nav Toggle for Mobile
  if (DOM.menuToggle) {
    DOM.menuToggle.addEventListener("click", () => {
      DOM.navLinks.classList.toggle("active");
    });
  }
  
  // Close menu if a link is clicked
  if (DOM.navLinks) {
    const navLinksList = DOM.navLinks.querySelectorAll("a");
    navLinksList.forEach(link => {
      link.addEventListener("click", () => {
        DOM.navLinks.classList.remove("active");
      });
    });
  }
  
  // Cart Actions
  if (DOM.cartBtn) DOM.cartBtn.addEventListener("click", openCart);
  if (DOM.cartClose) DOM.cartClose.addEventListener("click", closeCart);
  if (DOM.cartOverlay) DOM.cartOverlay.addEventListener("click", closeCart);
  if (DOM.checkoutBtn) DOM.checkoutBtn.addEventListener("click", openCheckout);
  
  // Search Inputs binding (for both mobile and desktop views)
  if (DOM.searchInputs) {
    DOM.searchInputs.forEach(input => {
      input.addEventListener("input", (e) => {
        state.searchQuery = e.target.value;
        renderProducts();
      });
    });
  }
  
  // Categories Tab list binding
  if (DOM.filterContainer) {
    const filterButtons = DOM.filterContainer.querySelectorAll(".filter-btn");
    filterButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        const cat = btn.getAttribute("data-category");
        handleCategoryFilter(cat);
      });
    });
  }
  
  // Categories Grid cards binding
  const categoryCards = document.querySelectorAll(".category-card");
  categoryCards.forEach(card => {
    card.addEventListener("click", () => {
      const cat = card.getAttribute("data-category");
      // If window.PAGE_CATEGORY is defined, redirect to home page or specific category page
      if (window.PAGE_CATEGORY) {
        window.location.href = `${cat}.html`;
      } else {
        handleCategoryFilter(cat);
        // Smooth scroll to shop section
        const shopSec = document.getElementById("shop");
        if (shopSec) {
          shopSec.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });
  
  // Quick View Population Add Event Listeners
  if (DOM.qvClose) DOM.qvClose.addEventListener("click", closeQuickView);
  if (DOM.qvModal) {
    DOM.qvModal.addEventListener("click", (e) => {
      if (e.target === DOM.qvModal) closeQuickView();
    });
  }
  
  if (DOM.qvQtyMinus) {
    DOM.qvQtyMinus.addEventListener("click", () => {
      if (currentQuickViewQty > 1) {
        currentQuickViewQty--;
        DOM.qvQtyVal.textContent = currentQuickViewQty;
      }
    });
  }
  
  if (DOM.qvQtyPlus) {
    DOM.qvQtyPlus.addEventListener("click", () => {
      currentQuickViewQty++;
      DOM.qvQtyVal.textContent = currentQuickViewQty;
    });
  }
  
  if (DOM.qvAddBtn) {
    DOM.qvAddBtn.addEventListener("click", () => {
      if (currentQuickViewProduct) {
        addToCart(currentQuickViewProduct.id, currentQuickViewQty);
        closeQuickView();
      }
    });
  }
  
  // Checkout Population Add Event Listeners
  if (DOM.checkoutClose) DOM.checkoutClose.addEventListener("click", closeCheckout);
  if (DOM.checkoutModal) {
    DOM.checkoutModal.addEventListener("click", (e) => {
      if (e.target === DOM.checkoutModal) closeCheckout();
    });
  }
  
  if (DOM.checkoutLocationSelect) {
    DOM.checkoutLocationSelect.addEventListener("change", updateCheckoutPrices);
  }
  
  DOM.paymentOptions.forEach(opt => {
    opt.addEventListener("click", () => selectPaymentMethod(opt));
  });
  
  if (DOM.checkoutForm) {
    DOM.checkoutForm.addEventListener("submit", handleOrderSubmit);
  }
});
