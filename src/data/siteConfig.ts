/**
 * ============================================================
 * TRAGICALLY CHIP WAGON — SITE CONFIGURATION
 * ============================================================
 * Edit this file to update business info across the entire site.
 * ============================================================
 */

export const siteConfig = {
  businessName: "Tragically Chip Wagon",
  tagline: "Creative Poutines & Smash Burgers",
  heroHeadline: "No Dress Rehearsal, This Is Our Poutine",
  heroSubheadline:
    "Creative poutines, smash burgers, Nathan's hot dogs, and fresh-cut fries — served up with rock-and-roll spirit at the corner of Friel & Wilbrod in Sandy Hill, Ottawa.",

  address: {
    street: "334 Friel Street",
    city: "Ottawa",
    province: "Ontario",
    postalCode: "K1N 6G3",
    neighbourhood: "Sandy Hill",
    corner: "Corner of Wilbrod & Friel",
  },
  priceRange: "CA$6–16",

  links: {
    googleMaps:
      "https://www.google.com/maps/search/?api=1&query=Tragically+Chip+Wagon+334+Friel+Street+Ottawa+ON+K1N+6G3",
    googleMapsEmbed:
      "https://www.google.com/maps?q=334+Friel+Street,+Ottawa,+ON+K1N+6G3&output=embed",
    uberEats: "https://www.ubereats.com",
  },

  paymentNotice: "We accept cash and cards.",

  hours: [
    { day: "Monday", time: "11:00 a.m. – 7:00 p.m.", closed: false },
    { day: "Tuesday", time: "11:00 a.m. – 7:00 p.m.", closed: false },
    { day: "Wednesday", time: "11:00 a.m. – 7:00 p.m.", closed: false },
    { day: "Thursday", time: "11:00 a.m. – 7:00 p.m.", closed: false },
    { day: "Friday", time: "11:00 a.m. – 7:00 p.m.", closed: false },
    { day: "Saturday", time: "11:00 a.m. – 7:00 p.m.", closed: false },
    { day: "Sunday", time: "11:00 a.m. – 7:00 p.m.", closed: false },
  ],
  hoursDisclaimer:
    "Hours may vary — we're a mobile food truck! Check our social media for the latest schedule and location updates.",

  menu: {
    disclaimer:
      "Prices are approximate and may vary. Menu items may change based on availability.",
    priceNote: "Prices are approximate and may vary",
    sections: [
      {
        title: "Poutines",
        items: [
          { name: "Classic Poutine", price: "$10.00", description: "Fresh-cut fries, cheese curds, and homemade gravy." },
          { name: "General Tao Chicken Poutine", price: "$16.00", description: "Cheese curds, General Tao chicken, sesame and green onion.", tag: "Signature" },
          { name: "Buffalo Chicken Poutine", price: "$15.00", description: "Topped with spicy buffalo chicken and cheese curds." },
          { name: "Pulled Pork Poutine", price: "$15.00", description: "Slow-cooked pulled pork over fresh-cut fries and curds." },
          { name: "Deep Fried Cheese Curd Poutine", price: "$13.00", description: "Double the cheese — battered curds on top of regular curds." },
          { name: "Hotdog Heaven Poutine", price: "$14.00", description: "Sliced hot dogs loaded on classic poutine." },
          { name: "Popcorn Chicken Poutine", price: "$14.00", description: "Crispy popcorn chicken over fries, curds, and gravy." },
          { name: "Sausage Party Poutine", price: "$14.00", description: "Sliced sausages piled on loaded poutine." },
        ],
      },
      {
        title: "Smash Burgers",
        items: [
          { name: "Smash Burger", price: "$10.00", description: "Single smashed patty, classic toppings." },
          { name: "Super Smash, Bro", price: "$14.00", description: "Double patty — go big or go home.", tag: "Popular" },
        ],
      },
      {
        title: "Wieners",
        items: [
          { name: "Nathan's Hot Dog", price: "$6.00", description: "The legendary Nathan's, served in a soft bun." },
          { name: "Scored Polish Sausage", price: "$7.00", description: "Served in a soft bun with your choice of toppings." },
          { name: "Sausage Party", price: "$10.00", description: "Three wieners — go big or go home.", tag: "Fan Favourite" },
        ],
      },
      {
        title: "Side Orders",
        items: [
          { name: "Fresh-Cut Fries", price: "$7.00", description: "Crispy on the outside, never dry in the middle." },
          { name: "Chicken Noodle Soup", price: "$8.00", description: "Yes, at a chip wagon! Surprisingly amazing.", tag: "Unexpected Hit" },
          { name: "Onion Rings", price: "$7.00", description: "Golden-battered and crispy." },
        ],
      },
      {
        title: "Drinks",
        items: [
          { name: "Coca-Cola 355ml", price: "$2.50" },
          { name: "Bottled Water", price: "$2.00" },
        ],
      },
    ],
  },

  reviews: {
    rating: 5.0,
    totalReviews: 140,
    platform: "Uber Eats",
    testimonials: [
      {
        text: "They've got a solid lineup of items. Smash burgers, hot dogs, sausages, fries and... chicken noodle soup? Their specialty is the general tao poutine. The fries were crispy on the outside and not dry in the middle.",
        author: "Sandy Hill Local",
      },
      {
        text: "Smooth pickup. The order was ready on time and the staff was friendly. Super convenient.",
        author: "Quick Pickup",
      },
      {
        text: "The General Tao Poutine is unlike anything I've had at a chip wagon. Creative and delicious.",
        author: "Poutine Explorer",
      },
      {
        text: "Friendly staff with solid food. The smash burgers are legit and the fries are always fresh. A welcome addition to the neighbourhood.",
        author: "Neighbourhood Regular",
      },
      {
        text: "You've got to try the chicken noodle soup — at a chip wagon! It's surprisingly amazing.",
        author: "Soup Surprised",
      },
      {
        text: "Great poutine options with really creative toppings. The sausage party poutine lives up to its name.",
        author: "Creative Eater",
      },
    ],
  },

  featuredItems: [
    {
      name: "General Tao Chicken Poutine",
      label: "Signature",
      price: "$16.00",
      description:
        "The star of the menu — cheese curds, General Tao chicken, sesame and green onion on fresh-cut fries.",
      gradient: "from-brand-red to-brand-amber",
    },
    {
      name: "Super Smash, Bro",
      label: "Popular",
      price: "$14.00",
      description:
        "Double smashed patty burger — go big or go home.",
      gradient: "from-brand-navy to-brand-navy-light",
    },
    {
      name: "Chicken Noodle Soup",
      label: "Unexpected Hit",
      price: "$8.00",
      description:
        "Yes, at a chip wagon! Homemade and surprisingly amazing.",
      gradient: "from-brand-amber to-brand-amber-light",
    },
    {
      name: "Sausage Party Poutine",
      label: "Fan Favourite",
      price: "$14.00",
      description:
        "Three kinds of sausage loaded on classic poutine. Lives up to its name.",
      gradient: "from-brand-dark to-brand-slate",
    },
  ],

  faq: [
    {
      q: "What's your most popular item?",
      a: "The General Tao Chicken Poutine is our signature dish and the fan favourite. Cheese curds, General Tao chicken, sesame and green onion on fresh-cut fries — it's unlike anything you'll find at another chip wagon.",
    },
    {
      q: "Are you always at Friel Street?",
      a: "Our regular spot is at the corner of Friel and Wilbrod in Sandy Hill, but we're a mobile food truck and may move for special events or festivals. Check our social media for the latest location.",
    },
    {
      q: "Do you take cards?",
      a: "Yes! We accept both cash and cards.",
    },
    {
      q: "Why chicken noodle soup at a chip wagon?",
      a: "Why not? It's homemade, it's delicious, and our customers love it. Sometimes the most unexpected items are the best ones.",
    },
    {
      q: "What's the Sausage Party?",
      a: "Three wieners in one order — go big or go home. We also have a Sausage Party Poutine if you want it loaded on fries and curds.",
    },
  ],

  seo: {
    title:
      "Tragically Chip Wagon | Creative Poutines & Smash Burgers in Sandy Hill, Ottawa",
    description:
      "Tragically Chip Wagon serves creative poutines, smash burgers, Nathan's hot dogs, and fresh-cut fries at the corner of Friel & Wilbrod in Sandy Hill, Ottawa. 5.0 stars on Uber Eats.",
  },
} as const;
