export const ownerCategories = [
  { slug: "espresso", name: "Espresso Machines", image: "/images/hub/cat-espresso.jpg", kind: "espresso" },
  { slug: "nespresso", name: "Nespresso Machines", image: "/images/hub/cat-capsule.jpg", kind: "capsule" },
  { slug: "grinders", name: "Coffee Grinders", image: "/images/hub/cat-grinder.jpg", kind: "grinder" },
  { slug: "kettles", name: "Kettles", image: "/images/hub/cat-kettle.jpg", kind: "kettle" },
  { slug: "toasters", name: "Toasters", image: "/images/hub/cat-toaster.jpg", kind: "toaster" },
  { slug: "grills", name: "Grills & Sandwich Makers", image: "/images/breakfast.jpg", kind: "grill" },
  { slug: "blenders", name: "Blenders", image: "/images/hub/cat-blender.jpg", kind: "blender" },
  { slug: "food-processors", name: "Food Processors", image: "/images/salad.jpg", kind: "food-prep" },
  { slug: "ovens", name: "Ovens & Air Fryers", image: "/images/kitchen3.jpg", kind: "oven" },
  { slug: "drip-coffee", name: "Drip Coffee Machines", image: "/images/drip.jpg", kind: "drip" },
  { slug: "juicers", name: "Juicers", image: "/images/juice.jpg", kind: "juicer" },
  { slug: "mixers", name: "Mixers", image: "/images/bread.jpg", kind: "mixer" },
  { slug: "pizza-ovens", name: "Pizza Ovens", image: "/images/pizza.jpg", kind: "pizza" },
  { slug: "immersion-blenders", name: "Immersion Blenders", image: "/images/smoothie.jpg", kind: "immersion" },
];

export const primaryCategoryCount = 5;

/** Brand-free studio shots for owner hub product cards */
export const hubImages = {
  "atelier-jet": "/images/hub/espresso-1.jpg",
  "barista-one-impress": "/images/hub/espresso-2.jpg",
  "atelier-dual": "/images/hub/espresso-3.jpg",
  "linea-touch": "/images/hub/espresso-4.jpg",
  "atelier": "/images/hub/espresso-5.jpg",
  "dual-boiler": "/images/hub/espresso-6.jpg",
  "barista-touch-impress": "/images/hub/espresso-7.jpg",
  "barista-touch": "/images/hub/espresso-8.jpg",
  "barista-pro": "/images/hub/espresso-9.jpg",
  "barista-express": "/images/hub/espresso-10.jpg",
  "barista-one": "/images/hub/espresso-2.jpg",
  "compact-crema": "/images/hub/espresso-5.jpg",
  "pour-studio": "/images/hub/espresso-6.jpg",
  "capsule-crema": "/images/hub/espresso-4.jpg",
  "capsule-touch": "/images/hub/espresso-8.jpg",
  "dose-control": "/images/hub/grinder-1.jpg",
  "precision-burr": "/images/hub/grinder-1.jpg",
  "smart-burr": "/images/hub/grinder-1.jpg",
  "kettle-pour": "/images/hub/cat-kettle.jpg",
  "kettle-temp": "/images/hub/cat-kettle.jpg",
  "toast-bites": "/images/hub/cat-toaster.jpg",
  "toast-long": "/images/hub/cat-toaster.jpg",
  "blend-pro": "/images/hub/cat-blender.jpg",
};

/**
 * Owner-hub catalog used for My Products grids.
 * Names follow the “the …” pattern; images are brand-free studio shots.
 */
