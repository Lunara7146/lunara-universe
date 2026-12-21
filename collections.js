// ============================================================
//  LUNARA'S UNIVERSE — COLLECTIONS CONFIG
//
//  ✦ This is the ONLY file you need to edit to:
//      • Change prices
//      • Add or remove products
//      • Launch a new collection
//
//  ✦ NEVER edit script.js for product or pricing changes.
//  ✦ script.js is the engine — this file is the content.
// ============================================================


// ============================================================
//  HOW TO ADD A NEW COLLECTION (e.g. Festival Collection)
// ============================================================
//
//  1. Scroll to the bottom of this file
//  2. Copy the FESTIVAL_COLLECTION template block
//  3. Uncomment it and fill in:
//       - collectionName & sectionId
//       - zarPrices (your ZAR prices per garment type)
//       - imageFolders (image paths in your repo)
//       - noBackIds (products with front design only)
//       - products (one entry per product card)
//  4. Add it to LUNARA_COLLECTIONS array at the bottom
//  5. Upload only this file — website updates automatically
//
// ============================================================


// ============================================================
//  NOVA COLLECTION — Live / Active
// ============================================================
const NOVA_COLLECTION = {

  comingSoon: true,   // ← set to false when Nova is back in stock

  collectionName: "Nova",
  sectionId: "nova",

  // ── ZAR prices for South African customers ───────────────
  // For hoodies/sweatshirts/tshirts/longsleeves:
  //   zarPrices.type.color.size = price
  // For sweatpants:
  //   zarPrices.sweatpants.size = price  (anchor = price × 1.20, auto-calculated)
  // R100 OTC shipping is baked directly into these prices (added 2026) — the
  // customer pays it explicitly on every item. Only ONE R100 actually gets
  // paid out to OTC per order (see fulfillment.js OTC_SHIPPING) — any extra
  // R100s from additional items in the same order become pure profit.
  zarPrices: {
    hoodie: {
      black: { "S": 1405.00, "M": 1405.00, "L": 1405.00, "XL": 1405.00, "2XL": 1405.00, "3XL": 1405.00, "4XL": 1405.00, "5XL": 1405.00 },
      white: { "S": 1405.00, "M": 1405.00, "L": 1405.00, "XL": 1405.00, "2XL": 1405.00, "3XL": 1405.00, "4XL": 1405.00, "5XL": 1405.00 },
      "stone-blue": { "S": 1405.00, "M": 1405.00, "L": 1405.00, "XL": 1405.00, "2XL": 1405.00, "3XL": 1405.00, "4XL": 1405.00, "5XL": 1405.00 }
    },
    sweatshirt: {
      black: { "S": 515.00, "M": 515.00, "L": 515.00, "XL": 515.00, "2XL": 570.00, "3XL": 605.00, "4XL": 655.00, "5XL": 665.00 },
      white: { "S": 515.00, "M": 515.00, "L": 515.00, "XL": 515.00, "2XL": 570.00, "3XL": 605.00, "4XL": 655.00, "5XL": 665.00 }
    },
    tshirt: {
      black: { "S": 649.99, "M": 649.99, "L": 649.99, "XL": 649.99, "2XL": 649.99, "3XL": 649.99, "4XL": 649.99 },
      white: { "S": 569.99, "M": 569.99, "L": 569.99, "XL": 569.99, "2XL": 569.99, "3XL": 569.99, "4XL": 569.99 }
    },
    longsleeve: {
      black: { "S": 689.99, "M": 689.99, "L": 689.99, "XL": 689.99, "2XL": 689.99, "3XL": 689.99, "4XL": 689.99 },
      white: { "S": 579.99, "M": 579.99, "L": 579.99, "XL": 579.99, "2XL": 579.99, "3XL": 579.99, "4XL": 579.99 }
    },
    // ZAR prices below = Printful USD retail price × ~16.50 exchange rate,
    // rounded up to the nearest R5, plus 50c. Re-check the USD/ZAR rate
    // periodically since it fluctuates — these aren't locked in forever.
    sweatpants: {
      "2XS": 1260.00, "XS": 1260.00, "S": 1260.00, "M": 1260.00, "L": 1260.00, "XL": 1260.00, "2XL": 1260.00, "3XL": 1260.00
    }
  },

  // ── Image folders (relative to /images/) ─────────────────
  // Format: "product-id": "folder/subfolder"
  // Files inside each folder: front-black.png, front-white.png, back-black.png etc.
  imageFolders: {
    // Hoodies
    "nova-cosmic-eye-hoodie":         "nova-collection/cosmic-eye-hoodie",
    "nova-energy-bloom-hoodie":       "nova-collection/energy-bloom-hoodie",
    "nova-compass-hoodie":            "nova-collection/compass-hoodie",
    "nova-butterfly-hoodie":          "nova-collection/butterfly-hoodie",
    "nova-mushroom-hoodie":           "nova-collection/mushroom-hoodie",
    "nova-jellyfish-hoodie":          "nova-collection/jellyfish-hoodie",
    "nova-drip-smile-hoodie":         "nova-collection/drip-smile-hoodie",
    "nova-plain-hoodie":              "nova-collection/plain-hoodie",
    // Sweatshirts
    "lunara-jellyfish-sweatshirt":    "sweatshirts/jellyfish-sweatshirt",
    "lunara-mushroom-sweatshirt":     "sweatshirts/mushroom-sweatshirt",
    "lunara-compass-sweatshirt":      "sweatshirts/compass-sweatshirt",
    "lunara-butterfly-sweatshirt":    "sweatshirts/butterfly-sweatshirt",
    "lunara-cosmic-eye-sweatshirt":   "sweatshirts/cosmic-eye-sweatshirt",
    "lunara-energy-bloom-sweatshirt": "sweatshirts/energy-bloom-sweatshirt",
    "lunara-drip-smile-sweatshirt":   "sweatshirts/drip-smile-sweatshirt",
    "lunara-plain-sweatshirt":        "sweatshirts/plain-sweatshirt",
    // T-Shirts
    "lunara-drip-smile-tshirt":       "shirts/drip-smile-tee",
    "lunara-energy-bloom-tshirt":     "shirts/energy-bloom-tee",
    "lunara-cosmic-eye-tshirt":       "shirts/cosmic-eye-tee",
    "lunara-butterfly-tshirt":        "shirts/butterfly-tee",
    "lunara-compass-tshirt":          "shirts/compass-tee",
    "lunara-jellyfish-tshirt":        "shirts/jellyfish-tee",
    "lunara-mushrooms-tshirt":        "shirts/mushroom-tee",
    // Long Sleeves
    "lunara-butterfly-longsleeve":    "long-sleeve-shirts/butterfly-long-sleeve-shirts",
    "lunara-compass-longsleeve":      "long-sleeve-shirts/Compass-long-sleeve-shirts",
    "lunara-cosmic-eye-longsleeve":   "long-sleeve-shirts/Cosmic-eye-long-sleeve-shirts",
    "lunara-drip-smile-longsleeve":   "long-sleeve-shirts/drip-smile-long-sleeve-shirts",
    "lunara-energy-bloom-longsleeve": "long-sleeve-shirts/energy-bloom-long-sleeve-shirts",
    "lunara-jellyfish-longsleeve":    "long-sleeve-shirts/jellyfish-long-sleeve-shirts",
    "lunara-mushroom-longsleeve":     "long-sleeve-shirts/mushroom-long-sleeve-shirts",
    // Sweatpants
    "lunara-energy-bloom-sweatpants": "sweatpants/energy-bloom-sweatpants",
    "lunara-plain-sweatpants":        "sweatpants/plain-sweatpants",
    "lunara-drip-smile-sweatpants":   "sweatpants/drip-smile-sweatpants",
    "lunara-mushroom-sweatpants":     "sweatpants/mushroom-sweatpants",
    "lunara-compass-sweatpants":      "sweatpants/compass-sweatpants",
    "lunara-butterfly-sweatpants":    "sweatpants/butterfly-sweatpants",
    "lunara-jellyfish-sweatpants":    "sweatpants/jellyfish-sweatpants",
    "lunara-cosmic-eye-sweatpants":   "sweatpants/cosmic-eye-sweatpants"
  },

  // ── Products with front design only (no swipe/back image) ─
  noBackIds: [],

  // ── All Nova products ─────────────────────────────────────
  products: [
  // --- NOVA HOODIES COLLECTION ---
  {
    id: "nova-cosmic-eye-hoodie",
    name: "Cosmic Eye Hoodie",
    collection: "Nova",
    type: "hoodie",
    printify: true,
    prodigi: false,
    yoycol: false,
    pricing: {
      "S": 75.50, "M": 75.50, "L": 75.50, "XL": 75.50, "2XL": 75.50,
      "3XL": 86.50, "4XL": 86.50, "5XL": 86.50
    },
    variants: {
      "XS-black": { sku: "69205757061910633029" },
      "XS-white": { sku: "14732774419172552448" },
      "S-black": { sku: "20025078016879949608" },
      "S-white": { sku: "39052683073881188202" },
      "M-black": { sku: "25913080136493429804" },
      "M-white": { sku: "31676566164386368012" },
      "L-black": { sku: "94274888691849537848" },
      "L-white": { sku: "16553956750495176804" },
      "XL-black": { sku: "26619963743530717878" },
      "XL-white": { sku: "23868846607799959270" },
      "2XL-black": { sku: "25688823853795305875" },
      "2XL-white": { sku: "20466002693561515374" },
      "3XL-black": { sku: "17922324585908195969" },
      "3XL-white": { sku: "16002062964024648426" }
    }
  },
  {
    id: "nova-energy-bloom-hoodie",
    name: "Energy Bloom Hoodie",
    collection: "Nova",
    type: "hoodie",
    printify: true,
    prodigi: false,
    yoycol: false,
    pricing: {
      "S": 75.50, "M": 75.50, "L": 75.50, "XL": 75.50, "2XL": 75.50,
      "3XL": 86.50, "4XL": 86.50, "5XL": 86.50
    },
    variants: {
      "XS-black": { sku: "13167955163902081292" },
      "XS-white": { sku: "15452191075205994" },
      "S-black": { sku: "30764816339708450942" },
      "S-white": { sku: "11682212351088738534" },
      "M-black": { sku: "76661826677486447519" },
      "M-white": { sku: "29273503216896446033" },
      "L-black": { sku: "26254469535033517593" },
      "L-white": { sku: "46360691335420855866" },
      "XL-black": { sku: "11656907230331014819" },
      "XL-white": { sku: "12808032896236612482" },
      "2XL-black": { sku: "17029820173671053919" },
      "2XL-white": { sku: "24434884680137014369" },
      "3XL-black": { sku: "67342873738813923823" },
      "3XL-white": { sku: "14260457512471896337" }
    }
  },
  {
    id: "nova-compass-hoodie",
    name: "Compass Hoodie",
    collection: "Nova",
    type: "hoodie",
    printify: true,
    prodigi: false,
    yoycol: false,
    pricing: {
      "S": 75.50, "M": 75.50, "L": 75.50, "XL": 75.50, "2XL": 75.50,
      "3XL": 86.50, "4XL": 86.50, "5XL": 86.50
    },
    variants: {
      "XS-black": { sku: "84041057442993146100" },
      "XS-white": { sku: "61663933885982325676" },
      "S-black": { sku: "19163135619682034138" },
      "S-white": { sku: "18311976370772332462" },
      "M-black": { sku: "19307061330117934009" },
      "M-white": { sku: "29496209078777111796" },
      "L-black": { sku: "16453298605872178915" },
      "L-white": { sku: "25784143804707289292" },
      "XL-black": { sku: "25407951023753962171" },
      "XL-white": { sku: "18981694111706554767" },
      "2XL-black": { sku: "14277199096287864818" },
      "2XL-white": { sku: "31420080752306255340" },
      "3XL-black": { sku: "32366427377659931609" },
      "3XL-white": { sku: "87584820453751732725" }
    }
  },
  {
    id: "nova-butterfly-hoodie",
    name: "Butterfly Hoodie",
    collection: "Nova",
    type: "hoodie",
    printify: true,
    prodigi: false,
    yoycol: false,
    pricing: {
      "S": 75.50, "M": 75.50, "L": 75.50, "XL": 75.50, "2XL": 75.50,
      "3XL": 86.50, "4XL": 86.50, "5XL": 86.50
    },
    variants: {
      "XS-black": { sku: "70667732748911551490" },
      "XS-white": { sku: "20040235823695163381" },
      "S-black": { sku: "26638260000639776961" },
      "S-white": { sku: "81165554174698202948" },
      "M-black": { sku: "33436158823060282296" },
      "M-white": { sku: "19344113730966770705" },
      "L-black": { sku: "27389361144264284418" },
      "L-white": { sku: "28792866252260244944" },
      "XL-black": { sku: "21745096788917951114" },
      "XL-white": { sku: "15410709858623689469" },
      "2XL-black": { sku: "18943588807674927986" },
      "2XL-white": { sku: "30170305580923257610" },
      "3XL-black": { sku: "11366270679043512932" },
      "3XL-white": { sku: "31684305784106473552" }
    }
  },
  {
    id: "nova-mushroom-hoodie",
    name: "Mushroom Hoodie",
    collection: "Nova",
    type: "hoodie",
    printify: true,
    prodigi: false,
    yoycol: false,
    pricing: {
      "S": 75.50, "M": 75.50, "L": 75.50, "XL": 75.50, "2XL": 75.50,
      "3XL": 86.50, "4XL": 86.50, "5XL": 86.50
    },
    variants: {
      "XS-black": { sku: "19977376727351189958" },
      "XS-white": { sku: "28154458286805484145" },
      "S-black": { sku: "22103681294068316704" },
      "S-white": { sku: "18427688171095221308" },
      "M-black": { sku: "83084544225899054196" },
      "M-white": { sku: "10258014176998097882" },
      "L-black": { sku: "22497211661773749103" },
      "L-white": { sku: "15278900523511388451" },
      "XL-black": { sku: "13719112159069361389" },
      "XL-white": { sku: "20861938574947036661" },
      "2XL-black": { sku: "33951534195918979518" },
      "2XL-white": { sku: "23926963163560000086" },
      "3XL-black": { sku: "13899382758918625697" },
      "3XL-white": { sku: "40016055006635376393" }
    }
  },
  {
    id: "nova-jellyfish-hoodie",
    name: "Jellyfish Hoodie",
    collection: "Nova",
    type: "hoodie",
    printify: true,
    prodigi: false,
    yoycol: false,
    pricing: {
      "S": 75.50, "M": 75.50, "L": 75.50, "XL": 75.50, "2XL": 75.50,
      "3XL": 86.50, "4XL": 86.50, "5XL": 86.50
    },
    variants: {
      "XS-black": { sku: "23688176493165449093" },
      "XS-white": { sku: "32405604764706850880" },
      "S-black": { sku: "26053572981803858962" },
      "S-white": { sku: "73738557765939069637" },
      "M-black": { sku: "25073869703091616413" },
      "M-white": { sku: "13006200232543818719" },
      "L-black": { sku: "12824219928519285258" },
      "L-white": { sku: "24088292117416956106" },
      "XL-black": { sku: "26854756736856045434" },
      "XL-white": { sku: "25267932580013329943" },
      "2XL-black": { sku: "50162843511727992887" },
      "2XL-white": { sku: "22225903298546834615" },
      "3XL-black": { sku: "31632582565077374025" },
      "3XL-white": { sku: "26611199778147360865" }
    }
  },
  {
    id: "nova-drip-smile-hoodie",
    name: "Drip Smile Hoodie",
    collection: "Nova",
    type: "hoodie",
    printify: true,
    prodigi: false,
    yoycol: false,
    pricing: {
      "S": 75.50, "M": 75.50, "L": 75.50, "XL": 75.50, "2XL": 75.50,
      "3XL": 86.50, "4XL": 86.50, "5XL": 86.50
    },
    variants: {
      "XS-black": { sku: "33452866101397536937" },
      "XS-white": { sku: "26926985353886242880" },
      "S-black": { sku: "26112506508545307531" },
      "S-white": { sku: "86387288070548632854" },
      "M-black": { sku: "26272821802708704120" },
      "M-white": { sku: "19084030414279256098" },
      "L-white": { sku: "19450014057789145800" },
      "XL-black": { sku: "30786808462608547710" },
      "XL-white": { sku: "70617725034106234100" },
      "2XL-black": { sku: "23866685470866777254" },
      "2XL-white": { sku: "92982430659220279502" },
      "3XL-black": { sku: "19052107602303894983" },
      "3XL-white": { sku: "22679963660291436782" }
    }
  },
  {
    id: "nova-plain-hoodie",
    name: "Plain Hoodie",
    collection: "Nova",
    type: "hoodie",
    printify: true,
    prodigi: false,
    yoycol: false,
    pricing: {
      "S": 75.50, "M": 75.50, "L": 75.50, "XL": 75.50, "2XL": 75.50,
      "3XL": 86.50, "4XL": 86.50
    },
    variants: {
      "XS-black": { sku: "29625772989271843722" },
      "XS-white": { sku: "15707632864036799988" },
      "S-black": { sku: "92221568156777830565" },
      "S-white": { sku: "17562125634076137118" },
      "M-black": { sku: "92301054465729235954" },
      "M-white": { sku: "12493102376020385892" },
      "L-black": { sku: "10644912520444441884" },
      "L-white": { sku: "14583283973099173855" },
      "XL-black": { sku: "11642353131241531630" },
      "XL-white": { sku: "18832372022919468055" },
      "2XL-black": { sku: "99495084720378724621" },
      "2XL-white": { sku: "11331239403633141493" },
      "3XL-black": { sku: "98656832260574457309" },
      "3XL-white": { sku: "85775975853751968173" }
    }
  },
  // --- SWEATSHIRTS COLLECTION ---
  {
    id: "lunara-jellyfish-sweatshirt",
    name: "Lunara Jellyfish Sweatshirt",
    collection: "Lunara Universe",
    type: "sweatshirt",
    printify: true,
    prodigi: false,
    yoycol: false,
    pricing: {
      "S": 51.73, "M": 51.73, "L": 51.73, "XL": 51.73,
      "2XL": 56.28, "3XL": 58.72, "4XL": 63.17, "5XL": 63.62
    },
    variants: {
      "S-white": { sku: "18331652938496481169" },
      "S-black": { sku: "24631015165310317100" },
      "M-white": { sku: "13460258357394905211" },
      "M-black": { sku: "33324236992482900553" },
      "L-white": { sku: "23427790856125641861" },
      "L-black": { sku: "21657557713520318766" },
      "XL-white": { sku: "29046169501032127703" },
      "XL-black": { sku: "16012244718632757544" },
      "2XL-white": { sku: "15806208735413344528" },
      "2XL-black": { sku: "30304202691330203783" },
      "3XL-black": { sku: "76422968806654328650" },
      "3XL-white": { sku: "33473858487768400650" },
      "4XL-black": { sku: "12499244012520692396" },
      "4XL-white": { sku: "88133614565513988378" },
      "5XL-black": { sku: "86614819400947125219" },
      "5XL-white": { sku: "75543751436145232412" }
    }
  },
  {
    id: "lunara-mushroom-sweatshirt",
    name: "Lunara Mushroom Sweatshirt",
    collection: "Lunara Universe",
    type: "sweatshirt",
    printify: true,
    prodigi: false,
    yoycol: false,
    pricing: {
      "S": 51.73, "M": 51.73, "L": 51.73, "XL": 51.73,
      "2XL": 56.28, "3XL": 58.72, "4XL": 63.17, "5XL": 63.62
    },
    variants: {
      "S-white": { sku: "13674911365403138220" },
      "S-black": { sku: "73032160290020757851" },
      "M-white": { sku: "13298925301418461935" },
      "M-black": { sku: "58442742614011876354" },
      "L-white": { sku: "80152872017959639054" },
      "L-black": { sku: "26644200739954292690" },
      "XL-white": { sku: "20092949285693937527" },
      "XL-black": { sku: "21311157100559999777" },
      "2XL-white": { sku: "22751707291675983401" },
      "2XL-black": { sku: "43879862214327954237" },
      "3XL-black": { sku: "27599127514575672929" },
      "3XL-white": { sku: "19446101005744552783" },
      "4XL-black": { sku: "15963221405433188558" },
      "4XL-white": { sku: "32901253841780025680" },
      "5XL-black": { sku: "10750178932880962565" },
      "5XL-white": { sku: "21904513221265305904" }
    }
  },
  {
    id: "lunara-compass-sweatshirt",
    name: "Lunara Compass Sweatshirt",
    collection: "Lunara Universe",
    type: "sweatshirt",
    printify: true,
    prodigi: false,
    yoycol: false,
    pricing: {
      "S": 51.73, "M": 51.73, "L": 51.73, "XL": 51.73,
      "2XL": 56.28, "3XL": 58.72, "4XL": 63.17, "5XL": 63.62
    },
    variants: {
      "S-white": { sku: "96415669192076906012" },
      "S-black": { sku: "26041517872963122433" },
      "M-white": { sku: "31182465038949062694" },
      "M-black": { sku: "22343068625591034366" },
      "L-white": { sku: "27476560524769324017" },
      "L-black": { sku: "73425770746357623830" },
      "XL-white": { sku: "24301218744078327042" },
      "XL-black": { sku: "10382935906459838058" },
      "2XL-white": { sku: "25884878190291014742" },
      "2XL-black": { sku: "22008560295700193177" },
      "3XL-black": { sku: "23500946951145240514" },
      "3XL-white": { sku: "84812862975092210813" },
      "4XL-black": { sku: "16897250292303368270" },
      "4XL-white": { sku: "23143655994908822459" },
      "5XL-black": { sku: "17451567832417747818" },
      "5XL-white": { sku: "16322627370141341502" }
    }
  },
  {
    id: "lunara-butterfly-sweatshirt",
    name: "Lunara Butterfly Sweatshirt",
    collection: "Lunara Universe",
    type: "sweatshirt",
    printify: true,
    prodigi: false,
    yoycol: false,
    pricing: {
      "S": 51.73, "M": 51.73, "L": 51.73, "XL": 51.73,
      "2XL": 56.28, "3XL": 58.72, "4XL": 63.17, "5XL": 63.62
    },
    variants: {
      "S-white": { sku: "31399357233428262937" },
      "S-black": { sku: "27990956296143039157" },
      "M-white": { sku: "10374193030224711374" },
      "M-black": { sku: "45076012205370714861" },
      "L-white": { sku: "41249070267847852824" },
      "L-black": { sku: "16499418885500901359" },
      "XL-white": { sku: "21760673054981705249" },
      "XL-black": { sku: "27442951998836904422" },
      "2XL-white": { sku: "12218449220993814005" },
      "2XL-black": { sku: "15060495708123849027" },
      "3XL-black": { sku: "32292186486174501844" },
      "3XL-white": { sku: "18772248127909282798" },
      "4XL-black": { sku: "43376323761124375663" },
      "4XL-white": { sku: "13058839598535256174" },
      "5XL-black": { sku: "95013560173509217980" },
      "5XL-white": { sku: "65929825085594804582" }
    }
  },
  {
    id: "lunara-cosmic-eye-sweatshirt",
    name: "Lunara Cosmic Eye Sweatshirt",
    collection: "Lunara Universe",
    type: "sweatshirt",
    printify: true,
    prodigi: false,
    yoycol: false,
    pricing: {
      "S": 51.73, "M": 51.73, "L": 51.73, "XL": 51.73,
      "2XL": 56.28, "3XL": 58.72, "4XL": 63.17, "5XL": 63.62
    },
    variants: {
      "S-white": { sku: "15474145155561742392" },
      "S-black": { sku: "17389024618206620870" },
      "M-white": { sku: "14761209861828546480" },
      "M-black": { sku: "75047348029595802767" },
      "L-white": { sku: "66890207968512142912" },
      "L-black": { sku: "77277673283780457693" },
      "XL-white": { sku: "90008488800754301385" },
      "XL-black": { sku: "12381111603066114224" },
      "2XL-white": { sku: "32115637305453903437" },
      "2XL-black": { sku: "11259194904383930752" },
      "3XL-black": { sku: "61392030485788013696" },
      "3XL-white": { sku: "30307527919692977830" },
      "4XL-black": { sku: "95086350464230776424" },
      "4XL-white": { sku: "21706604915892270831" },
      "5XL-black": { sku: "29461106386873727696" },
      "5XL-white": { sku: "14952965388188435351" }
    }
  },
  {
    id: "lunara-energy-bloom-sweatshirt",
    name: "Lunara Energy Bloom Sweatshirt",
    collection: "Lunara Universe",
    type: "sweatshirt",
    printify: true,
    prodigi: false,
    yoycol: false,
    pricing: {
      "S": 51.73, "M": 51.73, "L": 51.73, "XL": 51.73,
      "2XL": 56.28, "3XL": 58.72, "4XL": 63.17, "5XL": 63.62
    },
    variants: {
      "S-white": { sku: "82680715048169659053" },
      "S-black": { sku: "37813780986731116562" },
      "M-white": { sku: "19443349304603337572" },
      "M-black": { sku: "24293494557733243944" },
      "L-white": { sku: "80555306484815182801" },
      "L-black": { sku: "13384751925153788645" },
      "XL-white": { sku: "68129367448226473403" },
      "XL-black": { sku: "36441012145912598371" },
      "2XL-white": { sku: "33643748138820142754" },
      "2XL-black": { sku: "12126492357582655798" },
      "3XL-black": { sku: "24206025000955082296" },
      "3XL-white": { sku: "28816081612677032232" },
      "4XL-black": { sku: "25038601112718042499" },
      "4XL-white": { sku: "24727570780437970086" },
      "5XL-black": { sku: "30162005270147218415" },
      "5XL-white": { sku: "12765612229554756941" }
    }
  },
  {
    id: "lunara-drip-smile-sweatshirt",
    name: "Lunara Drip Smile Sweatshirt",
    collection: "Lunara Universe",
    type: "sweatshirt",
    printify: true,
    prodigi: false,
    yoycol: false,
    pricing: {
      "S": 51.73, "M": 51.73, "L": 51.73, "XL": 51.73,
      "2XL": 56.28, "3XL": 58.72, "4XL": 63.17, "5XL": 63.62
    },
    variants: {
      "S-white": { sku: "18464253009236376221" },
      "S-black": { sku: "32567554154530724790" },
      "M-white": { sku: "62712067368205881124" },
      "M-black": { sku: "26359237586687951785" },
      "L-white": { sku: "17630792174957691367" },
      "L-black": { sku: "25058668526293491315" },
      "XL-white": { sku: "19186804922206578543" },
      "XL-black": { sku: "15902571110213551515" },
      "2XL-white": { sku: "25012703597802060412" },
      "2XL-black": { sku: "26639824230236389002" },
      "3XL-black": { sku: "32305427616771168025" },
      "3XL-white": { sku: "74026198037253760320" },
      "4XL-black": { sku: "10039752692465751035" },
      "4XL-white": { sku: "33757685467154447700" },
      "5XL-black": { sku: "25452902390525527691" },
      "5XL-white": { sku: "15589578905871838165" }
    }
  },
  {
    id: "lunara-plain-sweatshirt",
    name: "Plain Sweatshirt",
    collection: "Lunara Universe",
    type: "sweatshirt",
    printify: true,
    prodigi: false,
    yoycol: false,
    pricing: {
      "S": 41.22, "M": 41.22, "L": 41.22, "XL": 41.22,
      "2XL": 45.75, "3XL": 48.17, "4XL": 52.88, "5XL": 53.33
    },
    variants: {
      "S-white": { sku: "26626158553865409069" },
      "S-black": { sku: "17830768839256014851" },
      "M-white": { sku: "50731988003153405223" },
      "M-black": { sku: "20289892934577817549" },
      "L-white": { sku: "58176878437271502674" },
      "L-black": { sku: "55491167014163696305" },
      "XL-white": { sku: "16722388000313992145" },
      "XL-black": { sku: "11572738750860475940" },
      "2XL-white": { sku: "20939979495533971946" },
      "2XL-black": { sku: "21314120822172997739" },
      "3XL-black": { sku: "18745173641710462745" },
      "3XL-white": { sku: "31413485036163299147" },
      "4XL-black": { sku: "33465291605315691693" },
      "4XL-white": { sku: "11731318830413888117" },
      "5XL-black": { sku: "28061553840273171484" },
      "5XL-white": { sku: "24944924874241366348" }
    }
  },
  // --- T-SHIRTS COLLECTION ---
  {
    id: "lunara-drip-smile-tshirt",
    name: "Lunara Drip Smile T-Shirt",
    collection: "Lunara Universe",
    type: "tshirt",
    printify: true,
    images: {
      white: "images/tshirts/drip-smile-white.png",
      black: "images/tshirts/drip-smile-black.png"
    },
    pricing: { "S": 27.83, "M": 27.83, "L": 27.83, "XL": 27.83, "2XL": 27.83, "3XL": 30.88, "4XL": 30.88 },
    variants: {
      "S-white": { sku: "29719655575795381164" },
      "S-black": { sku: "25852935848773931386" },
      "M-white": { sku: "52316754513977509224" },
      "M-black": { sku: "18551160184982214855" },
      "L-white": { sku: "86560628193098714134" },
      "L-black": { sku: "86092870195477402287" },
      "XL-white": { sku: "14183275960155709509" },
      "XL-black": { sku: "30677760208562500467" },
      "2XL-white": { sku: "18222579473880651195", oos: true },
      "2XL-black": { sku: "18373096900490092635" },
      "3XL-white": { sku: "32880920940057287934" },
      "3XL-black": { sku: "22659138806563501047" },
      "4XL-white": { sku: "27841362707442162052", oos: true },
      "4XL-black": { sku: "22471221235136520597", oos: true }
    }
  },
  {
    id: "lunara-energy-bloom-tshirt",
    name: "Lunara Energy Bloom T-Shirt",
    collection: "Lunara Universe",
    type: "tshirt",
    printify: true,
    images: {
      white: "images/tshirts/energy-bloom-white.png",
      black: "images/tshirts/energy-bloom-black.png"
    },
    pricing: { "S": 27.83, "M": 27.83, "L": 27.83, "XL": 27.83, "2XL": 27.83, "3XL": 30.88, "4XL": 30.88 },
    variants: {
      "S-white": { sku: "22223449383717038040" },
      "S-black": { sku: "27633943506594050656" },
      "M-white": { sku: "37575590109205748835" },
      "M-black": { sku: "63628325875360377817" },
      "L-white": { sku: "29640023329738987131" },
      "L-black": { sku: "28009360648561687713" },
      "XL-white": { sku: "28966026650026357057" },
      "XL-black": { sku: "15875581130735196680" },
      "2XL-white": { sku: "23051845271475993962", oos: true },
      "2XL-black": { sku: "33634509928274666914" },
      "3XL-white": { sku: "13847113651209091373" },
      "3XL-black": { sku: "15728085147586074160" },
      "4XL-white": { sku: "62016702945998611435", oos: true },
      "4XL-black": { sku: "18771887954258957360", oos: true }
    }
  },
  {
    id: "lunara-cosmic-eye-tshirt",
    name: "Lunara Cosmic Eye T-Shirt",
    collection: "Lunara Universe",
    type: "tshirt",
    printify: true,
    images: {
      white: "images/tshirts/cosmic-eye-white.png",
      black: "images/tshirts/cosmic-eye-black.png"
    },
    pricing: { "S": 27.83, "M": 27.83, "L": 27.83, "XL": 27.83, "2XL": 27.83, "3XL": 30.88, "4XL": 30.88 },
    variants: {
      "S-white": { sku: "11284324430853904842" },
      "S-black": { sku: "27413917998749914909" },
      "M-white": { sku: "24131503092797027748" },
      "M-black": { sku: "17269301998753838263" },
      "L-white": { sku: "17638696106675960806" },
      "L-black": { sku: "15308855126782646179" },
      "XL-white": { sku: "13335081889941419356" },
      "XL-black": { sku: "19451453455791265515" },
      "2XL-white": { sku: "93478367746518390787", oos: true },
      "2XL-black": { sku: "31325546101839162348" },
      "3XL-white": { sku: "25441391198930854243" },
      "3XL-black": { sku: "30046711220812155539" },
      "4XL-white": { sku: "62486245686343097055", oos: true },
      "4XL-black": { sku: "10026129967271403241", oos: true }
    }
  },
  {
    id: "lunara-butterfly-tshirt",
    name: "Lunara Butterfly T-Shirt",
    collection: "Lunara Universe",
    type: "tshirt",
    printify: true,
    images: {
      white: "images/tshirts/butterfly-white.png",
      black: "images/tshirts/butterfly-black.png"
    },
    pricing: { "S": 27.83, "M": 27.83, "L": 27.83, "XL": 27.83, "2XL": 27.83, "3XL": 30.88, "4XL": 30.88 },
    variants: {
      "S-white": { sku: "51785286841295804704" },
      "S-black": { sku: "30452440845452490472" },
      "M-white": { sku: "21663356497004784705" },
      "M-black": { sku: "29121118777507983588" },
      "L-white": { sku: "60083091582755400067" },
      "L-black": { sku: "13291646211481900421" },
      "XL-white": { sku: "3037359768877132152" },
      "XL-black": { sku: "26802229116317769044" },
      "2XL-white": { sku: "15142785974651145122", oos: true },
      "2XL-black": { sku: "27584916188044441523" },
      "3XL-white": { sku: "18186098789812436813" },
      "3XL-black": { sku: "31081933570032050376" },
      "4XL-white": { sku: "20161655131828782921", oos: true },
      "4XL-black": { sku: "97080409409248952112", oos: true }
    }
  },
  {
    id: "lunara-compass-tshirt",
    name: "Lunara Compass T-Shirt",
    collection: "Lunara Universe",
    type: "tshirt",
    printify: true,
    images: {
      white: "images/tshirts/compass-white.png",
      black: "images/tshirts/compass-black.png"
    },
    pricing: { "S": 27.83, "M": 27.83, "L": 27.83, "XL": 27.83, "2XL": 27.83, "3XL": 30.88, "4XL": 30.88 },
    variants: {
      "S-white": { sku: "19886627746431602842" },
      "S-black": { sku: "25841488476484347135" },
      "M-white": { sku: "17204881356211298822" },
      "M-black": { sku: "24308797661815653125" },
      "L-white": { sku: "29121569882056901223" },
      "L-black": { sku: "17296680339117261461" },
      "XL-white": { sku: "18900938941001840799" },
      "XL-black": { sku: "26121469273895813320" },
      "2XL-white": { sku: "85076127362541278797", oos: true },
      "2XL-black": { sku: "15009944495621124913" },
      "3XL-white": { sku: "15350411342797195051" },
      "3XL-black": { sku: "23515353610018828319" },
      "4XL-white": { sku: "58574159372241371123", oos: true },
      "4XL-black": { sku: "21693229190894127189", oos: true }
    }
  },
  {
    id: "lunara-jellyfish-tshirt",
    name: "Lunara Jellyfish T-Shirt",
    collection: "Lunara Universe",
    type: "tshirt",
    printify: true,
    images: {
      white: "images/tshirts/jellyfish-white.png",
      black: "images/tshirts/jellyfish-black.png"
    },
    pricing: { "S": 27.83, "M": 27.83, "L": 27.83, "XL": 27.83, "2XL": 27.83, "3XL": 30.88, "4XL": 30.88 },
    variants: {
      "S-white": { sku: "26950914780223382864" },
      "S-black": { sku: "51069324269230523066" },
      "M-white": { sku: "17152554140523534160" },
      "M-black": { sku: "26940775204788446359" },
      "L-white": { sku: "23645533216668999281" },
      "L-black": { sku: "31669799038856770904" },
      "XL-white": { sku: "13286798142505985290" },
      "XL-black": { sku: "62558323017134266139" },
      "2XL-white": { sku: "27028038860593691715", oos: true },
      "2XL-black": { sku: "31282386501427941109" },
      "3XL-white": { sku: "32522912846651898494" },
      "3XL-black": { sku: "11242774795222426239" },
      "4XL-white": { sku: "52208983978534390407", oos: true },
      "4XL-black": { sku: "25480522136243318229", oos: true }
    }
  },
  {
    id: "lunara-mushrooms-tshirt",
    name: "Lunara Mushrooms T-Shirt",
    collection: "Lunara Universe",
    type: "tshirt",
    printify: true,
    images: {
      white: "images/tshirts/mushrooms-white.png",
      black: "images/tshirts/mushrooms-black.png"
    },
    pricing: { "S": 27.83, "M": 27.83, "L": 27.83, "XL": 27.83, "2XL": 27.83, "3XL": 30.88, "4XL": 30.88 },
    variants: {
      "S-white": { sku: "80684890803304168302" },
      "S-black": { sku: "16155588907058954702" },
      "M-white": { sku: "32410087567639762677" },
      "M-black": { sku: "32335367432741972243" },
      "L-white": { sku: "22602710947262870742" },
      "L-black": { sku: "30573791106650814568" },
      "XL-white": { sku: "28298451143813804321" },
      "XL-black": { sku: "16693707665401910461" },
      "2XL-white": { sku: "20747926282845407838", oos: true },
      "2XL-black": { sku: "20742537930292100255" },
      "3XL-white": { sku: "50825802006898611707" },
      "3XL-black": { sku: "15928390249386417081" },
      "4XL-white": { sku: "25115173507227879370", oos: true },
      "4XL-black": { sku: "20629885225715410412", oos: true }
    }
  },

  // --- LONG SLEEVE T-SHIRTS ---
  // SA customers     → OTC Printing (ZAR prices from SA_PRICING)
  // International   → Printify (USD $49.50 XS-XL / $54.50 2XL)
  {
    id: "lunara-butterfly-longsleeve",
    name: "Butterfly Long Sleeve T-Shirt",
    collection: "Lunara Universe",
    type: "longsleeve",
    printify: true,
    printful: false,
    prodigi: false,
    yoycol: false,
    colors: ["black", "white"],
    pricing: {
      "XS": 49.50, "S": 49.50, "M": 49.50, "L": 49.50, "XL": 49.50,
      "2XL": 54.50
    },
    variants: {
      "XS-black": { sku: "14565843900138959191" },
      "XS-white": { sku: "26410651627673067066" },
      "S-black":  { sku: "81584176113948857909" },
      "S-white":  { sku: "28373863970426204104" },
      "M-black":  { sku: "23943270092017147025" },
      "M-white":  { sku: "25705907267131221912" },
      "L-black":  { sku: "30789742103485919528" },
      "L-white":  { sku: "18241130225016781334" },
      "XL-black": { sku: "28332567464158279382" },
      "XL-white": { sku: "23353409748973109936" },
      "2XL-white":{ sku: "20171440562231360501" }
    }
  },
  {
    id: "lunara-compass-longsleeve",
    name: "Compass Long Sleeve T-Shirt",
    collection: "Lunara Universe",
    type: "longsleeve",
    printify: true,
    printful: false,
    prodigi: false,
    yoycol: false,
    colors: ["black", "white"],
    pricing: {
      "XS": 49.50, "S": 49.50, "M": 49.50, "L": 49.50, "XL": 49.50,
      "2XL": 54.50
    },
    variants: {
      "XS-black": { sku: "3105257932000892338"  },
      "XS-white": { sku: "29630365646563435557" },
      "S-black":  { sku: "21771220169141056438" },
      "S-white":  { sku: "29552704848172701034" },
      "M-black":  { sku: "3616259852727930422"  },
      "M-white":  { sku: "30537207119108652785" },
      "L-black":  { sku: "4176325873650855379"  },
      "L-white":  { sku: "9026700705353617080"  },
      "XL-black": { sku: "22496162783723378570" },
      "XL-white": { sku: "33280130269550608307" },
      "2XL-white":{ sku: "29472541580089519725" }
    }
  },
  {
    id: "lunara-cosmic-eye-longsleeve",
    name: "Cosmic Eye Long Sleeve T-Shirt",
    collection: "Lunara Universe",
    type: "longsleeve",
    printify: true,
    printful: false,
    prodigi: false,
    yoycol: false,
    colors: ["black", "white"],
    pricing: {
      "XS": 49.50, "S": 49.50, "M": 49.50, "L": 49.50, "XL": 49.50,
      "2XL": 54.50
    },
    variants: {
      "XS-black": { sku: "30228667861757543765" },
      "XS-white": { sku: "18872622006121012211" },
      "S-black":  { sku: "83512501154251646386" },
      "S-white":  { sku: "69827785653944413146" },
      "M-black":  { sku: "17671565403802240752" },
      "M-white":  { sku: "29328753320400494765" },
      "L-black":  { sku: "17817609076552194185" },
      "L-white":  { sku: "24976451175691314073" },
      "XL-black": { sku: "28052688190586620924" },
      "XL-white": { sku: "13337411034531563767" },
      "2XL-white":{ sku: "13146993700717900529" }
    }
  },
  {
    id: "lunara-drip-smile-longsleeve",
    name: "Drip Smile Long Sleeve T-Shirt",
    collection: "Lunara Universe",
    type: "longsleeve",
    printify: true,
    printful: false,
    prodigi: false,
    yoycol: false,
    colors: ["black", "white"],
    pricing: {
      "XS": 49.50, "S": 49.50, "M": 49.50, "L": 49.50, "XL": 49.50,
      "2XL": 54.50
    },
    variants: {
      "XS-black": { sku: "24454639172267251019" },
      "XS-white": { sku: "18384445783577218746" },
      "S-black":  { sku: "76957830229637310489" },
      "S-white":  { sku: "17127858506466993683" },
      "M-black":  { sku: "19794592023943583304" },
      "M-white":  { sku: "16913701406987381047" },
      "L-black":  { sku: "26974053077775510651" },
      "L-white":  { sku: "23969963391439807417" },
      "XL-black": { sku: "23394728484858148193" },
      "XL-white": { sku: "89404772781522808169" },
      "2XL-white":{ sku: "87284252587320622231" }
    }
  },
  {
    id: "lunara-energy-bloom-longsleeve",
    name: "Energy Bloom Long Sleeve T-Shirt",
    collection: "Lunara Universe",
    type: "longsleeve",
    printify: true,
    printful: false,
    prodigi: false,
    yoycol: false,
    colors: ["black", "white"],
    pricing: {
      "XS": 49.50, "S": 49.50, "M": 49.50, "L": 49.50, "XL": 49.50,
      "2XL": 54.50
    },
    variants: {
      "XS-black": { sku: "10136865203835994259" },
      "XS-white": { sku: "32235786470473565744" },
      "S-black":  { sku: "24661074206292532397" },
      "S-white":  { sku: "17602058477926100650" },
      "M-black":  { sku: "32000678911132172320" },
      "M-white":  { sku: "27900690267882963108" },
      "L-black":  { sku: "24890105363156421577" },
      "L-white":  { sku: "28694654922580425688" },
      "XL-black": { sku: "14182076356075359136" },
      "XL-white": { sku: "99422204397989511959" },
      "2XL-white":{ sku: "54999599047848514719" }
    }
  },
  {
    id: "lunara-jellyfish-longsleeve",
    name: "Jellyfish Long Sleeve T-Shirt",
    collection: "Lunara Universe",
    type: "longsleeve",
    printify: true,
    printful: false,
    prodigi: false,
    yoycol: false,
    colors: ["black", "white"],
    pricing: {
      "XS": 49.50, "S": 49.50, "M": 49.50, "L": 49.50, "XL": 49.50,
      "2XL": 54.50
    },
    variants: {
      "XS-black": { sku: "66290131641490892448" },
      "XS-white": { sku: "19712933345322208982" },
      "S-black":  { sku: "44046928739335443550" },
      "S-white":  { sku: "61259566729093043582" },
      "M-black":  { sku: "28775851443639598686" },
      "M-white":  { sku: "30105334568752371858" },
      "L-black":  { sku: "44413714705082201228" },
      "L-white":  { sku: "94064776703493232092" },
      "XL-black": { sku: "20008603761881466757" },
      "XL-white": { sku: "59715783342891979834" },
      "2XL-white":{ sku: "14658634095715963429" }
    }
  },
  {
    id: "lunara-mushroom-longsleeve",
    name: "Mushroom Long Sleeve T-Shirt",
    collection: "Lunara Universe",
    type: "longsleeve",
    printify: true,
    printful: false,
    prodigi: false,
    yoycol: false,
    colors: ["black", "white"],
    pricing: {
      "XS": 49.50, "S": 49.50, "M": 49.50, "L": 49.50, "XL": 49.50,
      "2XL": 54.50
    },
    variants: {
      "XS-black": { sku: "14567290856872514994" },
      "XS-white": { sku: "11851480867459002726" },
      "S-black":  { sku: "23238739909709174870" },
      "S-white":  { sku: "24066698913727411242" },
      "M-black":  { sku: "22265406401555312470" },
      "M-white":  { sku: "29494512874943019259" },
      "L-black":  { sku: "6530441793898370244"  },
      "L-white":  { sku: "25455250967645106613" },
      "XL-black": { sku: "15386825704044288522" },
      "XL-white": { sku: "3290274276655079180"  },
      "2XL-white":{ sku: "13556925967088277095" }
    }
  },
  // --- SWEATPANTS COLLECTION (white only, XS–6XL) ---
  // SA + International   → fulfilled by Printful (confirmed pricing from Printful dashboard)
  // Routing is by product type ("sweatpants") in lib/fulfillment.js — same for both regions
  {
    id: "lunara-energy-bloom-sweatpants",
    name: "Energy Bloom Sweatpants",
    collection: "Lunara Universe",
    type: "sweatpants",
    printify: true,
    printful: false,
    prodigi: false,
    yoycol: false,
    printfulId: "6a39cd8d70c186",
    colors: ["white"],
    pricing: {
      "2XS": 65.50, "XS": 65.50, "S": 65.50, "M": 65.50, "L": 65.50, "XL": 65.50,
      "2XL": 65.50, "3XL": 65.50, "4XL": 69.50, "5XL": 69.50, "6XL": 74.50
    },
    variants: {
      "2XS-white": { sku: "6b16a53f9aeb89" },
      "XS-white": { sku: "6b16a53f9aebb5" },
      "S-white": { sku: "6b16a53f9aebc2" },
      "M-white": { sku: "6b16a53f9aebe7" },
      "L-white": { sku: "6b16a53f9aebf6" },
      "XL-white": { sku: "6b16a53f9aec06" },
      "2XL-white": { sku: "6b16a53f9aec27" },
      "3XL-white": { sku: "6b16a53f9aec35" }
    }
  },
  {
    id: "lunara-plain-sweatpants",
    name: "Plain Sweatpants",
    collection: "Lunara Universe",
    type: "sweatpants",
    printify: true,
    printful: false,
    prodigi: false,
    yoycol: false,
    printfulId: "6a39ca43d9f616",
    colors: ["white"],
    pricing: {
      "2XS": 65.50, "XS": 65.50, "S": 65.50, "M": 65.50, "L": 65.50, "XL": 65.50,
      "2XL": 65.50, "3XL": 65.50, "4XL": 69.50, "5XL": 69.50, "6XL": 74.50
    },
    variants: {
      "2XS-white": { sku: "6b16ae464973a1" },
      "XS-white": { sku: "6b16ae464973c8" },
      "S-white": { sku: "6b16ae464973e6" },
      "M-white": { sku: "6b16ae464973f9" },
      "L-white": { sku: "6b16ae46497411" },
      "XL-white": { sku: "6b16ae46497424" },
      "2XL-white": { sku: "6b16ae46497431" },
      "3XL-white": { sku: "6b16ae46497444" }
    }
  },
  {
    id: "lunara-drip-smile-sweatpants",
    name: "Drip Smile Sweatpants",
    collection: "Lunara Universe",
    type: "sweatpants",
    printify: true,
    printful: false,
    prodigi: false,
    yoycol: false,
    printfulId: "6a39c9067d5643",
    colors: ["white"],
    pricing: {
      "2XS": 65.50, "XS": 65.50, "S": 65.50, "M": 65.50, "L": 65.50, "XL": 65.50,
      "2XL": 65.50, "3XL": 65.50, "4XL": 69.50, "5XL": 69.50, "6XL": 74.50
    },
    variants: {
      "2XS-white": { sku: "6b1699455a5a03" },
      "XS-white": { sku: "6b1699455a5a29" },
      "S-white": { sku: "6b1699455a5a41" },
      "M-white": { sku: "6b1699455a5a61" },
      "L-white": { sku: "6b1699455a5a71" },
      "XL-white": { sku: "6b1699455a5a89" },
      "2XL-white": { sku: "6b1699455a5aa4" },
      "3XL-white": { sku: "6b1699455a5ab3" }
    }
  },
  {
    id: "lunara-mushroom-sweatpants",
    name: "Mushroom Sweatpants",
    collection: "Lunara Universe",
    type: "sweatpants",
    printify: true,
    printful: false,
    prodigi: false,
    yoycol: false,
    printfulId: "6a39c65b1e87d9",
    colors: ["white"],
    pricing: {
      "2XS": 65.50, "XS": 65.50, "S": 65.50, "M": 65.50, "L": 65.50, "XL": 65.50,
      "2XL": 65.50, "3XL": 65.50, "4XL": 69.50, "5XL": 69.50, "6XL": 74.50
    },
    variants: {
      "2XS-white": { sku: "6b169ecd516f28" },
      "XS-white": { sku: "6b169ecd516f44" },
      "S-white": { sku: "6b169ecd516f67" },
      "M-white": { sku: "6b169ecd516f78" },
      "L-white": { sku: "6b169ecd516f88" },
      "XL-white": { sku: "6b169ecd516f98" },
      "2XL-white": { sku: "6b169ecd516fa7" },
      "3XL-white": { sku: "6b169ecd516fb9" }
    }
  },
  {
    id: "lunara-compass-sweatpants",
    name: "Compass Sweatpants",
    collection: "Lunara Universe",
    type: "sweatpants",
    printify: true,
    printful: false,
    prodigi: false,
    yoycol: false,
    printfulId: "6a39c391f41f91",
    colors: ["white"],
    pricing: {
      "2XS": 65.50, "XS": 65.50, "S": 65.50, "M": 65.50, "L": 65.50, "XL": 65.50,
      "2XL": 65.50, "3XL": 65.50, "4XL": 69.50, "5XL": 69.50, "6XL": 74.50
    },
    variants: {
      "2XS-white": { sku: "6b16a2ea022712" },
      "XS-white": { sku: "6b16a2ea022747" },
      "S-white": { sku: "6b16a2ea022754" },
      "L-white": { sku: "6b16a2ea022796" },
      "XL-white": { sku: "6b16a2ea0227a2" },
      "2XL-white": { sku: "6b16a2ea0227c8" },
      "3XL-white": { sku: "6b16a2ea0227d4" }
    }
  },
  {
    id: "lunara-butterfly-sweatpants",
    name: "Butterfly Sweatpants",
    collection: "Lunara Universe",
    type: "sweatpants",
    printify: true,
    printful: false,
    prodigi: false,
    yoycol: false,
    printfulId: "6a39bf6076fbe5",
    colors: ["white"],
    pricing: {
      "2XS": 65.50, "XS": 65.50, "S": 65.50, "M": 65.50, "L": 65.50, "XL": 65.50,
      "2XL": 65.50, "3XL": 65.50, "4XL": 69.50, "5XL": 69.50, "6XL": 74.50
    },
    variants: {
      "2XS-white": { sku: "6b16adf9d21191" },
      "XS-white": { sku: "6b16adf9d211c4" },
      "S-white": { sku: "6b16adf9d211e8" },
      "M-white": { sku: "6b16adf9d211f3" },
      "L-white": { sku: "6b16adf9d21211" },
      "XL-white": { sku: "6b16adf9d21237" },
      "2XL-white": { sku: "6b16adf9d21242" },
      "3XL-white": { sku: "6b16adf9d21253" }
    }
  },
  {
    id: "lunara-jellyfish-sweatpants",
    name: "Jellyfish Sweatpants",
    collection: "Lunara Universe",
    type: "sweatpants",
    printify: true,
    printful: false,
    prodigi: false,
    yoycol: false,
    printfulId: "6a38cd71dc9f44",
    colors: ["white"],
    pricing: {
      "2XS": 65.50, "XS": 65.50, "S": 65.50, "M": 65.50, "L": 65.50, "XL": 65.50,
      "2XL": 65.50, "3XL": 65.50, "4XL": 69.50, "5XL": 69.50, "6XL": 74.50
    },
    variants: {
      "2XS-white": { sku: "6b16a4427fd437" },
      "XS-white": { sku: "6b16a4427fd482" },
      "S-white": { sku: "6b16a4427fd4c5" },
      "M-white": { sku: "6b16a4427fd4e8" },
      "L-white": { sku: "6b16a4427fd514" },
      "XL-white": { sku: "6b16a4427fd546" },
      "2XL-white": { sku: "6b16a4427fd573" },
      "3XL-white": { sku: "6b16a4427fd5a8" }
    }
  },
  {
    id: "lunara-cosmic-eye-sweatpants",
    name: "Cosmic Eye Sweatpants",
    collection: "Lunara Universe",
    type: "sweatpants",
    printify: true,
    printful: false,
    prodigi: false,
    yoycol: false,
    printfulId: "6a38cb06256fd9",
    colors: ["white"],
    pricing: {
      "2XS": 65.50, "XS": 65.50, "S": 65.50, "M": 65.50, "L": 65.50, "XL": 65.50,
      "2XL": 65.50, "3XL": 65.50, "4XL": 69.50, "5XL": 69.50, "6XL": 74.50
    },
    variants: {
      "2XS-white": { sku: "6b16a0f7ed99a5" },
      "XS-white": { sku: "6b16a0f7ed99c1" },
      "S-white": { sku: "6b16a0f7ed99e8" },
      "M-white": { sku: "6b16a0f7ed99f5" },
      "L-white": { sku: "6b16a0f7ed9a05" },
      "XL-white": { sku: "6b16a0f7ed9a24" },
      "2XL-white": { sku: "6b16a0f7ed9a34" },
      "3XL-white": { sku: "6b16a0f7ed9a45" }
    }
  }

  ]
};


