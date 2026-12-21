/* STYLE BUDDY — Complete Mock Fashion Data & Custom Neubrutalist SVG Library */

export const LOOK_PHOTOS = {
  ivory: "assets/hero-editorial.jpg",
  quiet: "assets/look-quiet-luxury.jpg",
  street: "assets/look-streetwear.jpg",
  evening: "assets/look-evening.jpg",
  weekend: "assets/look-weekend.jpg",
  capsule: "assets/guide-capsule.jpg"
};

export const OUTFIT_OPTIONS = {
  gender: ["Male", "Female", "Unisex"],
  occasion: ["Casual", "College", "Office", "Party", "Wedding", "Date Night", "Travel"],
  season: ["Summer", "Winter", "Monsoon", "Spring"],
  aesthetic: ["Streetwear", "Minimalist", "Old Money", "Y2K", "Formal", "Vintage", "Bohemian", "Sporty"],
  clothingType: ["Western", "Traditional", "Indo-Western", "No Preference"],
  colorPref: ["Bright", "Neutral", "Pastel", "Dark", "No Preference"]
};

export const PALETTES_BY_PREF = {
  Bright: [
    { primary: "#FF4FA3", primaryName: "Hot Pink", secondary: "#FFE600", secondaryName: "Electric Yellow", accent: "#111111", accentName: "Jet Black" },
    { primary: "#57C7FF", primaryName: "Sky Blue", secondary: "#B8FF4A", secondaryName: "Lime Pop", accent: "#FFFFFF", accentName: "Crisp White" },
    { primary: "#FF7A45", primaryName: "Tangerine", secondary: "#1D4ED8", secondaryName: "Cobalt Blue", accent: "#FFFDF5", accentName: "Cream" }
  ],
  Neutral: [
    { primary: "#1A1A1A", primaryName: "Charcoal", secondary: "#D9C3A3", secondaryName: "Warm Beige", accent: "#FFFFFF", accentName: "Ivory" },
    { primary: "#6E5849", primaryName: "Espresso", secondary: "#F7F3EA", secondaryName: "Cream", accent: "#C19A6B", accentName: "Camel" },
    { primary: "#8B8D91", primaryName: "Stone Grey", secondary: "#111111", secondaryName: "Obsidian", accent: "#E5E0D8", accentName: "Oatmeal" }
  ],
  Pastel: [
    { primary: "#C9A7FF", primaryName: "Lavender", secondary: "#FFF8DC", secondaryName: "Butter Cream", accent: "#A8E6CF", accentName: "Mint" },
    { primary: "#FFB7CE", primaryName: "Blush Pink", secondary: "#B8E1FF", secondaryName: "Baby Blue", accent: "#FFFFFF", accentName: "White" },
    { primary: "#D8F3DC", primaryName: "Soft Sage", secondary: "#FDE2E4", secondaryName: "Peach Mist", accent: "#5E548E", accentName: "Dusty Plum" }
  ],
  Dark: [
    { primary: "#111111", primaryName: "Jet Black", secondary: "#6D1B30", secondaryName: "Burgundy", accent: "#D4AF37", accentName: "Antique Gold" },
    { primary: "#16262E", primaryName: "Midnight Teal", secondary: "#2E2E30", secondaryName: "Graphite", accent: "#127A54", accentName: "Emerald" },
    { primary: "#1D3557", primaryName: "Cobalt Navy", secondary: "#3F2A22", secondaryName: "Dark Cocoa", accent: "#E5E7EB", accentName: "Silver" }
  ]
};