export const ownerProducts = [
  // Espresso
  { slug: "atelier-jet", name: "the Atelier® Jet", category: "espresso", kind: "espresso", shortDescription: "Guided espresso with a calm jet of steam for weekday milk drinks.", shopSlug: "linea-touch" },
  { slug: "barista-one-impress", name: "the Barista One™ Impress", category: "espresso", kind: "espresso", shortDescription: "Assisted dosing and tamping so first shots stay consistent.", shopSlug: "barista-one" },
  { slug: "atelier-dual", name: "the Atelier® Dual Boiler", category: "espresso", kind: "espresso", shortDescription: "Independent brew and steam boilers for espresso and milk together.", shopSlug: "atelier-dual" },
  { slug: "linea-touch", name: "the Linea™ Touch", category: "espresso", kind: "espresso", shortDescription: "Touch guidance with room to take over once you know the machine.", shopSlug: "linea-touch" },
  { slug: "atelier", name: "the Atelier®", category: "espresso", kind: "espresso", shortDescription: "A full espresso bar in a single brushed-steel footprint.", shopSlug: "atelier-dual" },
  { slug: "dual-boiler", name: "the Dual Boiler™", category: "espresso", kind: "espresso", shortDescription: "Two boilers for people who want café pace at home.", shopSlug: "atelier-dual" },
  { slug: "barista-touch-impress", name: "the Barista Touch™ Impress", category: "espresso", kind: "espresso", shortDescription: "Touchscreen recipes with assisted puck prep.", shopSlug: "linea-touch" },
  { slug: "barista-touch", name: "the Barista Touch™", category: "espresso", kind: "espresso", shortDescription: "Swipe to a favourite drink and let the machine lead.", shopSlug: "linea-touch" },
  { slug: "barista-pro", name: "the Barista Pro™", category: "espresso", kind: "espresso", shortDescription: "Faster heat-up and a clear shot timer for weekday espresso.", shopSlug: "barista-one" },
  { slug: "barista-express", name: "the Barista Express®", category: "espresso", kind: "espresso", shortDescription: "Grind, dose and extract in one calm sequence.", shopSlug: "barista-one" },
  // Capsule / Nespresso-style category (original Naulomatic names)
  { slug: "capsule-crema", name: "the Capsule Crema™", category: "nespresso", kind: "capsule", shortDescription: "One-touch capsule espresso with a quiet milk frother.", shopSlug: null },
  { slug: "capsule-touch", name: "the Capsule Touch™", category: "nespresso", kind: "capsule", shortDescription: "Guided capsule drinks with adjustable milk texture.", shopSlug: null },
  // Grinders
  { slug: "dose-control", name: "the Dose Control™ Pro", category: "grinders", kind: "grinder", shortDescription: "Timed dosing for espresso and filter cups.", shopSlug: "dose-control" },
  { slug: "precision-burr", name: "the Precision Burr™", category: "grinders", kind: "grinder", shortDescription: "Fine steps from espresso to French press.", shopSlug: "precision-burr" },
  { slug: "smart-burr", name: "the Smart Burr™", category: "grinders", kind: "grinder", shortDescription: "Programmable grind time with low retention.", shopSlug: "precision-burr" },
  // Kettles
  { slug: "kettle-pour", name: "the Pour Control™", category: "kettles", kind: "kettle", shortDescription: "A gooseneck kettle with steady temperature hold.", shopSlug: null },
  { slug: "kettle-temp", name: "the Temp Select™", category: "kettles", kind: "kettle", shortDescription: "One-touch presets for tea and filter coffee.", shopSlug: null },
  // Toasters
  { slug: "toast-bites", name: "the Bit More™", category: "toasters", kind: "toaster", shortDescription: "A second short cycle when the slice needs one more pass.", shopSlug: null },
  { slug: "toast-long", name: "the Long Slot™", category: "toasters", kind: "toaster", shortDescription: "Long slots for artisan loaves and bagels.", shopSlug: null },
  // Blenders
  { slug: "blend-pro", name: "the Blend Pro™", category: "blenders", kind: "blender", shortDescription: "High-power blending for smoothies and warm soups.", shopSlug: null },
];

export function hubTitle(name = "") {
  const cleaned = String(name)
    .replace(/^Naulomatic\s+/i, "")
    .replace(/^the\s+/i, "")
    .trim();
  if (!cleaned) return "the Product";
  if (/^the\s/i.test(String(name).trim())) return String(name).trim();
  return `the ${cleaned}`;
}

export function categoryBySlug(slug) {
  return ownerCategories.find((item) => item.slug === slug) || null;
}

export function ownerProductBySlug(slug) {
  return ownerProducts.find((item) => item.slug === slug) || null;
}

export function productsForCategory(slug) {
  return ownerProducts
    .filter((item) => item.category === slug)
    .map((item) => ({
      ...item,
      displayName: item.name.startsWith("the ") ? item.name : hubTitle(item.name),
      image: hubImages[item.slug] || "/images/hub/espresso-1.jpg",
    }));
}