// ============================================================
//  FESTIVAL COLLECTION — Template (uncomment when ready)
// ============================================================
/*
const FESTIVAL_COLLECTION = {

  collectionName: "Festival",
  sectionId: "festival",

  zarPrices: {
    hoodie:     { black: { "S": 949.99, "M": 949.99, "L": 949.99, "XL": 949.99 }, white: { "S": 859.99, "M": 859.99, "L": 859.99, "XL": 859.99 } },
    tshirt:     { black: { "S": 549.99, "M": 549.99, "L": 549.99, "XL": 549.99 }, white: { "S": 469.99, "M": 469.99, "L": 469.99, "XL": 469.99 } },
    sweatpants: { "XS": 969.99, "S": 969.99, "M": 969.99, "L": 969.99, "XL": 969.99, "2XL": 1099.99 }
  },

  imageFolders: {
    "festival-neon-hoodie":   "festival-collection/neon-hoodie",
    "festival-sunset-tshirt": "festival-collection/sunset-tee"
  },

  noBackIds: [],

  products: [
    {
      id: "festival-neon-hoodie",
      name: "Neon Hoodie",
      collection: "Festival",
      type: "hoodie",
      printify: true, printful: false, prodigi: false, yoycol: false,
      colors: ["black", "white"],
      pricing: {
      "S": 75.50, "M": 75.50, "L": 75.50, "XL": 75.50, "2XL": 75.50,
      "3XL": 86.50, "4XL": 86.50, "5XL": 86.50
    },
      variants: {
        "S-black":  { sku: "PASTE_SKU_FROM_PRINTIFY" },
        "M-black":  { sku: "PASTE_SKU_FROM_PRINTIFY" },
        "L-black":  { sku: "PASTE_SKU_FROM_PRINTIFY" },
        "XL-black": { sku: "PASTE_SKU_FROM_PRINTIFY" },
        "S-white":  { sku: "PASTE_SKU_FROM_PRINTIFY" },
        "M-white":  { sku: "PASTE_SKU_FROM_PRINTIFY" },
        "L-white":  { sku: "PASTE_SKU_FROM_PRINTIFY" },
        "XL-white": { sku: "PASTE_SKU_FROM_PRINTIFY" }
      }
    }
    // Add more Festival products here...
  ]
};
*/