export const OUTFITS = [
  // Streetwear
  {
    id: "out-sw-1",
    title: "Concrete Boxy Fit",
    genders: ["Male", "Female", "Unisex"],
    occasions: ["Casual", "College", "Travel", "Party"],
    seasons: ["Spring", "Winter", "Monsoon"],
    aesthetic: "Streetwear",
    type: "Western",
    photo: "street",
    topwear: "Cropped charcoal wool bomber layered over a heavyweight white boxy tee",
    bottomwear: "Relaxed wide-leg washed slate denim with slight ankle stack",
    footwear: "Clean off-white leather low-top court sneakers",
    description: "An ultra-wearable urban uniform built around cropped waist volume and heavy cotton structure.",
    why: "A boxy upper layer keeps your shoulders sharp while wide denim adds effortless movement from lectures to late-night hangs.",
    tips: ["Leave the bomber unzipped to reveal the crisp white tee hem.", "Add chunky silver rings or a square watch to elevate the clean cuff line."],
    bestColorMood: "Dark"
  },
  {
    id: "out-sw-2",
    title: "Neon Cargo Pulse",
    genders: ["Male", "Female", "Unisex"],
    occasions: ["Casual", "College", "Party", "Travel"],
    seasons: ["Summer", "Spring", "Monsoon"],
    aesthetic: "Streetwear",
    type: "Western",
    photo: "street",
    topwear: "Oversized graphic drop-shoulder tee half-tucked in front",
    bottomwear: "Parachute nylon cargo trousers with toggle ankle cuffs",
    footwear: "Chunky retro trail runners with contrast pop sole",
    description: "Playful street energy pairing breathable nylon drape with statement sneaker proportions.",
    why: "Toggle cuffs stop parachute trousers from overwhelming your shoes while the relaxed tee nails off-duty attitude.",
    tips: ["Cinch the right ankle slightly higher to spotlight your sneaker collar.", "Balance bright accents with one grounding black cap or crossbody."],
    bestColorMood: "Bright"
  },

  // Minimalist
  {
    id: "out-min-1",
    title: "Quiet Studio Column",
    genders: ["Male", "Female", "Unisex"],
    occasions: ["Office", "Casual", "Date Night", "College"],
    seasons: ["Spring", "Summer", "Monsoon"],
    aesthetic: "Minimalist",
    type: "Western",
    photo: "quiet",
    topwear: "Architectural crisp poplin button-down with hidden placket",
    bottomwear: "Fluid straight-leg bone-white tailored trousers",
    footwear: "Sleek minimalist matte-black leather loafers",
    description: "Clean monochrome restraint engineered for maximum polish with zero visual noise.",
    why: "Tonal light layers lengthen the silhouette effortlessly, letting crisp tailoring and leather textures speak loudly.",
    tips: ["Turn shirt cuffs back once cleanly right below the elbow.", "Pick one sculptural gold or steel piece—skip busy layering."],
    bestColorMood: "Neutral"
  },
  {
    id: "out-min-2",
    title: "Soft Slate Uniform",
    genders: ["Male", "Female", "Unisex"],
    occasions: ["Office", "Travel", "Date Night", "Casual"],
    seasons: ["Winter", "Spring", "Monsoon"],
    aesthetic: "Minimalist",
    type: "Western",
    photo: "capsule",
    topwear: "Fine-gauge merino crewneck knit tucked smoothly at waist",
    bottomwear: "High-waisted pleated charcoal wool-blend trousers",
    footwear: "Minimal almond-toe leather derbies or sleek flats",
    description: "Gallery-ready tonal dressing built around luxurious knit drape and razor pleats.",
    why: "A monochrome grey-to-charcoal gradient instantly signals deliberate taste without relying on logos or loud prints.",
    tips: ["Match your belt leather strictly to your shoe tone for crisp harmony.", "Add angular sunglasses to sharpen the soft knit texture."],
    bestColorMood: "Neutral"
  },

  // Old Money
  {
    id: "out-om-1",
    title: "Riviera Cashmere Edit",
    genders: ["Male", "Female", "Unisex"],
    occasions: ["Office", "Date Night", "Casual", "Travel"],
    seasons: ["Spring", "Winter"],
    aesthetic: "Old Money",
    type: "Western",
    photo: "ivory",
    topwear: "Ivory wool overcoat layered over fine charcoal turtleneck or cable-knit",
    bottomwear: "Cream double-pleated wide trousers with pressed front crease",
    footwear: "Espresso brown leather penny loafers",
    description: "Timeless heritage tailoring steeped in creamy neutrals and impeccable drape.",
    why: "Warm ivory paired with dark espresso creates quiet authority and rich contrast that photographs like an editorial spread.",
    tips: ["Drape a sweater loosely over the shoulders for effortless country-club polish.", "Keep jewelry classic: slim watch, small gold hoops, or signet ring."],
    bestColorMood: "Neutral"
  },
  {
    id: "out-om-2",
    title: "Hamptons Linen Classic",
    genders: ["Male", "Female", "Unisex"],
    occasions: ["Casual", "Date Night", "Travel", "College"],
    seasons: ["Summer", "Spring"],
    aesthetic: "Old Money",
    type: "Western",
    photo: "weekend",
    topwear: "Relaxed striped oxford shirt layered beneath a pale knit vest",
    bottomwear: "Tailored sand-beige linen chinos with clean cuff",
    footwear: "Suede Belgian loafers or crisp canvas deck shoes",
    description: "Breezy heirloom elegance designed for sunny cafés, coastal weekends, and brunch dates.",
    why: "Breathable natural fibers hold crisp structure in warm weather while sand + pale blue always reads refined.",
    tips: ["Leave the top two collar buttons undone for relaxed poise.", "Tote a structured tan canvas or suede bag instead of a backpack."],
    bestColorMood: "Pastel"
  },

  // Y2K
  {
    id: "out-y2k-1",
    title: "Cyber Pop Throwback",
    genders: ["Female", "Unisex"],
    occasions: ["Party", "College", "Casual", "Date Night"],
    seasons: ["Spring", "Summer", "Monsoon"],
    aesthetic: "Y2K",
    type: "Western",
    photo: "street",
    topwear: "Fitted metallic-trimmed cropped zip jacket over a crisp white baby tee",
    bottomwear: "Baggy low-rise cargo denim with subtle contrast stitching",
    footwear: "Chunky platform white sneakers or square-toe boots",
    description: "Early-2000s pop-star confidence remixed with crisp modern proportions.",
    why: "Tight cropped tops paired with oversized baggy denim deliver the signature nostalgic hourglass silhouette.",
    tips: ["Finish with angular tinted acetate sunglasses and layered silver rings.", "A sleek high ponytail or claw clip nails the throwback energy."],
    bestColorMood: "Bright"
  },
  {
    id: "out-y2k-2",
    title: "Silver Track Remix",
    genders: ["Male", "Female", "Unisex"],
    occasions: ["Party", "College", "Casual", "Travel"],
    seasons: ["Summer", "Spring", "Winter"],
    aesthetic: "Y2K",
    type: "Western",
    photo: "evening",
    topwear: "Boxy glossy shell windbreaker over ribbed charcoal tank",
    bottomwear: "Wide-cut nylon parachute pants with metallic toggle details",
    footwear: "Chunky silver-and-white Y2K mesh runners",
    description: "Futuristic club-meets-campus styling loaded with playful shine and street volume.",
    why: "Mixing matte ribbed cotton beneath slick tech nylon creates instant depth even inside a tight color palette.",
    tips: ["Let chunky sneaker tongues sit cleanly beneath the gathered cuff.", "Pair with wrap-around shades for pure music-video attitude."],
    bestColorMood: "Pastel"
  },

  // Formal
  {
    id: "out-fm-1",
    title: "Sharp Gallery Tailoring",
    genders: ["Male", "Female", "Unisex"],
    occasions: ["Office", "Date Night", "Party", "Wedding"],
    seasons: ["Winter", "Spring", "Monsoon"],
    aesthetic: "Formal",
    type: "Western",
    photo: "ivory",
    topwear: "Structured single-breasted blazer over a sleek fine-gauge turtleneck",
    bottomwear: "High-rise tailored wool trousers with crisp center break",
    footwear: "Polished black or espresso leather penny loafers",
    description: "Decisive modern tailoring softened with tactile knitwear instead of stiff shirting.",
    why: "Clean shoulder geometry frames your posture immediately while fluid trousers elongate without stiffness.",
    tips: ["Button only the top blazer fastening when standing.", "Swap in a bold pocket square or sculptural brooch for evening events."],
    bestColorMood: "Neutral"
  },
  {
    id: "out-fm-2",
    title: "Midnight Column Edit",
    genders: ["Female", "Unisex"],
    occasions: ["Party", "Date Night", "Wedding", "Office"],
    seasons: ["Winter", "Spring", "Summer"],
    aesthetic: "Formal",
    type: "Western",
    photo: "evening",
    topwear: "Tailored draped black bodice or structured asymmetric top",
    bottomwear: "Floor-skimming wide-leg tailored crepe trousers",
    footwear: "Minimalist metallic heels or pointed ankle-strap flats",
    description: "Restrained architectural glamour that commands candlelit rooms without heavy sparkle.",
    why: "An unbroken dark vertical line stretches your frame and shifts focus directly onto metallic jewelry and collarbone lines.",
    tips: ["Opt for slick-back hair to spotlight statement gold drop earrings.", "Carry a compact geometric clutch rather than an oversized tote."],
    bestColorMood: "Dark"
  },
  {
    id: "out-fm-3",
    title: "Boardroom Poplin Crisp",
    genders: ["Male", "Female", "Unisex"],
    occasions: ["Office", "Date Night", "College"],
    seasons: ["Summer", "Spring", "Monsoon"],
    aesthetic: "Formal",
    type: "Western",
    photo: "quiet",
    topwear: "Crisp cotton poplin button-down with French-turned cuffs",
    bottomwear: "Straight-cut ankle-length trousers with sleek leather belt",
    footwear: "Minimal almond-toe leather derbies or pointed loafers",
    description: "Sharp weekday dressing that moves seamlessly from morning decks to evening dinners.",
    why: "Open collars and neat cuffed sleeves inject airiness into tailoring so you look composed, never rigid.",
    tips: ["Use a slim leather belt with a clean brushed buckle to anchor the tuck.", "Keep a steel square watch visible above the rolled cuff."],
    bestColorMood: "Neutral"
  },

  // Vintage
  {
    id: "out-vt-1",
    title: "90s Campus Cashmere",
    genders: ["Male", "Female", "Unisex"],
    occasions: ["College", "Casual", "Travel", "Date Night"],
    seasons: ["Winter", "Spring", "Monsoon"],
    aesthetic: "Vintage",
    type: "Western",
    photo: "weekend",
    topwear: "Slouchy heather-grey crewneck knit layered over a peeking white tee",
    bottomwear: "Vintage mid-rise straight-leg indigo denim",
    footwear: "Burnished chocolate suede ankle boots",
    description: "Timeless café-crawl nostalgia powered by rich knit texture and authentic washed denim.",
    why: "A crisp half-inch of white cotton at the neckline wakes up soft knitwear and balances classic straight denim.",
    tips: ["Carry a roomy suede or canvas shoulder tote for authentic 90s charm.", "Pair with tortoise-shell shades and warm gold bands."],
    bestColorMood: "Neutral"
  },
  {
    id: "out-vt-2",
    title: "Retro Riviera Camp Shirt",
    genders: ["Male", "Female", "Unisex"],
    occasions: ["Casual", "Date Night", "Travel", "Party"],
    seasons: ["Summer", "Spring"],
    aesthetic: "Vintage",
    type: "Western",
    photo: "quiet",
    topwear: "Textured camp-collar knit shirt worn loosely half-tucked",
    bottomwear: "High-waisted pleated linen-blend trousers",
    footwear: "Woven tan leather loafers or vintage suede mules",
    description: "Mid-century vacation ease sharp enough for rooftop cocktails and Sunday markets.",
    why: "Open camp collars relax shoulder tension while high pleats define the waist cleanly in warm weather.",
    tips: ["Layer a dainty curb chain right along the open collar V.", "Try pastel sage, butter cream, or terracotta for authentic retro charm."],
    bestColorMood: "Pastel"
  },

  // Bohemian
  {
    id: "out-bh-1",
    title: "Artisanal Earth Layer",
    genders: ["Female", "Unisex"],
    occasions: ["Casual", "Travel", "Date Night", "College"],
    seasons: ["Summer", "Spring", "Monsoon"],
    aesthetic: "Bohemian",
    type: "Western",
    photo: "quiet",
    topwear: "Billowy embroidered cotton-linen blouse with tie-front detail",
    bottomwear: "Tiered breezy culottes or flowing wide-cut maxi skirt",
    footwear: "Braided tan leather flat sandals",
    description: "Free-spirited drape rooted in breathable natural weaves and warm handcrafted textures.",
    why: "Airy volume keeps you cool while tactile stitching and tan leather create rich warmth with zero loud clutter.",
    tips: ["Stack layered gold necklaces and enamel rings for sunlit sparkle.", "Finish with messy waves or a soft high bun."],
    bestColorMood: "Pastel"
  },
  {
    id: "out-bh-2",
    title: "Desert Fringe Roamer",
    genders: ["Male", "Female", "Unisex"],
    occasions: ["Travel", "Casual", "Party", "College"],
    seasons: ["Spring", "Summer", "Winter"],
    aesthetic: "Bohemian",
    type: "Western",
    photo: "weekend",
    topwear: "Woven patterned open overshirt layered over relaxed ivory tee",
    bottomwear: "Wide-cut washed ecru canvas trousers",
    footwear: "Distressed suede ankle boots or woven leather slides",
    description: "Festival-ready wandering polish combining handcrafted prints with crisp off-white ease.",
    why: "Grounding bold woven textures with calm ivory bottoms keeps your look expressive yet cleanly balanced.",
    tips: ["Roll overshirt sleeves to expose woven bracelets and stacked rings.", "Pair with oversized rounded sunglasses."],
    bestColorMood: "Bright"
  },

  // Sporty
  {
    id: "out-sp-1",
    title: "Track Club Minimal",
    genders: ["Male", "Female", "Unisex"],
    occasions: ["Casual", "College", "Travel"],
    seasons: ["Summer", "Spring", "Monsoon", "Winter"],
    aesthetic: "Sporty",
    type: "Western",
    photo: "street",
    topwear: "Half-zip technical pullover layered over a crisp ribbed tee",
    bottomwear: "Relaxed side-stripe track pants or structured knit joggers",
    footwear: "Sculpted lifestyle running sneakers with contrast laces",
    description: "Off-duty athletic energy styled sharp enough for airport lounges and iced-coffee runs.",
    why: "Clean vertical side-striping draws the eye downward for instant height while breathable layers handle weather shifts.",
    tips: ["Pop a washed twill dad cap to frame the athletic neckline.", "Zip halfway down to keep the silhouette light and layered."],
    bestColorMood: "Bright"
  },
  {
    id: "out-sp-2",
    title: "Courtside Prep Remix",
    genders: ["Male", "Female", "Unisex"],
    occasions: ["Casual", "College", "Travel", "Date Night"],
    seasons: ["Spring", "Summer"],
    aesthetic: "Sporty",
    type: "Western",
    photo: "capsule",
    topwear: "Crisp relaxed knit polo paired with a lightweight wind vest",
    bottomwear: "Tailored wide cotton shorts or cuffed relaxed chinos",
    footwear: "Retro white court sneakers with ribbed crew socks",
    description: "Tennis-club freshness elevated with youthful street ease and vibrant color accents.",
    why: "Structured polo collars bridge sporty comfort with smart-casual polish effortlessly.",
    tips: ["Pull ribbed white socks up 2 inches above the sneaker collar.", "Add bright pop accents through a crossbody bag or cap."],
    bestColorMood: "Bright"
  },

  // Traditional
  {
    id: "out-tr-1",
    title: "Festive Silk Kurta Set",
    genders: ["Female", "Unisex"],
    occasions: ["Wedding", "Party", "Date Night"],
    seasons: ["Winter", "Spring", "Summer", "Monsoon"],
    aesthetic: "Formal",
    type: "Traditional",
    photo: "evening",
    topwear: "Chanderi silk straight kurta with delicate zari border trim",
    bottomwear: "Matching tapered silk palazzos with crisp side slits",
    footwear: "Hand-embroidered metallic juttis or block-heel kolhapuris",
    description: "Luminous heritage tailoring that balances regal craft with effortless all-night comfort.",
    why: "A monochrome silk kurta + palazzo elongates vertically while metallic borders catch candlelit glow.",
    tips: ["Choose statement molten drop earrings to frame an updo or messy bun.", "Skip heavy necklaces when neckline embroidery shines."],
    bestColorMood: "Bright"
  },
  {
    id: "out-tr-2",
    title: "Bandhgala Heritage Edit",
    genders: ["Male", "Unisex"],
    occasions: ["Wedding", "Party", "Formal"],
    seasons: ["Winter", "Spring"],
    aesthetic: "Old Money",
    type: "Traditional",
    photo: "ivory",
    topwear: "Tailored raw-silk Bandhgala jacket with antique brass buttons",
    bottomwear: "Slim pleated ivory churidar or crisp tailored trousers",
    footwear: "Polished tan leather mojaris or double-monk straps",
    description: "Crisp structured royalty updated with clean tonal restraint and sharp modern fit.",
    why: "The high mandarin collar frames posture decisively and replaces ties with timeless festive authority.",
    tips: ["Add a crisp ivory pocket square folded straight for minimal poise.", "Pair with a classic square leather-strap watch."],
    bestColorMood: "Dark"
  },
  {
    id: "out-tr-3",
    title: "Handloom Kurta Breeze",
    genders: ["Male", "Female", "Unisex"],
    occasions: ["Casual", "College", "Travel", "Office"],
    seasons: ["Summer", "Spring", "Monsoon"],
    aesthetic: "Bohemian",
    type: "Traditional",
    photo: "quiet",
    topwear: "Hand-loomed relaxed cotton kurta with neatly rolled sleeves",
    bottomwear: "Breathable ivory linen drawstring trousers",
    footwear: "Minimal tan leather kolhapuri sandals",
    description: "Sun-ready artisan simplicity designed for hot commutes, campus days, and Sunday brunches.",
    why: "Pure handloom cotton lets air flow freely while crisp white bottoms brighten the entire silhouette.",
    tips: ["Pair with angular shades and a woven tote for modern fusion charm.", "Roll sleeves cleanly to the mid-forearm."],
    bestColorMood: "Pastel"
  },

  // Indo-Western
  {
    id: "out-iw-1",
    title: "Blazer Over Drape Fusion",
    genders: ["Female", "Unisex"],
    occasions: ["Wedding", "Party", "Date Night", "Office"],
    seasons: ["Winter", "Spring", "Monsoon"],
    aesthetic: "Minimalist",
    type: "Indo-Western",
    photo: "evening",
    topwear: "Cropped structured blazer worn over an embroidered silk bustier",
    bottomwear: "High-waisted pleated dhoti drape trousers",
    footwear: "Sleek metallic block heels or pointed ankle mules",
    description: "High-impact East-meets-West tailoring crafted for cocktail receptions and creative nights.",
    why: "Sharp western shoulders frame fluid draped lowers, giving traditional silhouettes bold modern bite.",
    tips: ["Cinch a wide geometric belt right across the blazer waist for sharp shape.", "Go slick-back on hair to highlight clean architectural lines."],
    bestColorMood: "Dark"
  },
  {
    id: "out-iw-2",
    title: "Nehru Jacket Street Remix",
    genders: ["Male", "Unisex"],
    occasions: ["Party", "Wedding", "College", "Date Night"],
    seasons: ["Spring", "Winter", "Monsoon"],
    aesthetic: "Streetwear",
    type: "Indo-Western",
    photo: "weekend",
    topwear: "Structured linen Nehru waistcoat layered over a crisp relaxed shirt",
    bottomwear: "Tapered cropped chinos or dark relaxed selvedge denim",
    footwear: "Suede chelsea boots or sleek minimal leather sneakers",
    description: "Festive polish stripped of stiffness—sharp enough for sangeet nights and creative dinners.",
    why: "Pairing a mandarin vest with cropped modern lowers bridges heritage craft with youthful street ease.",
    tips: ["Leave the bottom button of your Nehru jacket undone for fluid movement.", "Layer a clean watch with a subtle ring stack."],
    bestColorMood: "Neutral"
  },
  {
    id: "out-iw-3",
    title: "Mirror-Work Denim Edit",
    genders: ["Female", "Male", "Unisex"],
    occasions: ["College", "Casual", "Travel", "Party"],
    seasons: ["Summer", "Spring", "Monsoon"],
    aesthetic: "Y2K",
    type: "Indo-Western",
    photo: "street",
    topwear: "Cropped block-print or mirror-work cotton tunic top",
    bottomwear: "Baggy straight-leg vintage denim with raw ankle hem",
    footwear: "Chunky white platform sneakers or embellished slides",
    description: "Playful everyday fusion that turns heirloom craft into your coolest weekend flex.",
    why: "Grounding intricate artisan tops with familiar vintage denim keeps the whole outfit youthful and effortless.",
    tips: ["Mix chunky metallic hoops with a playful colorful crossbody bag.", "A textured wolf cut or messy bun amplifies the cool-kid energy."],
    bestColorMood: "Bright"
  }
];

