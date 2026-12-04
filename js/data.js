/* Placeholder listings. Replace with real data (or an API call) later.
   type:     "residential" | "commercial"
   category: house | apartment | condo | townhouse | office | retail | warehouse
   purpose:  "sale" | "rent"   (rent prices are per month)
   area:     square feet
   listed:   ISO date, used for "newest" sorting
   ar:       Arabic title, address and city */
const LISTINGS = [
  { id: 1,  title: "Modern Family Home",      type: "residential", category: "house",     purpose: "sale", price: 685000,  beds: 4, baths: 3, area: 2650,  city: "Austin, TX",       address: "1428 Elm Street",       listed: "2026-11-28", featured: true,
    ar: { title: "منزل عائلي عصري",            address: "1428 شارع إلم",            city: "أوستن، تكساس" } },
  { id: 2,  title: "Downtown Loft Apartment", type: "residential", category: "apartment", purpose: "rent", price: 2400,    beds: 1, baths: 1, area: 820,   city: "Denver, CO",       address: "220 Market Ave, #5B",   listed: "2026-12-01", featured: false,
    ar: { title: "شقة لوفت في وسط المدينة",    address: "220 جادة ماركت، شقة 5B",   city: "دنفر، كولورادو" } },
  { id: 3,  title: "Corner Retail Space",     type: "commercial",  category: "retail",    purpose: "rent", price: 6800,    beds: 0, baths: 1, area: 1900,  city: "Portland, OR",     address: "77 Burnside Blvd",      listed: "2026-11-20", featured: true,
    ar: { title: "محل تجاري على زاوية",        address: "77 بوليفارد بيرنسايد",     city: "بورتلاند، أوريغون" } },
  { id: 4,  title: "Lakeview Condo",          type: "residential", category: "condo",     purpose: "sale", price: 429000,  beds: 2, baths: 2, area: 1240,  city: "Chicago, IL",      address: "900 Lakeshore Dr, #12", listed: "2026-11-30", featured: false,
    ar: { title: "شقة تمليك مطلة على البحيرة", address: "900 طريق ليكشور، شقة 12",  city: "شيكاغو، إلينوي" } },
  { id: 5,  title: "Class A Office Suite",    type: "commercial",  category: "office",    purpose: "sale", price: 1850000, beds: 0, baths: 4, area: 6200,  city: "Seattle, WA",      address: "1500 4th Avenue",       listed: "2026-11-12", featured: true,
    ar: { title: "جناح مكاتب فئة أ",           address: "1500 الجادة الرابعة",      city: "سياتل، واشنطن" } },
  { id: 6,  title: "Cozy Suburban Townhouse", type: "residential", category: "townhouse", purpose: "rent", price: 3100,    beds: 3, baths: 2, area: 1600,  city: "Raleigh, NC",      address: "52 Maple Court",        listed: "2026-12-02", featured: false,
    ar: { title: "تاون هاوس مريح في الضواحي",  address: "52 ميبل كورت",             city: "رالي، كارولاينا الشمالية" } },
  { id: 7,  title: "Logistics Warehouse",     type: "commercial",  category: "warehouse", purpose: "rent", price: 14500,   beds: 0, baths: 2, area: 24000, city: "Phoenix, AZ",      address: "4100 Industrial Pkwy",  listed: "2026-11-05", featured: false,
    ar: { title: "مستودع لوجستي",              address: "4100 طريق إندستريال",      city: "فينيكس، أريزونا" } },
  { id: 8,  title: "Hillside Villa",          type: "residential", category: "house",     purpose: "sale", price: 1295000, beds: 5, baths: 4, area: 3900,  city: "San Diego, CA",    address: "18 Vista Ridge",        listed: "2026-11-25", featured: true,
    ar: { title: "فيلا على التلال",            address: "18 فيستا ريدج",            city: "سان دييغو، كاليفورنيا" } },
  { id: 9,  title: "Studio Near Campus",      type: "residential", category: "apartment", purpose: "rent", price: 1350,    beds: 1, baths: 1, area: 480,   city: "Boston, MA",       address: "310 College St, #2A",   listed: "2026-12-03", featured: false,
    ar: { title: "استوديو قرب الحرم الجامعي",  address: "310 شارع كوليدج، شقة 2A",  city: "بوسطن، ماساتشوستس" } },
  { id: 10, title: "Main Street Storefront",  type: "commercial",  category: "retail",    purpose: "sale", price: 740000,  beds: 0, baths: 1, area: 2300,  city: "Nashville, TN",    address: "405 Main Street",       listed: "2026-11-18", featured: false,
    ar: { title: "واجهة محل في الشارع الرئيسي", address: "405 الشارع الرئيسي",      city: "ناشفيل، تينيسي" } },
  { id: 11, title: "Garden Apartment",        type: "residential", category: "apartment", purpose: "sale", price: 315000,  beds: 2, baths: 1, area: 950,   city: "Minneapolis, MN",  address: "67 Garden Lane, #1",    listed: "2026-11-27", featured: false,
    ar: { title: "شقة بحديقة",                 address: "67 غاردن لين، شقة 1",      city: "مينيابوليس، مينيسوتا" } },
  { id: 12, title: "Co-working Office Floor", type: "commercial",  category: "office",    purpose: "rent", price: 9200,    beds: 0, baths: 3, area: 4800,  city: "Atlanta, GA",      address: "1200 Peachtree St",     listed: "2026-11-29", featured: true,
    ar: { title: "طابق مكاتب مشتركة",          address: "1200 شارع بيتشتري",        city: "أتلانتا، جورجيا" } },
  { id: 13, title: "Riverside Craftsman",     type: "residential", category: "house",     purpose: "rent", price: 3850,    beds: 3, baths: 2, area: 1850,  city: "Portland, OR",     address: "2201 River Road",       listed: "2026-11-15", featured: false,
    ar: { title: "منزل حِرفي على ضفة النهر",   address: "2201 طريق ريفر",           city: "بورتلاند، أوريغون" } },
  { id: 14, title: "Penthouse Condo",         type: "residential", category: "condo",     purpose: "sale", price: 2150000, beds: 3, baths: 3, area: 2400,  city: "Miami, FL",        address: "1 Ocean Drive, PH",     listed: "2026-11-22", featured: false,
    ar: { title: "شقة بنتهاوس",                address: "1 أوشن درايف، بنتهاوس",    city: "ميامي، فلوريدا" } },
  { id: 15, title: "Flex Industrial Unit",    type: "commercial",  category: "warehouse", purpose: "sale", price: 960000,  beds: 0, baths: 1, area: 8500,  city: "Dallas, TX",       address: "88 Commerce Way",       listed: "2026-11-10", featured: false,
    ar: { title: "وحدة صناعية مرنة",           address: "88 كوميرس واي",            city: "دالاس، تكساس" } },
  { id: 16, title: "Brick Row Townhouse",     type: "residential", category: "townhouse", purpose: "sale", price: 545000,  beds: 3, baths: 3, area: 1780,  city: "Philadelphia, PA", address: "14 Spruce Row",         listed: "2026-12-01", featured: false,
    ar: { title: "تاون هاوس من الطوب",         address: "14 سبروس رو",              city: "فيلادلفيا، بنسلفانيا" } }
];