// ============================================================
//  ACTIVE COLLECTIONS — controls what shows on the website
//  Add a new collection to this array to make it go live.
//  Comment one out to hide it without deleting it.
// ============================================================
// ── COLLECTION SWITCHES: set true to open a collection to customers ──
// Copy the coming-soon flag onto every Nova product
NOVA_COLLECTION.products.forEach(p => { p.comingSoon = NOVA_COLLECTION.comingSoon; });

const OPEN_COLLECTIONS = {
  womensFashion: true,
  workwear: true,
};

const WOMENS_FASHION_COLLECTION = {
  collectionName: "Fashion",
  sectionId: "fashion-collection",
  zarPrices: {},
  imageFolders: {
    "lace-lingerie-set": "womens-fashion/lingerie-sets-01",
    "multi-lingerie-set": "womens-fashion/lingerie-sets-02",
    "multi-bra-set": "womens-fashion/lingerie-sets-03",
    "boy-short-six-pack": "womens-fashion/lingerie-sets-04",
    "satin-pyjama-set": "womens-fashion/pajama-sets-01",
    "printed-pyjama-set": "womens-fashion/pajama-sets-02",
    "chiffon-waist-cinching-dress": "womens-fashion/dresses-01",
    "paisley-jumpsuit": "womens-fashion/dresses-02",
    "boho-top-01": "womens-fashion/boho-tops-01",
    "boho-top-02": "womens-fashion/boho-tops-02",
    "boho-pants": "womens-fashion/boho-pants-01",
    "boho-skirt": "womens-fashion/boho-skirts/flowing-skirt",
    "cinched-wide-leg-shorts": "womens-fashion/boho-shorts",
    "printed-pleated-wide-leg-pants": "womens-fashion/boho-wide-leg-pants-01",
    "printed-straight-leg-pants": "womens-fashion/boho-wide-leg-pants-02",
    "dragon-graphic-wide-leg-pants": "womens-streetwear/dragon-graphic-wide-leg-pants-01",
  },
  noBackIds: [],
  products: [
    {
      id: "satin-pyjama-set",
      name: "Satin Pyjama Set",
      group: "Pyjamas",
      type: "womensfashion",
      collection: "Fashion",
      homeHidden: true,
      colors: ["black", "grey", "pink", "red", "white"],
      pricing: { "S": 285, "M": 285, "L": 285, "XL": 285, "2XL": 285, "3XL": 285 },
      variants: {
        "S-black": { sku: "TODO-S-black" },
        "S-grey": { sku: "TODO-S-grey" },
        "S-pink": { sku: "TODO-S-pink" },
        "S-red": { sku: "TODO-S-red" },
        "S-white": { sku: "TODO-S-white" },
        "M-black": { sku: "TODO-M-black" },
        "M-grey": { sku: "TODO-M-grey" },
        "M-pink": { sku: "TODO-M-pink" },
        "M-red": { sku: "TODO-M-red" },
        "M-white": { sku: "TODO-M-white" },
        "L-black": { sku: "TODO-L-black" },
        "L-grey": { sku: "TODO-L-grey" },
        "L-pink": { sku: "TODO-L-pink" },
        "L-red": { sku: "TODO-L-red" },
        "L-white": { sku: "TODO-L-white" },
        "XL-black": { sku: "TODO-XL-black" },
        "XL-grey": { sku: "TODO-XL-grey" },
        "XL-pink": { sku: "TODO-XL-pink" },
        "XL-red": { sku: "TODO-XL-red" },
        "XL-white": { sku: "TODO-XL-white" },
        "2XL-black": { sku: "TODO-2XL-black" },
        "2XL-grey": { sku: "TODO-2XL-grey" },
        "2XL-pink": { sku: "TODO-2XL-pink" },
        "2XL-red": { sku: "TODO-2XL-red" },
        "2XL-white": { sku: "TODO-2XL-white" },
        "3XL-black": { sku: "TODO-3XL-black" },
        "3XL-grey": { sku: "TODO-3XL-grey" },
        "3XL-pink": { sku: "TODO-3XL-pink" },
        "3XL-red": { sku: "TODO-3XL-red" },
        "3XL-white": { sku: "TODO-3XL-white" }
      },
    },
    {
      id: "printed-pyjama-set",
      name: "Printed Pyjama Set",
      group: "Pyjamas",
      type: "womensfashion",
      collection: "Fashion",
      homeHidden: true,
      colors: ["mint-green"],
      pricing: { "S": 590, "M": 590, "L": 590, "XL": 590, "2XL": 590, "3XL": 590 },
      variants: {
        "S-mint-green": { sku: "TODO-S-mint-green" },
        "M-mint-green": { sku: "TODO-M-mint-green" },
        "L-mint-green": { sku: "TODO-L-mint-green" },
        "XL-mint-green": { sku: "TODO-XL-mint-green" },
        "2XL-mint-green": { sku: "TODO-2XL-mint-green" },
        "3XL-mint-green": { sku: "TODO-3XL-mint-green" }
      },
    },
    {
      id: "chiffon-waist-cinching-dress",
      name: "Chiffon Waist-Cinching Dress",
      group: "Dresses & Jumpsuits",
      type: "womensfashion",
      collection: "Fashion",
      homeHidden: true,
      colors: ["blue", "pink"],
      pricing: { "S": 610, "M": 610, "L": 610, "XL": 610, "2XL": 610, "3XL": 610 },
      variants: {
        "S-blue": { sku: "TODO-S-blue" },
        "S-pink": { sku: "TODO-S-pink" },
        "M-blue": { sku: "TODO-M-blue" },
        "M-pink": { sku: "TODO-M-pink" },
        "L-blue": { sku: "TODO-L-blue" },
        "L-pink": { sku: "TODO-L-pink" },
        "XL-blue": { sku: "TODO-XL-blue" },
        "XL-pink": { sku: "TODO-XL-pink" },
        "2XL-blue": { sku: "TODO-2XL-blue" },
        "2XL-pink": { sku: "TODO-2XL-pink" },
        "3XL-blue": { sku: "TODO-3XL-blue" },
        "3XL-pink": { sku: "TODO-3XL-pink" }
      },
    },
    {
      id: "paisley-jumpsuit",
      name: "Paisley Jumpsuit",
      group: "Dresses & Jumpsuits",
      type: "womensfashion",
      collection: "Fashion",
      homeHidden: true,
      colors: ["blue", "pink"],
      pricing: { "S": 505, "M": 505, "L": 505, "XL": 505, "2XL": 505, "3XL": 505 },
      variants: {
        "S-blue": { sku: "TODO-S-blue" },
        "S-pink": { sku: "TODO-S-pink" },
        "M-blue": { sku: "TODO-M-blue" },
        "M-pink": { sku: "TODO-M-pink" },
        "L-blue": { sku: "TODO-L-blue" },
        "L-pink": { sku: "TODO-L-pink" },
        "XL-blue": { sku: "TODO-XL-blue" },
        "XL-pink": { sku: "TODO-XL-pink" },
        "2XL-blue": { sku: "TODO-2XL-blue" },
        "2XL-pink": { sku: "TODO-2XL-pink" },
        "3XL-blue": { sku: "TODO-3XL-blue" },
        "3XL-pink": { sku: "TODO-3XL-pink" }
      },
    },
    {
      id: "boho-top-01",
      name: "Boho Top 01",
      group: "Tops",
      type: "womensfashion",
      collection: "Fashion",
      homeHidden: true,
      noColour: true,
      colors: ["default"],
      pricing: { "S": 245, "M": 245, "L": 245, "XL": 245, "2XL": 245, "3XL": 245 },
      variants: {
        "S-default": { sku: "TODO-S-default" },
        "M-default": { sku: "TODO-M-default" },
        "L-default": { sku: "TODO-L-default" },
        "XL-default": { sku: "TODO-XL-default" },
        "2XL-default": { sku: "TODO-2XL-default" },
        "3XL-default": { sku: "TODO-3XL-default" }
      },
    },
    {
      id: "boho-top-02",
      name: "Boho Top 02",
      group: "Tops",
      type: "womensfashion",
      collection: "Fashion",
      homeHidden: true,
      colors: ["blue", "white"],
      pricing: { "S": 310, "M": 310, "L": 310, "XL": 310, "2XL": 310, "3XL": 310 },
      variants: {
        "S-blue": { sku: "TODO-S-blue" },
        "S-white": { sku: "TODO-S-white" },
        "M-blue": { sku: "TODO-M-blue" },
        "M-white": { sku: "TODO-M-white" },
        "L-blue": { sku: "TODO-L-blue" },
        "L-white": { sku: "TODO-L-white" },
        "XL-blue": { sku: "TODO-XL-blue" },
        "XL-white": { sku: "TODO-XL-white" },
        "2XL-blue": { sku: "TODO-2XL-blue" },
        "2XL-white": { sku: "TODO-2XL-white" },
        "3XL-blue": { sku: "TODO-3XL-blue" },
        "3XL-white": { sku: "TODO-3XL-white" }
      },
    },
    {
      id: "boho-pants",
      name: "Boho Pants",
      group: "Pants",
      type: "womensfashion",
      collection: "Fashion",
      homeHidden: true,
      noColour: true,
      colors: ["default"],
      pricing: { "S": 450, "M": 450, "L": 450, "XL": 450, "2XL": 450, "3XL": 450 },
      variants: {
        "S-default": { sku: "TODO-S-default" },
        "M-default": { sku: "TODO-M-default" },
        "L-default": { sku: "TODO-L-default" },
        "XL-default": { sku: "TODO-XL-default" },
        "2XL-default": { sku: "TODO-2XL-default" },
        "3XL-default": { sku: "TODO-3XL-default" }
      },
    },
    {
      id: "boho-skirt",
      name: "Boho Skirt",
      group: "Skirts",
      type: "womensfashion",
      collection: "Fashion",
      homeHidden: true,
      noColour: true,
      colors: ["default"],
      pricing: { "S": 450, "M": 450, "L": 450, "XL": 450, "2XL": 450, "3XL": 450 },
      variants: {
        "S-default": { sku: "TODO-S-default" },
        "M-default": { sku: "TODO-M-default" },
        "L-default": { sku: "TODO-L-default" },
        "XL-default": { sku: "TODO-XL-default" },
        "2XL-default": { sku: "TODO-2XL-default" },
        "3XL-default": { sku: "TODO-3XL-default" }
      },
    },
    {
      id: "cinched-wide-leg-shorts",
      name: "Cinched Wide-Leg Shorts",
      group: "Shorts",
      type: "womensfashion",
      collection: "Fashion",
      homeHidden: true,
      noColour: true,
      colors: ["default"],
      pricing: { "S": 375, "M": 375, "L": 375, "XL": 375, "2XL": 375, "3XL": 375 },
      variants: {
        "S-default": { sku: "TODO-S-default" },
        "M-default": { sku: "TODO-M-default" },
        "L-default": { sku: "TODO-L-default" },
        "XL-default": { sku: "TODO-XL-default" },
        "2XL-default": { sku: "TODO-2XL-default" },
        "3XL-default": { sku: "TODO-3XL-default" }
      },
    },
    {
      id: "printed-pleated-wide-leg-pants",
      name: "Printed Pleated Wide-Leg Pants",
      group: "Pants",
      type: "womensfashion",
      collection: "Fashion",
      homeHidden: true,
      noColour: true,
      colors: ["default"],
      pricing: { "S": 420, "M": 420, "L": 420, "XL": 420, "2XL": 420, "3XL": 420 },
      variants: {
        "S-default": { sku: "TODO-S-default" },
        "M-default": { sku: "TODO-M-default" },
        "L-default": { sku: "TODO-L-default" },
        "XL-default": { sku: "TODO-XL-default" },
        "2XL-default": { sku: "TODO-2XL-default" },
        "3XL-default": { sku: "TODO-3XL-default" }
      },
    },
    {
      id: "printed-straight-leg-pants",
      name: "Printed Straight-Leg Pants",
      group: "Pants",
      type: "womensfashion",
      collection: "Fashion",
      homeHidden: true,
      noColour: true,
      colors: ["default"],
      pricing: { "S": 670, "M": 670, "L": 670, "XL": 670, "2XL": 670, "3XL": 670 },
      variants: {
        "S-default": { sku: "TODO-S-default" },
        "M-default": { sku: "TODO-M-default" },
        "L-default": { sku: "TODO-L-default" },
        "XL-default": { sku: "TODO-XL-default" },
        "2XL-default": { sku: "TODO-2XL-default" },
        "3XL-default": { sku: "TODO-3XL-default" }
      },
    },
    {
      id: "dragon-graphic-wide-leg-pants",
      name: "Dragon Graphic Wide-Leg Pants",
      group: "Pants",
      type: "womensfashion",
      collection: "Fashion",
      homeHidden: true,
      noColour: true,
      colors: ["default"],
      pricing: { "S": 670, "M": 670, "L": 670, "XL": 670, "2XL": 670, "3XL": 670 },
      variants: {
        "S-default": { sku: "TODO-S-default" },
        "M-default": { sku: "TODO-M-default" },
        "L-default": { sku: "TODO-L-default" },
        "XL-default": { sku: "TODO-XL-default" },
        "2XL-default": { sku: "TODO-2XL-default" },
        "3XL-default": { sku: "TODO-3XL-default" }
      },
    },
    {
      id: "lace-lingerie-set",
      name: "Lace Lingerie Set",
      group: "Lingerie",
      type: "womensfashion",
      collection: "Fashion",
      homeHidden: true,
      colors: ["burgundy", "green", "purple"],
      pricing: { "S": 275, "M": 275, "L": 275, "XL": 275, "2XL": 275, "3XL": 275 },
      variants: {
        "S-burgundy": { sku: "TODO-S-burgundy" },
        "S-green": { sku: "TODO-S-green" },
        "S-purple": { sku: "TODO-S-purple" },
        "M-burgundy": { sku: "TODO-M-burgundy" },
        "M-green": { sku: "TODO-M-green" },
        "M-purple": { sku: "TODO-M-purple" },
        "L-burgundy": { sku: "TODO-L-burgundy" },
        "L-green": { sku: "TODO-L-green" },
        "L-purple": { sku: "TODO-L-purple" },
        "XL-burgundy": { sku: "TODO-XL-burgundy" },
        "XL-green": { sku: "TODO-XL-green" },
        "XL-purple": { sku: "TODO-XL-purple" },
        "2XL-burgundy": { sku: "TODO-2XL-burgundy" },
        "2XL-green": { sku: "TODO-2XL-green" },
        "2XL-purple": { sku: "TODO-2XL-purple" },
        "3XL-burgundy": { sku: "TODO-3XL-burgundy" },
        "3XL-green": { sku: "TODO-3XL-green" },
        "3XL-purple": { sku: "TODO-3XL-purple" }
      },
    },
    {
      id: "multi-lingerie-set",
      name: "Multi Lingerie Set",
      group: "Lingerie",
      type: "womensfashion",
      collection: "Fashion",
      homeHidden: true,
      colors: ["multi"],
      pricing: { "S": 345, "M": 345, "L": 345, "XL": 345, "2XL": 345, "3XL": 345 },
      variants: {
        "S-multi": { sku: "TODO-S-multi" },
        "M-multi": { sku: "TODO-M-multi" },
        "L-multi": { sku: "TODO-L-multi" },
        "XL-multi": { sku: "TODO-XL-multi" },
        "2XL-multi": { sku: "TODO-2XL-multi" },
        "3XL-multi": { sku: "TODO-3XL-multi" }
      },
    },
    {
      id: "multi-bra-set",
      name: "Multi Bra Set",
      group: "Lingerie",
      type: "womensfashion",
      collection: "Fashion",
      homeHidden: true,
      noColour: true,
      frontFile: "multi-bra.png",
      colors: ["default"],
      pricing: { "S": 650, "M": 650, "L": 650, "XL": 650, "2XL": 650, "3XL": 650 },
      variants: {
        "S-default": { sku: "TODO-S-default" },
        "M-default": { sku: "TODO-M-default" },
        "L-default": { sku: "TODO-L-default" },
        "XL-default": { sku: "TODO-XL-default" },
        "2XL-default": { sku: "TODO-2XL-default" },
        "3XL-default": { sku: "TODO-3XL-default" }
      },
    },
    {
      id: "boy-short-six-pack",
      name: "Boy Short Six Pack",
      group: "Lingerie",
      type: "womensfashion",
      collection: "Fashion",
      homeHidden: true,
      noColour: true,
      colors: ["default"],
      pricing: { "S": 400, "M": 400, "L": 400, "XL": 400, "2XL": 400, "3XL": 400 },
      variants: {
        "S-default": { sku: "TODO-S-default" },
        "M-default": { sku: "TODO-M-default" },
        "L-default": { sku: "TODO-L-default" },
        "XL-default": { sku: "TODO-XL-default" },
        "2XL-default": { sku: "TODO-2XL-default" },
        "3XL-default": { sku: "TODO-3XL-default" }
      },
    },
  ],
};