export const COLOR_PRESETS = [
  { name: "Jet Black", hex: "#111111" },
  { name: "Warm Ivory", hex: "#F7F3EA" },
  { name: "Hot Pink", hex: "#FF4FA3" },
  { name: "Electric Yellow", hex: "#FFE600" },
  { name: "Lavender", hex: "#C9A7FF" },
  { name: "Sky Blue", hex: "#57C7FF" },
  { name: "Emerald Green", hex: "#127A54" },
  { name: "Burgundy", hex: "#6D1B30" },
  { name: "Warm Beige", hex: "#D9C3A3" },
  { name: "Cobalt Navy", hex: "#1D3557" },
  { name: "Terracotta", hex: "#C8553D" },
  { name: "Lime Green", hex: "#B8FF4A" }
];

export const HAIRSTYLES = [
  {
    id: "hair-messy-bun",
    name: "Messy Bun",
    lengths: ["Medium", "Long"],
    textures: ["Wavy", "Curly", "Straight"],
    occasions: ["Casual", "Party", "Wedding"],
    style: "Trendy",
    bg: "#FFE600",
    shape: "messy_bun",
    description: "Effortless high gathered knot with soft face-framing tendrils.",
    why: "Opens up the neckline and collar so bold jackets, statement earrings, or high kurtas stay center stage.",
    bestOccasion: "Casual & Daytime Events"
  },
  {
    id: "hair-curtain-bangs",
    name: "Curtain Bangs",
    lengths: ["Medium", "Long"],
    textures: ["Straight", "Wavy"],
    occasions: ["Casual", "Party", "Formal"],
    style: "Trendy",
    bg: "#FF8BC2",
    shape: "curtain_bangs",
    description: "Soft center-parted fringe swooping gracefully along the cheekbones.",
    why: "Adds instant retro warmth that pairs seamlessly with vintage denim, Y2K silhouettes, and tailored blazers.",
    bestOccasion: "College & Date Night"
  },
  {
    id: "hair-slick-back",
    name: "Slick Back",
    lengths: ["Short", "Medium", "Long"],
    textures: ["Straight", "Wavy", "Curly", "Coily"],
    occasions: ["Formal", "Party", "Wedding"],
    style: "Edgy",
    bg: "#57C7FF",
    shape: "slick_back",
    description: "Sculpted high-shine brushed-back finish with crisp architectural symmetry.",
    why: "Zero visual clutter lets sharp shoulders, metallic cuffs, and bold eyewear command immediate attention.",
    bestOccasion: "Formal & Evening Parties"
  },
  {
    id: "hair-layered-waves",
    name: "Layered Waves",
    lengths: ["Medium", "Long"],
    textures: ["Wavy", "Straight", "Curly"],
    occasions: ["Party", "Wedding", "Casual", "Formal"],
    style: "Elegant",
    bg: "#C9A7FF",
    shape: "layered_waves",
    description: "Cascading feathered layers styled into bouncy, light-catching S-waves.",
    why: "Brings soft romantic motion that balances tailored trousers, Indo-Western drapes, and bohemian layers.",
    bestOccasion: "Weddings & Date Night"
  },
  {
    id: "hair-textured-crop",
    name: "Textured Crop",
    lengths: ["Short"],
    textures: ["Straight", "Wavy", "Curly", "Coily"],
    occasions: ["Casual", "Formal", "Party"],
    style: "Edgy",
    bg: "#B8FF4A",
    shape: "textured_crop",
    description: "Sharp tapered sides topped with choppy, piecey forward texture.",
    why: "Clean geometry anchors boxy streetwear jackets, crisp poplin shirts, and athletic half-zips effortlessly.",
    bestOccasion: "Everyday & Streetwear"
  },
  {
    id: "hair-high-ponytail",
    name: "High Ponytail",
    lengths: ["Medium", "Long"],
    textures: ["Straight", "Wavy", "Curly", "Coily"],
    occasions: ["Party", "Casual", "Formal", "Wedding"],
    style: "Classic",
    bg: "#FF9B71",
    shape: "high_ponytail",
    description: "Snatched crown lift with sleek wrapped base and dynamic swing.",
    why: "Creates an instant sculpted profile while keeping sporty layers, Y2K tops, and hoops looking razor sharp.",
    bestOccasion: "Parties & Smart-Casual"
  },
  {
    id: "hair-wolf-cut",
    name: "Wolf Cut",
    lengths: ["Short", "Medium", "Long"],
    textures: ["Wavy", "Curly", "Straight"],
    occasions: ["Casual", "Party"],
    style: "Edgy",
    bg: "#FFD166",
    shape: "wolf_cut",
    description: "Voluminous shaggy crown tapering into rebellious feathered ends.",
    why: "Built for personality—amplifies vintage graphic tees, wide cargo denim, and chunky statement sneakers.",
    bestOccasion: "Concerts & Streetwear Days"
  },
  {
    id: "hair-classic-bob",
    name: "Classic Bob",
    lengths: ["Short", "Medium"],
    textures: ["Straight", "Wavy", "Coily"],
    occasions: ["Formal", "Casual", "Wedding", "Party"],
    style: "Classic",
    bg: "#A8E6CF",
    shape: "classic_bob",
    description: "Blunt chin-to-collarbone cut with clean line and effortless bounce.",
    why: "Frames jawlines with editorial precision, making minimalist monochrome and Old Money coats feel runway ready.",
    bestOccasion: "Office & Evening Dinners"
  }
];

