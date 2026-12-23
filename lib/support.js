export const supportTopics = [
  {
    slug: "troubleshoot",
    title: "Troubleshoot your product",
    summary: "Start with the symptom, then work through the checks that solve most issues.",
    image: "/images/machine-cafe.jpg",
    icon: "wrench",
    href: "/support/select?next=troubleshoot",
    steps: [
      "Confirm the machine is plugged in, switched on, and filled with fresh water.",
      "If a shot runs too fast, grind finer and dose a little more. If it stalls, grind coarser.",
      "For ovens, check that the door is closed and the selected mode has finished preheating.",
      "If the issue continues, note the model and serial number before contacting care.",
    ],
    links: [["/my-products", "Find your product"], ["/support/case", "Create a support case"]],
  },
  {
    slug: "orders",
    title: "Orders, shipping & returns",
    summary: "Track a delivery, change an order, or start a return.",
    image: "/images/hero-kitchen.jpg",
    icon: "cart",
    href: "/support/orders",
    steps: [
      "Standard delivery is free for orders over $49.",
      "Use the order number from your confirmation email to track a parcel.",
      "Orders that have not shipped can be cancelled from your account.",
      "Returns are accepted for unused items in the original packaging. See the returns note for timing.",
    ],
    links: [["/track", "Track an order"], ["/pages/shipping", "Shipping details"], ["/pages/returns", "Returns"]],
  },
  {
    slug: "warranty",
    title: "Warranty & repairs",
    summary: "See what the warranty covers and how to request a repair.",
    image: "/images/hero-espresso.jpg",
    icon: "shield",
    href: "/support/warranty",
    steps: [
      "Naulomatic machines include a two year warranty from the purchase date.",
      "Keep the serial number and proof of purchase ready.",
      "Warranty support covers manufacturing faults. Damage from missed descaling is handled as a repair quote.",
      "Register the product so the care team can find it quickly.",
    ],
    links: [["/pages/warranty", "Warranty details"], ["/register-product", "Register your product"]],
  },
  {
    slug: "parts",
    title: "Find parts",
    summary: "Filters, cleaning tablets, jugs and the small tools that keep a machine precise.",
    image: "/images/latte.jpg",
    icon: "gear",
    href: "/support/parts",
    steps: [
      "Match the part to the machine name, such as Barista One or Hearth Oven.",
      "Water filters, cleaning tablets and descale sachets are listed with care accessories.",
      "If a part is not listed, send the model and the part you need through the contact form.",
    ],
    links: [["/shop/accessories", "Shop care and parts"], ["/support/case", "Ask for a part"]],
  },
  {
    slug: "setup",
    title: "Set up your product",
    summary: "First rinse, first use, and the settings worth checking on day one.",
    image: "/images/pour.jpg",
    icon: "spark",
    href: "/support/select?next=setup",
    steps: [
      "Unpack the machine, remove transit protection, and wash removable parts.",
      "Fill the tank, run a water cycle, and only then make the first drink.",
      "Register the product after setup so owner guides stay with your account.",
    ],
    links: [["/my-products", "Open setup guides"], ["/register-product", "Register your product"]],
  },
  {
    slug: "cleaning",
    title: "Cleaning & maintenance",
    summary: "Daily wipe-downs, weekly cleaning cycles, and when to descale.",
    image: "/images/cup.jpg",
    icon: "spray",
    href: "/support/select?next=cleaning",
    steps: [
      "Empty the drip tray and wipe the steam wand after milk drinks.",
      "Run a cleaning cycle when the machine asks for one, using tablets made for Naulomatic machines.",
      "Descale when flow slows or the machine prompts you. Use fresh water afterwards.",
    ],
    links: [["/pages/care", "Product care"], ["/shop/accessories", "Cleaning supplies"]],
  },
  {
    slug: "account",
    title: "Website & account support",
    summary: "Sign-in, saved addresses, orders and the welcome offer.",
    image: "/images/hero-latte.jpg",
    icon: "globe",
    href: "/support/case?topic=Website%20%26%20account",
    steps: [
      "Use the email on the order to sign in or reset access from the sign-in page.",
      "Order history, addresses and saved pieces live in your account.",
      "The welcome code NAULO10 applies to a first order when the list signup is complete.",
    ],
    links: [["/account", "Open your account"], ["/account/login", "Sign in"], ["/pages/faq", "Common questions"]],
  },
  {
    slug: "register",
    title: "Register your product",
    summary: "Add a serial number so warranty and care requests can be matched to your machine.",
    image: "/images/beans.jpg",
    icon: "badge",
    href: "/register-product",
    steps: [
      "Find the serial number on the rating label underneath or behind the machine.",
      "Enter the product name, serial number and purchase date.",
      "Registered products appear on My Products and in your account.",
    ],
    links: [["/register-product", "Register a product"], ["/my-products", "My Products"]],
  },
  {
    slug: "manuals",
    title: "Instruction manuals",
    summary: "Setup notes and care steps for each appliance family.",
    image: "/images/bread.jpg",
    icon: "book",
    href: "/support/select?next=manuals",
    steps: [
      "Choose the appliance family that matches your machine.",
      "Each guide covers first use, everyday care, and the checks to make before requesting a repair.",
      "Product pages also list the key specifications for that model.",
    ],
    links: [
      ["/my-products/espresso", "Espresso machines"],
      ["/my-products/grinders", "Coffee grinders"],
      ["/my-products/ovens", "Ovens and air fryers"],
      ["/my-products/kettles", "Kettles"],
      ["/my-products/toasters", "Toasters"],
    ],
  },
];