export function guidesFor(product) {
  const kind = product?.kind || product?.applianceKind || product?.category?.slug || product?.category || "appliance";
  if (kind === "espresso" || product?.category === "espresso" || product?.category?.slug === "espresso") {
    return {
      featured: {
        title: "First Time Setup",
        summary: "Familiarise yourself with the parts, accessories and interface of your machine.",
        guides: 7,
        duration: "18:07",
        items: [
          ["Complete unboxing and setup", "Wash removable parts, fit the water filter, and run a rinse cycle before the first shot.", "11:33"],
          ["Unboxing and parts", "Check the portafilter, baskets, hopper and jug before you assemble the machine.", "00:57"],
          ["Setting up your machine", "Fill the tank, lock the hopper, and set a starting grind for your beans.", "02:21"],
          ["How to use the interface", "Learn the buttons, dials and shot timer so weekday espresso stays simple.", "00:52"],
          ["How to adjust grind size", "Move one step at a time until the shot tastes sweet rather than sharp or bitter.", "00:52"],
        ],
      },
      topics: [
        {
          title: "Espresso Extraction",
          summary: "Learn how to properly extract espresso for your machine.",
          guides: 4,
          duration: "10:19",
          items: [
            ["Choosing the right beans", "Fresh beans and a steady roast date make dialling in far easier.", "02:15"],
            ["Getting your first extraction right", "Aim for a balanced shot time, then taste and adjust grind.", "02:39"],
            ["How to manually texture milk", "Purge the wand, stretch briefly, then polish the milk until glossy.", "01:57"],
            ["Ideal coffee extraction", "Look for a steady flow and a cup that tastes clear rather than harsh.", "03:28"],
          ],
        },
        {
          title: "Latte Art",
          summary: "Watch how you can create latte art with your espresso machine.",
          guides: 4,
          duration: "07:58",
          items: [
            ["How to create latte art", "Start with good espresso and silky microfoam before you pour.", "01:48"],
            ["How to create latte art: the dot", "Pour a centred white circle to practice control.", "00:58"],
            ["How to create latte art: the heart", "Push forward through the foam once the cup is nearly full.", "00:50"],
            ["How to create latte art: the tulip & rosetta", "Use a gentle side-to-side motion once the base is set.", "01:35"],
          ],
        },
        {
          title: "Cleaning Guides",
          summary: "Everything you need on how to clean your espresso machine and all its accessories.",
          guides: 6,
          duration: "10:11",
          items: [
            ["How to clean portafilter and filter basket", "Rinse after every session and soak when oils build up.", "00:53"],
            ["How to clean the shower screen", "Wipe the group head so the next shot starts clean.", "00:43"],
            ["How to clean the drip tray", "Empty it before the indicator rises and wipe the tray dry.", "01:05"],
            ["How to clean grinder conical burrs", "Brush away grounds so the next dose stays consistent.", "01:26"],
            ["Group head purge", "Run a short water cycle before and after espresso.", "01:01"],
            ["Cleaning and unblocking the steam wand", "Purge and wipe the wand after every jug of milk.", "00:47"],
          ],
        },
        {
          title: "Customising Your Machine",
          summary: "Personalise the settings on your machine to fit you.",
          guides: 3,
          duration: "05:48",
          items: [
            ["How to replace the water filter", "Mark the change date and keep fresh water in the tank.", "00:52"],
            ["How to perform a descale", "Run a descale cycle when the machine asks, then rinse thoroughly.", "02:57"],
            ["How to perform a clear water backflush", "Use the blank disc after milk drinks to keep the group clear.", "00:56"],
          ],
        },
      ],
    };
  }

  return {
    featured: {
      title: "First Time Setup",
      summary: "Get familiar with the parts and the first settings worth checking.",
      guides: 4,
      duration: "08:20",
      items: [
        ["Unboxing and parts", "Confirm every accessory is present before you start.", "01:10"],
        ["Setting up your product", "Place it on a stable bench and follow the first-use rinse.", "02:05"],
        ["How to use the controls", "Learn the main modes so everyday use stays simple.", "01:40"],
        ["First cook or brew", "Run a short practice cycle before guests arrive.", "03:25"],
      ],
    },
    topics: [
      {
        title: "Care & Cleaning",
        summary: "Keep the appliance ready for the next meal or cup.",
        guides: 3,
        duration: "06:40",
        items: [
          ["Daily wipe-down", "Clean removable parts while they are still warm enough to wipe easily.", "01:30"],
          ["Deep clean", "Follow the care note for a fuller clean each week.", "02:40"],
          ["Descaling or filter care", "Treat scale early so performance stays steady.", "02:30"],
        ],
      },
      {
        title: "Owner Tips",
        summary: "Small habits that make the product easier to live with.",
        guides: 2,
        duration: "04:10",
        items: [
          ["Best first settings", "Start with the factory defaults, then adjust one step at a time.", "02:00"],
          ["Storage and accessories", "Keep spare parts together so setup stays quick.", "02:10"],
        ],
      },
    ],
  };
}