export const ACCESSORY_CATEGORIES = [
  "All", "Watches", "Necklaces", "Earrings", "Rings", "Sunglasses", "Handbags", "Belts", "Caps", "Shoes"
];

export const ACCESSORIES = [
  { id: "acc-watch-1", category: "Watches", name: "Chunky Square Chrono", bg: "#57C7FF", icon: "watch", description: "Brushed steel square dial with retro link strap and crisp indices.", why: "Adds decisive structure to bare wrists when sleeves are rolled or cropped." },
  { id: "acc-watch-2", category: "Watches", name: "Slim Gold Tank Watch", bg: "#FFE600", icon: "watch", description: "Minimal rectangular dial paired with supple espresso leather strap.", why: "Instantly elevates Old Money knitwear, formal coats, and Bandhgala cuffs." },
  { id: "acc-necklace-1", category: "Necklaces", name: "Layered Sculptural Chain", bg: "#FFE600", icon: "necklace", description: "Dual-tier gold curb chain with a smooth organic pendant drop.", why: "Fills open poplin collars, V-necks, and crew tees with clean focal polish." },
  { id: "acc-necklace-2", category: "Necklaces", name: "Chunky Pearl Toggle", bg: "#C9A7FF", icon: "necklace", description: "Freshwater-style pearls meeting a bold modern silver T-bar clasp.", why: "Bridges streetwear edge and Y2K nostalgia right across your collarbone." },
  { id: "acc-earrings-1", category: "Earrings", name: "Molten Gold Drop Hoops", bg: "#FF8BC2", icon: "earrings", description: "Lightweight tubular teardrop hoops with mirror-polished shine.", why: "Catches warm evening light and frames swept-up hair like buns or slick backs." },
  { id: "acc-earrings-2", category: "Earrings", name: "Geometric Silver Cuffs", bg: "#57C7FF", icon: "earrings", description: "Architectural ear-hugging hoops with crisp flattened edges.", why: "Brings clean minimalist polish to cropped hair and dark evening looks." },
  { id: "acc-rings-1", category: "Rings", name: "Bold Enamel Signet Stack", bg: "#C9A7FF", icon: "rings", description: "Brushed metal bands paired with a vibrant pop-color signet ring.", why: "Turns minimal monochrome outfits playful right at your fingertips." },
  { id: "acc-rings-2", category: "Rings", name: "Sculpted Chunky Band Set", bg: "#B8FF4A", icon: "rings", description: "Stackable wavy silver and gold mixed-metal statement bands.", why: "Makes effortless coordination possible across watches, chains, and bags." },
  { id: "acc-shades-1", category: "Sunglasses", name: "Angular Acetate Shades", bg: "#B8FF4A", icon: "sunglasses", description: "Thick-rimmed geometric cat-eye frames with dark UV400 lenses.", why: "Injects instant editorial attitude into even a plain white tee and denim." },
  { id: "acc-shades-2", category: "Sunglasses", name: "Tinted Y2K Shield Frames", bg: "#FF8BC2", icon: "sunglasses", description: "Sleek lightweight tinted frames with crisp wrap-around curves.", why: "Completes streetwear, festival boho, and futuristic Y2K silhouettes." },
  { id: "acc-bag-1", category: "Handbags", name: "Structured Colorblock Tote", bg: "#FF9B71", icon: "handbag", description: "Boxy architectural top-handle bag with bold contrast piping.", why: "Anchors loose silhouettes and carries daily essentials without losing shape." },
  { id: "acc-bag-2", category: "Handbags", name: "Slouchy Suede Shoulder Bag", bg: "#FFD166", icon: "handbag", description: "Soft crescent carryall crafted in rich warm suede texture.", why: "Adds relaxed 90s vintage charm to denim, kurtas, and oversized knits." },
  { id: "acc-belt-1", category: "Belts", name: "Wide Buckle Statement Belt", bg: "#FFD166", icon: "belt", description: "Supple matte leather strap topped with an oversized geometric buckle.", why: "Defines your waist cleanly over blazers, wide trousers, and drapes." },
  { id: "acc-belt-2", category: "Belts", name: "Braided Espresso Leather", bg: "#A8E6CF", icon: "belt", description: "Textured hand-woven strap finished with brushed antique brass.", why: "Adds subtle heritage detail to pleated linen trousers and casual chinos." },
  { id: "acc-cap-1", category: "Caps", name: "Washed Twill Dad Cap", bg: "#A8E6CF", icon: "cap", description: "Unstructured six-panel cotton cap with crisp tonal stitched brim.", why: "De-formalizes structured blazers and nails effortless Sunday balance." },
  { id: "acc-cap-2", category: "Caps", name: "Colorblock Street Beanie", bg: "#C9A7FF", icon: "cap", description: "Rib-knit cuffed silhouette with loud contrast pop stitching.", why: "Injects playful winter texture into boxy outerwear and wide cargos." },
  { id: "acc-shoes-1", category: "Shoes", name: "Platform Lug Loafers", bg: "#FF4FA3", icon: "shoes", description: "Glossy penny loafers grounded on a chunky contrast tread sole.", why: "Elevates both wide trousers and ribbed crew socks with bold height." },
  { id: "acc-shoes-2", category: "Shoes", name: "Retro Suede Court Kicks", bg: "#57C7FF", icon: "shoes", description: "Low-profile gum-sole trainers finished in crisp cream and pop trim.", why: "Bridges sporty, streetwear, vintage, and smart-casual outfits seamlessly." }
];