export const supportCategories = [
  ["espresso", "Espresso Machines", "/images/machine-cafe.jpg"],
  ["grinders", "Coffee Grinders", "/images/beans.jpg"],
  ["drip-coffee", "Filter Coffee", "/images/pour.jpg"],
  ["ovens", "Ovens & Air Fryers", "/images/kitchen3.jpg"],
  ["kettles", "Kettles & Tea", "/images/cup.jpg"],
  ["toasters", "Toasters", "/images/toast.jpg"],
  ["juicers", "Juicers", "/images/juice.jpg"],
  ["blenders", "Blenders", "/images/smoothie.jpg"],
  ["coffee", "Coffee", "/images/beans2.jpg"],
  ["accessories", "Care & Accessories", "/images/latte.jpg"],
  ["food-prep", "Food Prep", "/images/salad.jpg"],
];

const issueHints = [
  ["troubleshoot", ["grind", "shot", "extract", "leak", "steam", "power", "heat", "issue", "not working", "broken"]],
  ["orders", ["order", "ship", "shipping", "deliver", "return", "refund", "parcel", "track"]],
  ["warranty", ["warranty", "repair", "fault", "guarantee"]],
  ["parts", ["part", "filter", "tablet", "jug", "tamper", "accessory"]],
  ["setup", ["setup", "set up", "first use", "install", "unpack"]],
  ["cleaning", ["clean", "descale", "maintenance", "rinse"]],
  ["account", ["account", "sign in", "login", "password", "address"]],
  ["register", ["register", "serial", "registration"]],
  ["manuals", ["manual", "instruction", "guide"]],
];

export function matchSupportQuery(query) {
  const needle = query.trim().toLowerCase();
  if (!needle) return [];
  const hinted = new Set();
  for (const [slug, words] of issueHints) {
    if (words.some((word) => needle.includes(word))) hinted.add(slug);
  }
  return supportTopics.filter((topic) => {
    const haystack = `${topic.title} ${topic.summary} ${topic.slug}`.toLowerCase();
    return hinted.has(topic.slug) || haystack.includes(needle) || needle.split(/\s+/).some((word) => word.length > 3 && haystack.includes(word));
  });
}

export function guideFor(product, mode) {
  const category = product?.category?.slug || "";
  const name = product?.name || "your machine";
  const common = {
    setup: [
      `Unpack ${name}, remove transit protection, and wash the removable parts.`,
      "Place it on a level bench with space around the vents.",
      category === "espresso" || category === "grinders"
        ? "Fill the tank with fresh water, run a rinse cycle, and only then prepare the first drink."
        : "Check the rating label, plug it in, and run the first cycle with nothing loaded if the guide asks for that.",
      "Register the product after setup so warranty support can find the serial number.",
    ],
    cleaning: [
      `Unplug ${name} and let it cool before wiping the exterior with a soft cloth.`,
      category === "espresso"
        ? "Empty the drip tray daily, wipe the steam wand after milk, and run a cleaning tablet cycle when prompted."
        : "Empty crumbs, pulp or grounds after use so they do not dry in place.",
      "Descale when flow slows or the machine asks for a descale cycle, then rinse with fresh water.",
      "Use cleaning supplies made for Naulomatic machines.",
    ],
    troubleshoot: [
      `Confirm ${name} is plugged in, switched on, and sitting flat.`,
      category === "espresso"
        ? "If a shot runs too fast, grind finer. If it drips slowly or stops, grind coarser and check the basket is not overfilled."
        : "If it does not start, check the door, lid or basket is fully closed and the selected mode has finished preheating.",
      "Restart after unplugging for one minute if the display stays blank.",
      "If the issue continues, note the model and serial number and create a support case.",
    ],
    manuals: [
      `${name} belongs to the ${product?.category?.name || "Naulomatic"} range.`,
      "First use: unpack, rinse removable parts, and complete one empty cycle where water is involved.",
      "Everyday use: follow the controls on the product page and stop if you notice an unusual smell or sound.",
      "Before requesting a repair, clean the machine and have the serial number ready.",
    ],
  };
  return common[mode] || common.setup;
}