const WORKWEAR_COLLECTION = {
  collectionName: "Workwear",
  sectionId: "workwear-section",
  zarPrices: {},
  imageFolders: {
    "workwear-convertible-cargo-pants": "workwear/convertible-cargo-pants",
    "workwear-shirt": "workwear/shirts",
    "workwear-cargo-pants": "workwear/cargo-pants",
  },
  noBackIds: [],
  products: [
    {
      id: "workwear-cargo-pants",
      name: "Workwear Cargo Pants",
      group: "Pants",
      type: "workwear",
      collection: "Workwear",
      homeHidden: true,
      colors: ["black", "fern-green", "grey", "khaki"],
      pricing: { "S": 850, "M": 850, "L": 850, "XL": 850, "2XL": 850, "3XL": 850 },
      variants: {
        "S-black": { sku: "TODO-S-black" },
        "S-fern-green": { sku: "TODO-S-fern-green" },
        "S-grey": { sku: "TODO-S-grey" },
        "S-khaki": { sku: "TODO-S-khaki" },
        "M-black": { sku: "TODO-M-black" },
        "M-fern-green": { sku: "TODO-M-fern-green" },
        "M-grey": { sku: "TODO-M-grey" },
        "M-khaki": { sku: "TODO-M-khaki" },
        "L-black": { sku: "TODO-L-black" },
        "L-fern-green": { sku: "TODO-L-fern-green" },
        "L-grey": { sku: "TODO-L-grey" },
        "L-khaki": { sku: "TODO-L-khaki" },
        "XL-black": { sku: "TODO-XL-black" },
        "XL-fern-green": { sku: "TODO-XL-fern-green" },
        "XL-grey": { sku: "TODO-XL-grey" },
        "XL-khaki": { sku: "TODO-XL-khaki" },
        "2XL-black": { sku: "TODO-2XL-black" },
        "2XL-fern-green": { sku: "TODO-2XL-fern-green" },
        "2XL-grey": { sku: "TODO-2XL-grey" },
        "2XL-khaki": { sku: "TODO-2XL-khaki" },
        "3XL-black": { sku: "TODO-3XL-black" },
        "3XL-fern-green": { sku: "TODO-3XL-fern-green" },
        "3XL-grey": { sku: "TODO-3XL-grey" },
        "3XL-khaki": { sku: "TODO-3XL-khaki" }
      },
    },
    {
      id: "workwear-convertible-cargo-pants",
      name: "Convertible Cargo Pants",
      type: "workwear",
      collection: "Workwear",
      homeHidden: true,
      group: "Pants",
      colors: ["black", "fern-green", "grey", "khaki"],
      pricing: { "S": 645, "M": 645, "L": 645, "XL": 645, "2XL": 645, "3XL": 645 },
      variants: {
        "S-black": { sku: "TODO-S-black" },
        "S-fern-green": { sku: "TODO-S-fern-green" },
        "S-grey": { sku: "TODO-S-grey" },
        "S-khaki": { sku: "TODO-S-khaki" },
        "M-black": { sku: "TODO-M-black" },
        "M-fern-green": { sku: "TODO-M-fern-green" },
        "M-grey": { sku: "TODO-M-grey" },
        "M-khaki": { sku: "TODO-M-khaki" },
        "L-black": { sku: "TODO-L-black" },
        "L-fern-green": { sku: "TODO-L-fern-green" },
        "L-grey": { sku: "TODO-L-grey" },
        "L-khaki": { sku: "TODO-L-khaki" },
        "XL-black": { sku: "TODO-XL-black" },
        "XL-fern-green": { sku: "TODO-XL-fern-green" },
        "XL-grey": { sku: "TODO-XL-grey" },
        "XL-khaki": { sku: "TODO-XL-khaki" },
        "2XL-black": { sku: "TODO-2XL-black" },
        "2XL-fern-green": { sku: "TODO-2XL-fern-green" },
        "2XL-grey": { sku: "TODO-2XL-grey" },
        "2XL-khaki": { sku: "TODO-2XL-khaki" },
        "3XL-black": { sku: "TODO-3XL-black" },
        "3XL-fern-green": { sku: "TODO-3XL-fern-green" },
        "3XL-grey": { sku: "TODO-3XL-grey" },
        "3XL-khaki": { sku: "TODO-3XL-khaki" }
      },
    },
    {
      id: "workwear-shirt",
      name: "Workwear Shirt",
      type: "workwear",
      collection: "Workwear",
      homeHidden: true,
      group: "Shirts",
      colors: ["black", "fern-green", "grey", "khaki"],
      pricing: { "S": 640, "M": 640, "L": 640, "XL": 640, "2XL": 640, "3XL": 640 },
      variants: {
        "S-black": { sku: "TODO-S-black" },
        "S-fern-green": { sku: "TODO-S-fern-green" },
        "S-grey": { sku: "TODO-S-grey" },
        "S-khaki": { sku: "TODO-S-khaki" },
        "M-black": { sku: "TODO-M-black" },
        "M-fern-green": { sku: "TODO-M-fern-green" },
        "M-grey": { sku: "TODO-M-grey" },
        "M-khaki": { sku: "TODO-M-khaki" },
        "L-black": { sku: "TODO-L-black" },
        "L-fern-green": { sku: "TODO-L-fern-green" },
        "L-grey": { sku: "TODO-L-grey" },
        "L-khaki": { sku: "TODO-L-khaki" },
        "XL-black": { sku: "TODO-XL-black" },
        "XL-fern-green": { sku: "TODO-XL-fern-green" },
        "XL-grey": { sku: "TODO-XL-grey" },
        "XL-khaki": { sku: "TODO-XL-khaki" },
        "2XL-black": { sku: "TODO-2XL-black" },
        "2XL-fern-green": { sku: "TODO-2XL-fern-green" },
        "2XL-grey": { sku: "TODO-2XL-grey" },
        "2XL-khaki": { sku: "TODO-2XL-khaki" },
        "3XL-black": { sku: "TODO-3XL-black" },
        "3XL-fern-green": { sku: "TODO-3XL-fern-green" },
        "3XL-grey": { sku: "TODO-3XL-grey" },
        "3XL-khaki": { sku: "TODO-3XL-khaki" }
      },
    },
    {
      id: "workwear-multi-blue-shirt",
      name: "Multi Blue Shirt",
      type: "workwear",
      collection: "Workwear",
      homeHidden: true,
      group: "Shirts",
      noColour: true,
      noBack: true,
      frontFile: "multi-blue.png",
      colors: ["default"],
      pricing: { "S": 640, "M": 640, "L": 640, "XL": 640, "2XL": 640, "3XL": 640 },
      variants: {
        "S-default": { sku: "TODO-S-multi-blue" },
        "M-default": { sku: "TODO-M-multi-blue" },
        "L-default": { sku: "TODO-L-multi-blue" },
        "XL-default": { sku: "TODO-XL-multi-blue" },
        "2XL-default": { sku: "TODO-2XL-multi-blue" },
        "3XL-default": { sku: "TODO-3XL-multi-blue" }
      },
    },
    {
      id: "workwear-multi-grey-shirt",
      name: "Multi Grey Shirt",
      type: "workwear",
      collection: "Workwear",
      homeHidden: true,
      group: "Shirts",
      noColour: true,
      noBack: true,
      frontFile: "multi-grey.png",
      colors: ["default"],
      pricing: { "S": 640, "M": 640, "L": 640, "XL": 640, "2XL": 640, "3XL": 640 },
      variants: {
        "S-default": { sku: "TODO-S-multi-grey" },
        "M-default": { sku: "TODO-M-multi-grey" },
        "L-default": { sku: "TODO-L-multi-grey" },
        "XL-default": { sku: "TODO-XL-multi-grey" },
        "2XL-default": { sku: "TODO-2XL-multi-grey" },
        "3XL-default": { sku: "TODO-3XL-multi-grey" }
      },
    },
    {
      id: "workwear-multi-red-shirt",
      name: "Multi Red Shirt",
      type: "workwear",
      collection: "Workwear",
      homeHidden: true,
      group: "Shirts",
      noColour: true,
      noBack: true,
      frontFile: "multi-red.png",
      colors: ["default"],
      pricing: { "S": 640, "M": 640, "L": 640, "XL": 640, "2XL": 640, "3XL": 640 },
      variants: {
        "S-default": { sku: "TODO-S-multi-red" },
        "M-default": { sku: "TODO-M-multi-red" },
        "L-default": { sku: "TODO-L-multi-red" },
        "XL-default": { sku: "TODO-XL-multi-red" },
        "2XL-default": { sku: "TODO-2XL-multi-red" },
        "3XL-default": { sku: "TODO-3XL-multi-red" }
      },
    },
  ],
};

const LUNARA_COLLECTIONS = [
  NOVA_COLLECTION,
  ...(OPEN_COLLECTIONS.womensFashion ? [WOMENS_FASHION_COLLECTION] : []),
  ...(OPEN_COLLECTIONS.workwear ? [WORKWEAR_COLLECTION] : []),
];