export function getHairSVG(shape) {
  const stroke = "#111111";
  const hair = "#1C1A19";
  const skin = "#F3C8AE";
  const baseHead = `<ellipse cx="100" cy="112" rx="34" ry="42" fill="${skin}" stroke="${stroke}" stroke-width="4"/>
    <path d="M88 128 Q100 137 112 128" fill="none" stroke="${stroke}" stroke-width="3" stroke-linecap="round"/>
    <circle cx="88" cy="108" r="3" fill="${stroke}"/><circle cx="112" cy="108" r="3" fill="${stroke}"/>
    <path d="M72 156 Q100 176 128 156 L142 192 H58 Z" fill="#FFFFFF" stroke="${stroke}" stroke-width="4"/>`;
  const styles = {
    messy_bun: `<circle cx="100" cy="48" r="24" fill="${hair}" stroke="${stroke}" stroke-width="4"/>
      <path d="M82 36 Q100 22 118 38" fill="none" stroke="#555" stroke-width="3" stroke-linecap="round"/>
      <path d="M64 102 Q66 56 100 58 Q134 56 136 102 Q122 80 100 78 Q78 80 64 102 Z" fill="${hair}" stroke="${stroke}" stroke-width="4"/>
      ${baseHead}
      <path d="M68 96 Q60 118 70 136" fill="none" stroke="${hair}" stroke-width="4" stroke-linecap="round"/>
      <path d="M132 96 Q140 118 130 136" fill="none" stroke="${hair}" stroke-width="4" stroke-linecap="round"/>
      <path d="M64 102 Q66 64 100 66 Q134 64 136 102 Q118 82 100 84 Q82 82 64 102 Z" fill="${hair}" stroke="${stroke}" stroke-width="4"/>`,
    curtain_bangs: `<path d="M52 174 Q42 84 100 56 Q158 84 148 174 Q130 184 126 154 H74 Q70 184 52 174 Z" fill="${hair}" stroke="${stroke}" stroke-width="4"/>
      ${baseHead}
      <path d="M100 62 Q82 96 60 114 Q62 72 100 62 Z" fill="${hair}" stroke="${stroke}" stroke-width="4"/>
      <path d="M100 62 Q118 96 140 114 Q138 72 100 62 Z" fill="${hair}" stroke="${stroke}" stroke-width="4"/>`,
    slick_back: `<path d="M62 106 Q58 54 100 52 Q142 54 138 106 Z" fill="${hair}" stroke="${stroke}" stroke-width="4"/>
      ${baseHead}
      <path d="M64 100 Q64 56 100 56 Q136 56 136 100 Q120 74 100 72 Q80 74 64 100 Z" fill="${hair}" stroke="${stroke}" stroke-width="4"/>
      <path d="M84 64 Q92 60 98 66 M104 64 Q112 60 118 66" fill="none" stroke="#666" stroke-width="3" stroke-linecap="round"/>`,
    layered_waves: `<path d="M48 186 Q34 150 50 116 Q42 64 100 54 Q158 64 150 116 Q166 150 152 186 Q128 192 122 150 H78 Q72 192 48 186 Z" fill="${hair}" stroke="${stroke}" stroke-width="4"/>
      ${baseHead}
      <path d="M62 102 Q74 60 100 64 Q126 60 138 102 Q116 74 100 80 Q84 74 62 102 Z" fill="${hair}" stroke="${stroke}" stroke-width="4"/>
      <path d="M56 130 Q46 148 58 166 M144 130 Q154 148 142 166" fill="none" stroke="#666" stroke-width="3" stroke-linecap="round"/>`,
    textured_crop: `${baseHead}
      <path d="M62 106 L58 76 L72 64 L84 52 L102 58 L118 48 L134 62 L144 82 L136 108 L128 84 L112 80 L98 92 L82 78 L70 90 Z" fill="${hair}" stroke="${stroke}" stroke-width="4" stroke-linejoin="round"/>`,
    high_ponytail: `<path d="M116 48 Q166 44 164 140 Q146 136 136 92 Q128 66 112 62 Z" fill="${hair}" stroke="${stroke}" stroke-width="4"/>
      <rect x="104" y="42" width="22" height="14" rx="6" fill="#FFFFFF" stroke="${stroke}" stroke-width="3"/>
      ${baseHead}
      <path d="M64 100 Q64 56 100 54 Q136 56 136 100 Q118 76 100 74 Q82 76 64 100 Z" fill="${hair}" stroke="${stroke}" stroke-width="4"/>`,
    wolf_cut: `<path d="M40 176 L58 142 L44 128 L60 98 L54 68 L84 52 L102 44 L120 54 L148 70 L140 100 L158 128 L142 144 L160 176 Q130 184 122 148 H78 Q70 184 40 176 Z" fill="${hair}" stroke="${stroke}" stroke-width="4" stroke-linejoin="round"/>
      ${baseHead}
      <path d="M64 96 L78 72 L94 94 L106 70 L122 94 L136 74 L136 102 Q100 76 64 102 Z" fill="${hair}" stroke="${stroke}" stroke-width="4" stroke-linejoin="round"/>`,
    classic_bob: `<path d="M54 148 Q50 60 100 56 Q150 60 146 148 Q128 156 118 148 H82 Q72 156 54 148 Z" fill="${hair}" stroke="${stroke}" stroke-width="4"/>
      ${baseHead}
      <path d="M62 104 Q66 64 100 64 Q134 64 138 104 Q118 82 100 84 Q82 82 62 104 Z" fill="${hair}" stroke="${stroke}" stroke-width="4"/>
      <path d="M58 144 L76 148 M124 148 L142 144" fill="none" stroke="${stroke}" stroke-width="4" stroke-linecap="round"/>`
  };
  return `<svg viewBox="0 0 200 192" xmlns="http://www.w3.org/2000/svg" class="h-full w-auto" aria-hidden="true">${styles[shape] || styles.classic_bob}</svg>`;
}

export function getAccessorySVG(icon) {
  const s = "#111111";
  const icons = {
    watch: `<rect x="76" y="20" width="48" height="140" rx="10" fill="#FFFFFF" stroke="${s}" stroke-width="5"/>
      <rect x="64" y="54" width="72" height="72" rx="12" fill="#FFE600" stroke="${s}" stroke-width="5"/>
      <rect x="136" y="82" width="12" height="16" rx="3" fill="${s}"/>
      <line x1="100" y1="90" x2="100" y2="68" stroke="${s}" stroke-width="5" stroke-linecap="round"/>
      <line x1="100" y1="90" x2="118" y2="96" stroke="${s}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="100" cy="90" r="5" fill="${s}"/>`,
    necklace: `<path d="M44 36 Q100 148 156 36" fill="none" stroke="${s}" stroke-width="7" stroke-linecap="round"/>
      <path d="M56 36 Q100 120 144 36" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/>
      <circle cx="100" cy="116" r="18" fill="#FF4FA3" stroke="${s}" stroke-width="5"/>
      <circle cx="100" cy="116" r="6" fill="#FFE600" stroke="${s}" stroke-width="3"/>`,
    earrings: `<circle cx="72" cy="54" r="10" fill="#FFFFFF" stroke="${s}" stroke-width="5"/>
      <path d="M72 64 C46 92 48 142 72 142 C96 142 98 92 72 64 Z" fill="#FFE600" stroke="${s}" stroke-width="5"/>
      <circle cx="128" cy="54" r="10" fill="#FFFFFF" stroke="${s}" stroke-width="5"/>
      <path d="M128 64 C102 92 104 142 128 142 C152 142 154 92 128 64 Z" fill="#FFE600" stroke="${s}" stroke-width="5"/>`,
    rings: `<ellipse cx="78" cy="108" rx="34" ry="26" fill="none" stroke="${s}" stroke-width="10"/>
      <ellipse cx="78" cy="108" rx="34" ry="26" fill="none" stroke="#FFFFFF" stroke-width="4"/>
      <rect x="64" y="64" width="28" height="22" rx="6" fill="#FF4FA3" stroke="${s}" stroke-width="5"/>
      <ellipse cx="126" cy="96" rx="28" ry="22" fill="none" stroke="${s}" stroke-width="10"/>
      <ellipse cx="126" cy="96" rx="28" ry="22" fill="none" stroke="#FFE600" stroke-width="4"/>`,
    sunglasses: `<path d="M26 74 H174 L164 118 Q138 134 112 114 L106 94 H94 L88 114 Q62 134 36 118 Z" fill="${s}" stroke="${s}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M40 84 H84 L80 108 Q60 120 44 108 Z" fill="#57C7FF" stroke="#FFFFFF" stroke-width="3"/>
      <path d="M116 84 H160 L156 108 Q136 120 120 108 Z" fill="#57C7FF" stroke="#FFFFFF" stroke-width="3"/>
      <line x1="50" y1="88" x2="62" y2="108" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>`,
    handbag: `<path d="M72 74 V48 Q72 28 100 28 Q128 28 128 48 V74" fill="none" stroke="${s}" stroke-width="6"/>
      <rect x="38" y="68" width="124" height="84" rx="8" fill="#FFFFFF" stroke="${s}" stroke-width="5"/>
      <path d="M38 100 H162" stroke="${s}" stroke-width="5"/>
      <rect x="88" y="90" width="24" height="22" rx="4" fill="#FFE600" stroke="${s}" stroke-width="4"/>`,
    belt: `<rect x="20" y="72" width="160" height="36" rx="6" fill="${s}" stroke="${s}" stroke-width="4"/>
      <rect x="76" y="60" width="48" height="60" rx="8" fill="#FFE600" stroke="${s}" stroke-width="5"/>
      <rect x="88" y="74" width="24" height="32" rx="4" fill="#FFFFFF" stroke="${s}" stroke-width="4"/>
      <circle cx="144" cy="90" r="4" fill="#FFFFFF"/><circle cx="160" cy="90" r="4" fill="#FFFFFF"/>`,
    cap: `<path d="M36 112 Q36 52 100 52 Q156 52 156 112 Z" fill="#FFFFFF" stroke="${s}" stroke-width="5"/>
      <path d="M100 52 V112" stroke="${s}" stroke-width="4"/>
      <path d="M28 112 H178 Q170 128 120 126 H28 Z" fill="${s}" stroke="${s}" stroke-width="5" stroke-linejoin="round"/>
      <circle cx="100" cy="48" r="7" fill="#FF4FA3" stroke="${s}" stroke-width="4"/>`,
    shoes: `<path d="M30 112 L42 66 H84 L108 92 Q144 96 172 114 V136 H30 Z" fill="${s}" stroke="${s}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M28 136 H174 V152 H146 L140 144 H126 L120 152 H84 L78 144 H62 L56 152 H28 Z" fill="#FFE600" stroke="${s}" stroke-width="5" stroke-linejoin="round"/>
      <rect x="74" y="88" width="26" height="10" rx="3" fill="#FFFFFF" stroke="${s}" stroke-width="3"/>`
  };
  return `<svg viewBox="0 0 200 180" xmlns="http://www.w3.org/2000/svg" class="h-full w-auto" aria-hidden="true">${icons[icon] || icons.handbag}</svg>`;
}
