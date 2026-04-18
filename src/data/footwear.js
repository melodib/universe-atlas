// ════════════════════════════════════════════════════════
//  LAYER 2: PROPERTY DIMENSIONS (filterable axes)
// ════════════════════════════════════════════════════════
export const DIMS = {
  toe:         { label: "Toe Shape",    icon: "◠", values: ["Round","Pointed","Square","Almond","Peep-Toe","Open","Steel","Split/Tabi","Moc-Toe","Snip","Chisel","Oblique"] },
  heel_type:   { label: "Heel Type",    icon: "⌇", values: ["Flat","Block","Stiletto","Kitten","Wedge","Platform","Cuban","Spool/Louis","Cone","Sculptural","Flared","Stacked","Horse Hoof"] },
  heel_height: { label: "Heel Height",  icon: "↕", values: ["Flat (0)","Low (1–2 in)","Mid (2–3 in)","High (3–4 in)","Very High (4+ in)"] },
  shaft:       { label: "Shaft Height", icon: "⊥", values: ["Below Ankle","Ankle","Mid-Calf","Knee","Over-Knee","Thigh"] },
  closure:     { label: "Closure",      icon: "⊞", values: ["Lace-Up","Slip-On","Side Zip","Back Zip","Buckle","Velcro","Elastic Panel","Pull-On","Toggle","Monk Strap","Wrap/Tie","Magnetic","Self-Lacing"] },
  material:    { label: "Material",     icon: "◈", values: ["Leather","Suede","Nubuck","Patent","Canvas","Rubber","Wood","Fabric","Knit/Mesh","Synthetic","Velvet","Satin","Silk","Fur/Shearling","Felt","Foam/EVA","Cork","Rope/Jute","Straw","Exotic Leather","Denim","Neoprene"] },
  sole:        { label: "Sole",         icon: "▬", values: ["Flat","Platform","Wedge","Chunky/Lug","Thin/Flexible","Cushioned","Cork","Rubber","Wooden","Rope/Jute","Crepe","Commando"] },
  fn:          { label: "Function",     icon: "⚙", values: ["Waterproof","Insulated","Slip-Resistant","Breathable","Orthopedic","Adaptive","Shock-Absorbing","Steel-Toe","Puncture-Resistant","Anti-Static","Heat-Resistant","Chemical-Resistant","Reflective"] },
  decoration:  { label: "Decoration",   icon: "✦", values: ["Embroidered","Studded","Metallic","Rhinestone","Beaded","Hand-Painted","Fringe","Perforated/Brogue","Tassel","Buckle","Bow","Fur Trim","Chain","Patterned","Two-Tone","Tri-Tone"] },
  formality:   { label: "Formality",    icon: "◆", values: ["White Tie","Black Tie","Formal","Business","Smart Casual","Casual","Loungewear","Athletic","Workwear"] },
  occasion:    { label: "Occasion",     icon: "☀", values: ["Everyday","Work","Sport","Evening","Ceremony","Outdoor","Water/Beach","Dance","Travel","Home"] },
  era:         { label: "Era",          icon: "⏳", values: ["Ancient","Medieval","Renaissance","Baroque","Victorian","Edwardian","1920s","1930s","1940s","1950s","1960s","1970s","1980s","1990s","2000s","Contemporary","Futuristic"] },
};

// Culture/origin list (used for "View by Origin" grouping)
export const ORIGINS = [
  "Japan","China","Korea","Mongolia",
  "India","Pakistan","Nepal","Sri Lanka","Bangladesh",
  "Thailand","Vietnam","Indonesia","Philippines","Malaysia",
  "Kazakhstan","Uzbekistan","Kyrgyzstan","Turkmenistan","Tatar",
  "Morocco","Algeria","Tunisia","Egypt","Berber",
  "Nigeria","Ghana","Yoruba","Hausa","Fulani",
  "Kenya","Ethiopia","Somalia","Maasai","Zulu","Xhosa","San",
  "Netherlands","France","Spain","Italy","Portugal","Britain","Ireland","Scotland",
  "Sweden","Norway","Denmark","Finland","Germany","Austria","Switzerland",
  "Poland","Ukraine","Russia","Balkans","Greece","Turkey","Armenia",
  "Iran","Iraq","Levant","Arabia","Yemen","Ottoman",
  "Mexico","USA (Americana)","Canada",
  "Peru (Andean)","Bolivia","Brazil","Argentina","Colombia","Amazonian",
  "Inuit (Arctic)","Sámi","Siberian","Yupik",
  "Ojibwe","Plains (Indigenous)","Woodland (Indigenous)","Southwestern (Indigenous)","Pacific Northwest (Indigenous)","Navajo","Apache","Mayan","Aztec","Quechua","Guarani",
  "Polynesia","Melanesia","Micronesia","Maori",
  "Ancient Rome","Ancient Greece","Medieval Europe","Renaissance Europe","Victorian Britain","Edwardian Britain",
  "Global",
];

// ════════════════════════════════════════════════════════
//  LAYER 1: TYPE TREE
//  Rule: every named type lives in exactly ONE place.
//  Metadata: origin, era, description, aliases
// ════════════════════════════════════════════════════════
let _c = 0;
// Signature: t(name, children?, tags?, meta?)
//   meta = { origin, era, description, aliases }
const t = (name, children = [], tags = [], meta = {}) => ({
  id: "t" + (_c++).toString(36),
  name,
  children,
  tags: Array.isArray(tags) ? tags : [tags],
  origin: meta.origin || null,
  era: meta.era || null,
  description: meta.description || null,
  aliases: meta.aliases || [],
});

export const buildTree = () => { _c = 0; return [

  t("Footwear", [

    // ══════════════════════════════════════════════
    //  SHOES  (below-ankle, closed or mostly-closed)
    // ══════════════════════════════════════════════
    t("Shoes", [

      t("Laced Dress Shoes", [
        t("Oxford", [
          t("Plain-Toe Oxford"),
          t("Cap-Toe Oxford"),
          t("Wholecut Oxford", [], ["Quiet Luxury"], { description: "A dress Oxford made from a single piece of leather, with no visible seams across the vamp." }),
          t("Wingtip Oxford", [], ["Dark Academia"]),
          t("Balmoral Oxford"),
          t("Saddle Oxford", [], [], { era: "1920s" }),
          t("Spectator Oxford", [], ["Jazz Age","Vintage"], { era: "1920s", aliases: ["Co-Respondent Oxford"] }),
          t("Adelaide Oxford"),
          t("Kiltie Oxford"),
          t("Medallion-Toe Oxford"),
          t("Apron-Toe Oxford"),
          t("Galosh Oxford", [], ["Historical"], { era: "Victorian" }),
        ], ["Classic","Old Money","Dark Academia"], { origin: "Britain", description: "A dress shoe with closed lacing, where the eyelet facings are stitched under the vamp." }),
        t("Derby", [
          t("Plain-Toe Derby"),
          t("Cap-Toe Derby"),
          t("Wingtip Derby"),
          t("Split-Toe Derby"),
          t("Apron-Toe Derby"),
          t("Norwegian Derby"),
          t("Ghillie Derby"),
          t("Kiltie Derby"),
          t("Adelaide Derby"),
        ], ["Classic","Smart Casual"], { description: "A dress shoe with open lacing — eyelet facings stitched on top of the vamp. Less formal than the Oxford." }),
        t("Blucher", [
          t("Plain-Toe Blucher"),
          t("Cap-Toe Blucher"),
          t("Wingtip Blucher"),
          t("Split-Toe Blucher"),
        ], ["Classic"], { description: "A cousin of the Derby; the distinction is often blurred in modern usage, though traditionally Bluchers had side quarters attached externally." }),
      ]),

      t("Buckle & Strap Dress Shoes", [
        t("Single Monk Strap"),
        t("Double Monk Strap"),
        t("Triple Monk Strap"),
        t("Side Monk Strap"),
        t("Cross-Strap Monk"),
        t("Kiltie Monk"),
        t("Buck Shoe", [
          t("White Buck"),
          t("Dirty Buck"),
          t("Reverse Buck"),
        ], ["Preppy","Ivy League"], { origin: "USA (Americana)" }),
        t("Ghillie Strap Shoe", [], ["Celtic","Folk"], { origin: "Scotland" }),
        t("Latchet Strap Shoe", [], [], { era: "Medieval" }),
        t("T-Strap Dress Shoe"),
        t("Ankle-Strap Dress Shoe"),
      ], ["Classic","Dandy"]),

      t("Slip-On Dress Shoes", [
        t("Court Shoe", [
          t("Opera Pump", [], ["Black Tie","Dandy"]),
          t("Prince Albert Shoe"),
          t("Patent Court Shoe"),
          t("Bow Court Shoe"),
          t("Plain Court Shoe"),
        ], ["Classic","Corporate","Black Tie","Formal"]),
        t("Pump Slipper"),
        t("Smoking Slipper", [
          t("Velvet Smoking Slipper"),
          t("Embroidered Smoking Slipper"),
        ], ["Dandy","Boudoir"]),
        t("Albert Slipper", [
          t("Embroidered Albert"),
          t("Velvet Albert"),
          t("Patent Albert"),
        ], ["Dandy","British","Classic"], { origin: "Britain", era: "Victorian" }),
        t("Venetian Shoe", [
          t("Plain Venetian"),
          t("Strap Venetian"),
          t("Tuxedo Venetian"),
        ]),
        t("Belgian Shoe", [
          t("Bow Belgian"),
          t("Plain Belgian"),
        ], [], { origin: "Belgium" }),
        t("Dress Moccasin", [
          t("Formal Moccasin"),
          t("Tuxedo Moccasin"),
        ]),
      ]),

      t("Loafers", [
        t("Penny Loafer", [], [], { aliases: ["Weejun"] }),
        t("Tassel Loafer"),
        t("Horsebit Loafer", [], [], { aliases: ["Bit Loafer","Gucci Loafer"], origin: "Italy" }),
        t("Venetian Loafer"),
        t("Belgian Loafer"),
        t("Kiltie Loafer"),
        t("Apron-Toe Loafer"),
        t("Moc-Toe Loafer"),
        t("Driving Loafer", [
          t("Rubber-Pebble Driving Loafer"),
          t("Luxury Driving Loafer"),
        ], ["Italian","Quiet Luxury"], { origin: "Italy", description: "A low-profile soft-soled loafer with rubber pebbles on the outsole and heel, designed for driving." }),
        t("Chunky Platform Loafer", [], ["Streetwear"]),
        t("Saddle Loafer"),
        t("Wholecut Loafer"),
        t("Split-Toe Loafer"),
        t("Norwegian Loafer"),
        t("Handsewn Loafer"),
        t("Camp Moc Loafer"),
        t("Beefroll Loafer"),
      ], ["Preppy","Old Money","Quiet Luxury","Ivy League"]),

      t("Sneakers", [
        t("Low-Top Sneaker"),
        t("Mid-Top Sneaker"),
        t("High-Top Sneaker"),
        t("Platform Sneaker", [
          t("Classic Platform Sneaker"),
          t("Flatform Sneaker"),
        ]),
        t("Chunky / Dad Sneaker", [
          t("Retro Chunky Sneaker"),
          t("Maximalist Chunky Sneaker"),
        ], ["Normcore"]),
        t("Slip-On Sneaker", [
          t("Classic Slip-On"),
          t("Elastic-Gore Slip-On"),
        ]),
        t("Plimsoll", [
          t("Classic Plimsoll"),
          t("School Plimsoll"),
        ], ["British","Casual","Retro"], { origin: "Britain" }),
        t("Knit / Sock Sneaker", [
          t("Sock Runner"),
          t("Engineered Knit Sneaker"),
        ], ["Minimalist","Techwear"]),
        t("Court Sneaker", [], [], { description: "Low-profile tennis-inspired silhouette, usually canvas or leather, often with a flat rubber sole." }),
        t("Canvas Sneaker"),
        t("Lifestyle Sneaker"),
        t("Minimalist Sneaker"),
        t("Retro Runner"),
        t("Military Trainer"),
        t("Court Heritage Sneaker"),
        t("Designer / Luxury Sneaker", [], ["Quiet Luxury"]),
        t("Collaboration / Limited Edition Sneaker"),
      ], ["Streetwear","Athleisure","Normcore"]),

      t("Casual Shoes", [
        t("Canvas Shoe", [], ["Indie","Casual"]),
        t("Wallabee", [], ["Americana","Rugged","Casual"], { origin: "Britain", description: "A crepe-soled moccasin-construction shoe with a distinctive two-eyelet lace, introduced by Clarks." }),
        t("Boat Shoe / Deck Shoe", [], ["Preppy","Nautical","New England"], { origin: "USA (Americana)" }),
        t("Teddy Boy Shoe", [], ["Teddy Boy","Retro"], { origin: "Britain", era: "1950s" }),
        t("Driving Shoe", [], ["Italian","Quiet Luxury"], { origin: "Italy" }),
        t("Jelly Shoe", [], ["Retro","Y2K"]),
        t("T-Bar Shoe", [], ["Vintage","Retro"]),
        t("Creeper / Brothel Creeper", [], ["Punk","Goth","Rockabilly","Teddy Boy"], { origin: "Britain", era: "1950s", description: "A chunky crepe-soled shoe with suede upper, associated with Teddy Boy subculture." }),
        t("Earth Shoe", [], ["Historical","Alternative"], { era: "1970s", description: "A shoe with a 'negative heel' (heel lower than toe), conceived as posture-correcting." }),
        t("Walking Shoe", [], ["Casual","Normcore"]),
        t("Camp Shoe"),
        t("Fisherman Shoe"),
        t("Alpargata", [], ["Latin","Traditional"]),
        t("Feiyue-Style Martial Shoe", [], ["Martial Arts","Athletic"], { origin: "China", aliases: ["Kung Fu Shoe"] }),
      ]),

      t("Flats", [
        t("Ballet Flat", [], ["Balletcore","Coquette","Quiet Luxury","Parisian"], { origin: "France", description: "A low-cut slipper-like flat with a thin sole, derived from ballet slippers." }),
        t("Mary Jane Flat", [
          t("Single-Strap Mary Jane"),
          t("Double-Strap Mary Jane"),
          t("T-Strap Mary Jane"),
          t("Platform Mary Jane"),
        ], ["Coquette","Dark Academia","Lolita","Vintage"]),
        t("D'Orsay Flat", [], ["Elegant","Minimalist"]),
        t("Smoking Flat", [], ["Dandy","Boudoir"]),
        t("Skimmer"),
        t("Opera Flat"),
        t("Venetian Flat"),
        t("Pointed-Toe Flat", [], ["Quiet Luxury"]),
        t("Slingback Flat"),
        t("Foldable Flat"),
      ]),

      t("Heeled Shoes", [
        t("Pump / Court Shoe", [], ["Classic","Corporate","Glam"]),
        t("Stiletto", [], ["Glam","Old Hollywood","Y2K"]),
        t("Kitten Heel", [], ["Vintage","Quiet Luxury","Coquette"]),
        t("Slingback", [], ["Vintage","Classic"]),
        t("D'Orsay Heel", [], ["Elegant","Vintage"]),
        t("Ankle-Strap Heel"),
        t("T-Strap Heel", [], ["Vintage"]),
        t("Mule Heel / Slide Heel"),
        t("Lace-Up Heel"),
        t("Cage Heel", [], ["Avant-Garde"]),
        t("Platform Heel", [], ["Disco","70s"]),
        t("Wedge Shoe", [], ["Bohemian"]),
        t("Block Heel", [], ["Retro","70s"]),
        t("Cone Heel", [], ["80s"]),
        t("Spool / Louis Heel", [], ["Rococo","Baroque","Vintage"], { era: "Baroque" }),
        t("Sculptural Heel", [], ["Avant-Garde","Art"]),
      ]),

      t("Clogs", [
        t("Medical / Nursing Clog", [], [], { description: "Ergonomic clog designed for long standing shifts; anti-slip, easy to clean." }),
        t("Chef Clog"),
        t("Garden / EVA Clog"),
        t("Platform Fashion Clog", [], ["70s"]),
        t("Mule Clog"),
        t("Heeled Clog"),
        t("Back-Strap Clog"),
        t("Orthopedic Clog"),
        t("Work Safety Clog"),
      ], [], { description: "Generic modern clog types. Regional traditional wooden clogs (Dutch, Swedish, French Sabot, Japanese Geta, etc.) live under Traditional & Regional." }),

      t("Moccasins", [
        t("Modern Casual Moccasin"),
        t("Driving Moccasin", [], ["Italian","Quiet Luxury"], { origin: "Italy" }),
        t("Camp Moccasin"),
        t("Slipper Moccasin"),
        t("Hard-Sole Moccasin"),
        t("Soft-Sole Moccasin"),
        t("Blucher Moccasin"),
        t("Beaded Moccasin (Commercial)"),
      ], [], { description: "Modern/commercial moccasin interpretations. Indigenous traditional moccasins live under Traditional & Regional → Indigenous Americas." }),

      t("Espadrilles", [
        t("Flat Espadrille"),
        t("Wedge Espadrille"),
        t("Platform Espadrille"),
        t("Lace-Up Espadrille"),
        t("Ankle-Tie Espadrille"),
        t("Slingback Espadrille"),
        t("Closed-Toe Espadrille"),
        t("Open-Toe Espadrille"),
        t("Heeled Espadrille"),
        t("Espadrille Sneaker"),
      ], ["Mediterranean","Bohemian","Coastal"], { description: "Universal espadrille types. Regional artisanal variants (Catalan, Basque, Alpargata, Portuguese Embroidered) live under Traditional & Regional → European." }),

      t("Sport-Specific Shoes", [
        t("Running", [
          t("Road Running Shoe", [], ["Athleisure"]),
          t("Trail Running Shoe", [], ["Gorpcore"]),
          t("Marathon Racing Shoe"),
          t("Ultra Running Shoe"),
          t("Recovery Running Shoe"),
          t("Racing Flat"),
          t("Track Spike"),
          t("Carbon-Plated Racer"),
          t("Maximalist Cushion Shoe"),
        ]),
        t("Hiking & Outdoor", [
          t("Hiking Shoe (Low-Cut)", [], ["Gorpcore","Outdoorsy"]),
          t("Approach Shoe"),
          t("Climbing Shoe", [], ["Gorpcore"]),
        ]),
        t("Court & Racquet", [
          t("Basketball Shoe", [], ["Streetwear","Hip-Hop"]),
          t("Tennis Shoe", [], ["Preppy","Old Money"]),
          t("Volleyball Shoe"),
          t("Badminton Shoe"),
          t("Handball Shoe"),
          t("Squash Shoe"),
          t("Racquetball Shoe"),
          t("Pickleball Shoe"),
          t("Table Tennis Shoe"),
          t("Netball Shoe"),
        ]),
        t("Field Cleats", [
          t("Soccer Cleat", [
            t("Firm-Ground"),
            t("Soft-Ground"),
            t("Indoor"),
            t("Turf"),
          ]),
          t("American Football Cleat"),
          t("Baseball Cleat"),
          t("Softball Cleat"),
          t("Rugby Boot"),
          t("Lacrosse Cleat"),
          t("Cricket Shoe"),
          t("Field Hockey Shoe"),
          t("Ultimate Frisbee Cleat"),
          t("Gaelic Football Boot"),
          t("Hurling Boot"),
          t("Australian Football Boot"),
        ]),
        t("Training & Gym", [
          t("Cross-Trainer", [], ["Athleisure"]),
          t("HIIT Shoe"),
          t("Minimalist Training Shoe"),
          t("Barefoot Training Shoe"),
          t("Studio Training Shoe"),
          t("Aerobics Shoe"),
        ]),
        t("Strength", [
          t("Weightlifting Shoe"),
          t("Powerlifting Shoe"),
          t("Deadlift Shoe"),
        ]),
        t("Combat Sport", [
          t("Boxing Shoe"),
          t("Wrestling Shoe"),
          t("Fencing Shoe"),
          t("Taekwondo Shoe"),
          t("Karate Shoe"),
          t("Judo Shoe"),
          t("MMA Training Shoe"),
        ]),
        t("Cycling", [
          t("Road Cycling Shoe"),
          t("Mountain Biking Shoe"),
          t("Indoor / Spin Cycling Shoe"),
          t("BMX Shoe"),
          t("Touring Cycling Shoe"),
          t("Track Cycling Shoe"),
          t("Gravel Cycling Shoe"),
        ]),
        t("Skating & Boards", [
          t("Skateboarding Shoe", [], ["Skater","Grunge","Streetwear"]),
          t("Roller Skate", [], ["Retro","Disco"]),
          t("Inline Skate"),
          t("Artistic Roller Skate"),
          t("Roller Derby Shoe"),
        ]),
        t("Leisure Sports", [
          t("Golf Shoe", [], ["Preppy","Old Money"]),
          t("Bowling Shoe"),
          t("Curling Shoe"),
          t("Disc Golf Shoe"),
          t("Cheerleading Shoe"),
        ]),
        t("Parkour & Freerunning", [
          t("Parkour Shoe"),
        ]),
        t("Rowing Shoe"),
      ], [], { description: "Low-cut sport-specific performance shoes. Ski boots, snowboard boots, ice skating boots, and equestrian boots live under Boots (which is where they morphologically belong)." }),
    ]),

    // ══════════════════════════════════════════════
    //  BOOTS  (covering the ankle or higher)
    // ══════════════════════════════════════════════
    t("Boots", [

      t("Dress & Fashion Boots", [
        t("Chelsea Boot", [], ["Dark Academia","Mod","Quiet Luxury","British"], { origin: "Britain", era: "Victorian", description: "Ankle boot with elastic side panels and a loop pull tab; invented for Queen Victoria." }),
        t("Service Boot", [], ["Heritage","Workwear","Americana"], { origin: "USA (Americana)" }),
        t("Monkey Boot", [], ["British","Mod","Punk"], { origin: "Britain" }),
        t("Chukka Boot", [], ["Preppy","Smart Casual"]),
        t("Desert Boot", [], ["Indie","Mod"], { origin: "Britain", description: "A casual suede chukka with crepe sole, designed by Nathan Clark after WWII-era boots worn in Cairo." }),
        t("Jodhpur Boot", [], ["Equestrian","British"], { origin: "India", description: "An ankle boot secured by a wraparound strap and buckle; originated from Indian riding wear." }),
        t("Beatle Boot", [], ["Mod","60s","Rock"], { origin: "Britain", era: "1960s" }),
        t("Go-Go Boot", [], ["60s","Retro","Mod"], { era: "1960s" }),
        t("Winklepicker Boot", [], ["Gothic","Punk","Mod"], { origin: "Britain", era: "1950s" }),
        t("Platform Boot"),
        t("Demonia Platform", [], ["Goth","Punk","Alternative"]),
        t("Sock Boot", [], ["Minimalist"]),
        t("Harness Boot", [], ["Biker","Rock"]),
        t("Lace-Up Fashion Boot"),
        t("Slouch Boot"),
        t("Fold-Over Boot"),
        t("Ugg / Sheepskin Boot", [], ["Casual","Cozy"], { origin: "Australia" }),
        t("Congress Boot", [], ["Victorian","Historical"], { era: "Victorian", description: "Elastic-sided Victorian boot, a direct predecessor of the modern Chelsea boot." }),
        t("Button Boot", [], ["Victorian","Edwardian","Historical"], { era: "Victorian" }),
        t("Victorian Lace-Up Boot", [], ["Victorian","Historical"], { era: "Victorian" }),
        t("Edwardian Boot", [], [], { era: "Edwardian" }),
        t("Western Fashion Boot"),
        t("Cut-Out Boot"),
      ]),

      t("Tall Fashion Boots", [
        t("Knee-High Boot", [], ["Equestrian","Glam"]),
        t("Over-the-Knee Boot", [], ["Glam","Bohemian"]),
        t("Thigh-High Boot", [], ["Glam","Avant-Garde"]),
        t("Cuissarde", [], ["Avant-Garde"], { origin: "France" }),
      ]),

      t("Work & Utility Boots", [
        t("Work Boot", [], ["Workwear","Rugged"]),
        t("Rigger Boot", [], ["Industrial","Workwear"], { origin: "Britain", description: "A pull-on unlaced steel-toe boot, common in UK and Australian construction and oil-rig work." }),
        t("Logger Boot", [], ["Workwear","Lumberjack"]),
        t("Engineer Boot", [], ["Biker","Americana"], { origin: "USA (Americana)" }),
        t("Steel-Toe Boot", [], ["Utilitarian","Industrial"]),
        t("Composite-Toe Boot"),
        t("Construction Boot"),
        t("Mining Boot"),
        t("Welding Boot"),
        t("Foundry Boot"),
        t("Metatarsal Guard Boot"),
        t("Oilfield Boot"),
        t("Lineworker Boot"),
        t("Pull-On Work Boot"),
        t("Rubber Boot (Generic)", [], ["Utility"]),
        t("Motorcycle Boot", [], ["Biker","Rock"]),
      ]),

      t("Military & Tactical Boots", [
        t("Combat Boot", [], ["Punk","Grunge","Goth","Military"]),
        t("Jungle Boot", [], ["Military"]),
        t("Tactical Boot", [], ["Military","Techwear"]),
        t("Paratrooper Boot"),
        t("Jump Boot"),
        t("Bunny Boot (Extreme Cold)", [], ["Military"], { description: "White vapor-barrier boots for extreme cold, issued to US military; rated to −65 °F." }),
        t("Military Dress Boot"),
        t("Patrol Boot"),
      ]),

      t("Western Boots", [
        t("Cowboy Boot", [], ["Western","Americana","Coastal Cowgirl"], { origin: "USA (Americana)" }),
        t("Roper Boot", [], ["Western","Rodeo"], { origin: "USA (Americana)" }),
        t("Stockman Boot", [], ["Western","Americana"]),
        t("Buckaroo Boot", [], ["Western","Historical"]),
        t("Vaquero Boot", [], ["Western"], { origin: "Mexico" }),
      ], ["Americana"]),

      t("Riding & Equestrian Boots", [
        t("Riding Boot", [], ["Equestrian","Old Money","Quiet Luxury"]),
        t("Dressage Boot"),
        t("Field Boot"),
        t("Paddock Boot"),
        t("Polo Boot", [], ["Equestrian"]),
      ]),

      t("Outdoor & Weather Boots", [
        t("Hiking Boot", [], ["Gorpcore","Outdoorsy"]),
        t("Trekking Boot"),
        t("Mountaineering Boot", [], ["Gorpcore"]),
        t("Backpacking Boot"),
        t("Snow Boot"),
        t("Winter Boot"),
        t("Arctic Boot"),
        t("Moon Boot", [], ["Retro","Ski"], { era: "1970s", origin: "Italy" }),
        t("Rain Boot", [], ["Cottagecore","Preppy"]),
        t("Wellington Boot", [], ["British","Country"], { origin: "Britain", aliases: ["Wellie"] }),
        t("Duck Boot", [], ["Preppy","New England"], { origin: "USA (Americana)" }),
        t("Pac Boot"),
        t("Wading Boot"),
        t("Fishing Boot"),
        t("Ice Boot"),
      ]),

      t("Safety & Emergency Boots", [
        t("Firefighter Boot"),
        t("Wildland Fire Boot"),
        t("Hazmat Boot"),
        t("Electrical Hazard Boot"),
        t("Dielectric Boot"),
        t("Snake-Proof Boot"),
        t("Chainsaw Boot"),
        t("Rescue Boot"),
        t("SWAT Boot"),
        t("Deck Safety Boot"),
        t("Offshore Rig Boot"),
      ]),

      t("Winter Sport Boots", [
        t("Ski Boot"),
        t("Cross-Country Ski Boot"),
        t("Snowboard Boot"),
        t("Ice Skating Boot"),
        t("Hockey Skate"),
        t("Figure Skating Boot"),
        t("Speed Skating Boot"),
        t("Bobsled Shoe"),
      ]),
    ]),

    // ══════════════════════════════════════════════
    //  SANDALS & OPEN FOOTWEAR
    // ══════════════════════════════════════════════
    t("Sandals & Open Footwear", [
      t("Sandals", [
        t("Contoured Footbed Sandal", [
          t("Two-Strap Contoured Sandal"),
          t("Single-Strap Contoured Sandal"),
          t("Three-Strap Contoured Sandal"),
        ], ["Normcore","Casual"], { origin: "Germany", aliases: ["Birkenstock-style"], description: "Cork or cork-latex footbed molded to the foot's shape; made famous by Birkenstock." }),
        t("Gladiator Sandal", [], ["Bohemian","Greco-Roman"]),
        t("Fisherman Sandal", [], ["Retro","Normcore"]),
        t("Sport / Technical Sandal", [
          t("Hiking Sandal", [], ["Gorpcore"]),
        ], ["Gorpcore","Outdoorsy"], { aliases: ["Teva-style","Chaco-style"] }),
        t("Slide", [
          t("Athletic Slide"),
          t("Pool Slide"),
          t("Recovery Slide"),
          t("Fashion Slide"),
        ], ["Athleisure","Casual","Streetwear"]),
        t("Flip-Flop / Thong", [], ["Beach","Casual"]),
        t("Strappy Sandal"),
        t("Platform Sandal", [], ["70s","Retro","Glam"]),
        t("Wedge Sandal", [], ["Bohemian"]),
        t("Heeled Sandal"),
        t("Ankle-Strap Sandal"),
        t("T-Strap Sandal", [], ["Vintage"]),
        t("Lace-Up Sandal", [], ["Bohemian"]),
        t("Toe-Ring Sandal"),
        t("Toe-Loop Sandal"),
        t("Jelly Sandal", [], ["Retro","Y2K"]),
        t("Barefoot Sandal"),
        t("Rope Sandal"),
      ]),
      t("Mules", [
        t("Flat Mule"),
        t("Heeled Mule"),
        t("Clog Mule"),
        t("Loafer Mule"),
        t("Slipper Mule", [], ["Boudoir"]),
        t("Fashion / Statement Mule", [], ["Avant-Garde"]),
      ]),
      t("Slippers", [
        t("House Slipper"),
        t("Moccasin Slipper"),
        t("Scuff"),
        t("Bootie Slipper"),
        t("Sock Slipper"),
        t("Slide Slipper"),
        t("Fleece Slipper"),
        t("Felt Slipper"),
        t("Sheepskin Slipper", [], ["Cozy"]),
        t("Spa / Hotel Slipper"),
        t("Character / Novelty Slipper"),
      ], [], { description: "Indoor/soft slippers. The formal Albert Slipper and Smoking Slipper live under Slip-On Dress Shoes. The Babouche lives under Traditional & Regional → Middle Eastern." }),
    ]),

    // ══════════════════════════════════════════════
    //  TRADITIONAL & REGIONAL FOOTWEAR
    //  Canonical home for items primarily defined by
    //  their cultural identity.
    // ══════════════════════════════════════════════
    t("Traditional & Regional Footwear", [

      t("East Asian", [
        t("Japanese", [
          t("Geta", [], ["Japanese","Traditional"], { origin: "Japan", description: "Elevated wooden sandal with a flat base raised by two teeth; worn with kimono or yukata." }),
          t("Tengu-Geta", [], [], { origin: "Japan" }),
          t("Okobo", [], [], { origin: "Japan", description: "Tall wooden platform sandal worn by maiko apprentices." }),
          t("Zori", [], ["Japanese","Traditional"], { origin: "Japan", description: "Flat-soled thonged sandal, traditionally straw but now often leather, worn with formal kimono." }),
          t("Waraji", [], [], { origin: "Japan" }),
          t("Setta", [], [], { origin: "Japan" }),
          t("Jika-Tabi", [], [], { origin: "Japan", description: "Split-toe work boots with a rubber sole, worn by construction workers and farmers." }),
          t("Tabi", [], [], { origin: "Japan" }),
          t("Koma-Geta", [], [], { origin: "Japan" }),
          t("Ashinaka", [], [], { origin: "Japan" }),
        ]),
        t("Chinese", [
          t("Cloud-Head Shoe (Yuntou Xie)", [], ["Traditional","Ceremonial"], { origin: "China", era: "Ancient" }),
          t("Chinese Opera Shoe", [], ["Theatrical","Traditional"], { origin: "China" }),
          t("Silk Shoe", [], ["Elegant","Luxury"], { origin: "China" }),
          t("Embroidered Shoe", [], ["Folk","Traditional"], { origin: "China" }),
          t("Manchu Platform Shoe", [], ["Historical"], { origin: "China", description: "Qing dynasty platform shoes with a raised central heel, worn by Manchu noblewomen." }),
          t("Tiger Head Shoe", [], ["Folk","Protection","Childhood"], { origin: "China" }),
          t("Lotus Shoe", [], ["Historical"], { origin: "China", description: "Tiny silk shoes worn on bound feet; now a historical artifact of the practice, which ended in the early 20th century." }),
          t("Chinese Cloth Shoe", [], ["Casual","Traditional"], { origin: "China" }),
        ]),
        t("Korean", [
          t("Gomusin", [], [], { origin: "Korea" }),
          t("Jipsin (Straw Shoes)", [], [], { origin: "Korea" }),
          t("Hye", [], [], { origin: "Korea" }),
          t("Taesahye", [], [], { origin: "Korea" }),
          t("Flower Shoe (Korean)", [], [], { origin: "Korea" }),
          t("Danghye", [], [], { origin: "Korea" }),
          t("Hanbok Shoe", [], [], { origin: "Korea" }),
        ]),
        t("Mongolian", [
          t("Gutal Boot", [], [], { origin: "Mongolia" }),
          t("Mongolian Felt Boot", [], [], { origin: "Mongolia" }),
          t("Nomadic Riding Boot", [], [], { origin: "Mongolia" }),
        ]),
      ]),

      t("South Asian", [
        t("Chappal", [], ["South Asian","Traditional"], { origin: "India", description: "The generic everyday South Asian sandal/slipper, with countless regional variants." }),
        t("Jutti", [], ["South Asian","Traditional"], { origin: "India" }),
        t("Punjabi Jutti", [], ["South Asian","Traditional"], { origin: "India" }),
        t("Mojari", [], ["South Asian","Traditional"], { origin: "India" }),
        t("Kolhapuri Sandal", [], ["South Asian","Traditional"], { origin: "India", description: "Hand-crafted leather sandals from Kolhapur, Maharashtra; recognized by UNESCO." }),
        t("Paduka", [], ["South Asian","Historical"], { origin: "India", era: "Ancient" }),
        t("Khussa", [], [], { origin: "Pakistan" }),
        t("Peshawari Sandal", [], [], { origin: "Pakistan" }),
        t("Nagra Shoe", [], [], { origin: "India" }),
      ]),

      t("Southeast Asian", [
        t("Bakya", [], [], { origin: "Philippines" }),
        t("Terompah", [], [], { origin: "Indonesia" }),
        t("Kasut Manik", [], [], { origin: "Malaysia" }),
        t("Thai Court Slipper", [], [], { origin: "Thailand" }),
        t("Vietnamese Wooden Sandal", [], [], { origin: "Vietnam" }),
        t("Balinese Sandal", [], [], { origin: "Indonesia" }),
        t("Javanese Court Slipper", [], [], { origin: "Indonesia" }),
        t("Sarawak Beaded Slipper", [], [], { origin: "Malaysia" }),
      ]),

      t("Central Asian", [
        t("Mahsi Boot", [], [], { origin: "Uzbekistan" }),
        t("Ichigi Boot", [], [], { origin: "Uzbekistan" }),
        t("Kazakh Riding Boot", [], [], { origin: "Kazakhstan" }),
        t("Tatar Boot", [], [], { origin: "Tatar" }),
        t("Nomadic Felt Boot", [], []),
      ]),

      t("Middle Eastern", [
        t("Babouche", [], ["Moroccan","North African"], { origin: "Morocco", description: "Soft leather slip-on slipper, traditionally handcrafted, often brightly dyed and embroidered." }),
        t("Ottoman Slipper", [], [], { origin: "Ottoman" }),
        t("Yemeni Shoe", [], [], { origin: "Yemen" }),
        t("Persian Slipper", [], [], { origin: "Iran" }),
        t("Bedouin Sandal", [], [], { origin: "Arabia" }),
        t("Jerusalem Sandal", [], [], { origin: "Levant" }),
        t("Naal Sandal", [], [], { origin: "Arabia" }),
      ]),

      t("African", [
        t("North African", [
          t("Moroccan Leather Sandal", [], [], { origin: "Morocco" }),
          t("Algerian Slipper", [], [], { origin: "Algeria" }),
          t("Tunisian Leather Slipper", [], [], { origin: "Tunisia" }),
          t("Egyptian Sandal", [], [], { origin: "Egypt" }),
          t("Berber Leather Sandal", [], [], { origin: "Berber" }),
        ]),
        t("West African", [
          t("Yoruba Leather Sandal", [], [], { origin: "Yoruba" }),
          t("Hausa Sandal", [], [], { origin: "Hausa" }),
          t("Fulani Leather Sandal", [], [], { origin: "Fulani" }),
          t("Ghanaian Sandal", [], [], { origin: "Ghana" }),
        ]),
        t("East African", [
          t("Maasai Sandal", [], [], { origin: "Maasai" }),
          t("Ethiopian Leather Sandal", [], [], { origin: "Ethiopia" }),
          t("Kenyan Sandal", [], [], { origin: "Kenya" }),
          t("Somali Sandal", [], [], { origin: "Somalia" }),
        ]),
        t("Central African", [
          t("Forest Sandal"),
          t("Bark Sandal"),
        ]),
        t("Southern African", [
          t("Zulu Sandal", [], [], { origin: "Zulu" }),
          t("Xhosa Sandal", [], [], { origin: "Xhosa" }),
          t("San / Bushmen Sandal", [], [], { origin: "San" }),
        ]),
      ]),

      t("European", [
        t("Wooden Clogs (Traditional)", [
          t("Dutch Wooden Clog", [], ["Dutch","Folk"], { origin: "Netherlands", aliases: ["Klomp"] }),
          t("French Sabot", [], [], { origin: "France" }),
          t("Swedish Clog", [], ["Scandinavian","Folk"], { origin: "Sweden" }),
          t("Danish Clog", [], [], { origin: "Denmark" }),
          t("German Clog", [], [], { origin: "Germany" }),
          t("Spanish Albarca", [], [], { origin: "Spain" }),
          t("English Industrial Clog", [], ["Workwear","Historical"], { origin: "Britain" }),
          t("Norwegian Folk Shoe", [], [], { origin: "Norway" }),
          t("Finnish Winter Shoe", [], [], { origin: "Finland" }),
          t("Traditional Nordic Clog", [], [], { origin: "Scandinavia" }),
        ]),
        t("British Isles", [
          t("Ghillie (Scottish/Irish)", [], ["Celtic","Folk"], { origin: "Scotland" }),
          t("English Patten", [], ["Historical","Victorian"], { era: "Medieval", description: "A wooden or leather overshoe raised on platforms, used to lift the wearer above muddy ground." }),
          t("Morris Dancing Shoe", [], ["Folk","British"], { origin: "Britain" }),
          t("British Folk Shoe", [], [], { origin: "Britain" }),
        ]),
        t("Mediterranean Espadrilles (Regional)", [
          t("Catalan Espadrille", [], [], { origin: "Spain" }),
          t("Basque Espadrille", [], [], { origin: "Spain" }),
          t("Valencian Espadrille", [], [], { origin: "Spain" }),
          t("Pyrenean French Espadrille", [], [], { origin: "France" }),
          t("Portuguese Embroidered Espadrille", [], ["Mediterranean","Folk"], { origin: "Portugal" }),
          t("Italian Luxury Espadrille", [], ["Quiet Luxury"], { origin: "Italy" }),
          t("Alpargata (Catalan/Latin)", [], [], { origin: "Spain" }),
        ]),
        t("Southern European", [
          t("Greek Sandal", [], ["Greek","Traditional"], { origin: "Greece" }),
          t("Tsarouhi", [], ["Greek","Traditional"], { origin: "Greece", description: "Pom-pommed Greek folk shoe, famously worn by the Evzones Presidential Guard." }),
          t("Balkan Opanak", [], ["Balkan","Folk"], { origin: "Balkans", description: "Traditional peasant shoe of the Balkans, made from a single piece of leather with a curled toe." }),
          t("Italian Rural Shoe", [], [], { origin: "Italy" }),
          t("Tyrolean Shoe", [], [], { origin: "Austria" }),
        ]),
        t("Eastern European", [
          t("Russian Lapti", [], ["Eastern European","Historical"], { origin: "Russia", aliases: ["Bast Shoe"], description: "Woven bark peasant footwear of pre-modern Russia and Eastern Europe." }),
          t("Polish Leather Shoe", [], [], { origin: "Poland" }),
          t("Ukrainian Folk Boot", [], [], { origin: "Ukraine" }),
          t("Valenki (Felt Boot)", [], [], { origin: "Russia" }),
          t("Cossack Boot", [], [], { origin: "Russia" }),
          t("Papakha Boot", [], [], { origin: "Caucasus" }),
        ]),
      ]),

      t("Indigenous Americas", [
        t("North American", [
          t("Plains Moccasin", [], [], { origin: "Plains (Indigenous)" }),
          t("Woodland Moccasin", [], [], { origin: "Woodland (Indigenous)" }),
          t("Southwestern Moccasin", [], [], { origin: "Southwestern (Indigenous)" }),
          t("Pacific Northwest Moccasin", [], [], { origin: "Pacific Northwest (Indigenous)" }),
          t("Ojibwe Moccasin", [], [], { origin: "Ojibwe" }),
          t("Navajo Moccasin", [], [], { origin: "Navajo" }),
          t("Apache Moccasin", [], [], { origin: "Apache" }),
        ]),
        t("Central American", [
          t("Huarache", [], ["Mexican","Folk"], { origin: "Mexico", description: "Woven leather sandal of Mexico, with strip-weave construction." }),
          t("Mayan Sandal", [], [], { origin: "Mayan" }),
          t("Aztec Sandal", [], [], { origin: "Aztec" }),
        ]),
        t("South American", [
          t("Andean Sandal", [], [], { origin: "Peru (Andean)" }),
          t("Quechua Sandal", [], [], { origin: "Quechua" }),
          t("Guarani Sandal", [], [], { origin: "Guarani" }),
          t("Amazonian Sandal", [], [], { origin: "Amazonian" }),
        ]),
      ]),

      t("Arctic & Subarctic", [
        t("Mukluk", [], [], { origin: "Inuit (Arctic)", description: "Soft-soled boot of reindeer or seal skin, traditionally worn by Arctic peoples." }),
        t("Kamik", [], [], { origin: "Inuit (Arctic)" }),
        t("Seal Skin Boot", [], [], { origin: "Inuit (Arctic)" }),
        t("Nutukkaat", [], [], { origin: "Sámi" }),
        t("Sámi / Lapland Boot", [], ["Scandinavian","Folk"], { origin: "Sámi" }),
        t("Reindeer Skin Boot", [], [], { origin: "Sámi" }),
        t("Curl-Toe Boot", [], [], { origin: "Sámi" }),
        t("Yupik Boot", [], [], { origin: "Yupik" }),
        t("Siberian Felt Winter Boot", [], [], { origin: "Siberian" }),
        t("Duckbill Boot"),
      ]),

      t("Oceanian", [
        t("Polynesian Woven Sandal", [], [], { origin: "Polynesia" }),
        t("Coconut Fiber Sandal", [], [], { origin: "Polynesia" }),
        t("Melanesian Bark Sandal", [], [], { origin: "Melanesia" }),
        t("Reef Walking Sandal"),
        t("Maori Sandal", [], [], { origin: "Maori" }),
      ]),

      t("Historical Western (Obsolete Forms)", [
        t("Chopine", [], ["Renaissance","Historical"], { era: "Renaissance", origin: "Renaissance Europe", description: "Extreme-platform overshoe of Renaissance Venice, sometimes exceeding 50 cm in height." }),
        t("Poulaine / Crakow", [], ["Medieval","Gothic"], { era: "Medieval", description: "Medieval shoe with an exaggerated pointed toe, sometimes stuffed with moss." }),
        t("Patten", [], ["Medieval","Historical"], { era: "Medieval" }),
        t("Sabaton", [], ["Medieval","Armor"], { era: "Medieval", description: "Plate-armor footwear covering the foot, articulated for mobility." }),
        t("Turnshoe", [], ["Medieval","Historical"], { era: "Medieval" }),
        t("Chausse", [], ["Medieval","Historical"], { era: "Medieval" }),
        t("Buskin", [], ["Classical","Greco-Roman"], { era: "Ancient", origin: "Ancient Greece" }),
        t("Caliga", [], ["Classical","Greco-Roman"], { era: "Ancient", origin: "Ancient Rome", description: "Hobnailed military marching sandal of the Roman legions." }),
        t("Calceus", [], ["Classical","Greco-Roman"], { era: "Ancient", origin: "Ancient Rome" }),
        t("Calcei Patricii", [], [], { era: "Ancient", origin: "Ancient Rome" }),
        t("Carbatina", [], [], { era: "Ancient", origin: "Ancient Rome" }),
        t("Sandalium", [], ["Roman","Historical"], { era: "Ancient", origin: "Ancient Rome" }),
        t("Soccus", [], ["Roman","Historical"], { era: "Ancient", origin: "Ancient Rome" }),
        t("Cothurnus", [], ["Greek","Historical"], { era: "Ancient", origin: "Ancient Greece", description: "High-soled boot worn by Athenian tragic actors to increase stature on stage." }),
      ]),
    ]),

    // ══════════════════════════════════════════════
    //  DANCE FOOTWEAR
    // ══════════════════════════════════════════════
    t("Dance Footwear", [
      t("Ballet", [
        t("Pointe Shoe", [], ["Balletcore"]),
        t("Ballet Slipper", [], ["Balletcore"]),
        t("Demi-Pointe"),
        t("Soft Ballet Shoe", [], ["Balletcore"]),
      ]),
      t("Stage Dance", [
        t("Tap Shoe", [], ["Vintage","Broadway"]),
        t("Jazz Shoe"),
        t("Character Shoe", [], ["Theatre"]),
        t("Flamenco Shoe", [], ["Spanish","Dramatic"], { origin: "Spain" }),
        t("Modern Dance Shoe"),
        t("Folk Dance Shoe"),
        t("Clogging Shoe"),
        t("Irish Hard Shoe", [], ["Irish"], { origin: "Ireland" }),
        t("Irish Soft Shoe", [], ["Irish"], { origin: "Ireland" }),
      ]),
      t("Social Dance", [
        t("Ballroom Shoe", [], ["Elegant"]),
        t("Latin Dance Shoe"),
        t("Salsa Shoe"),
        t("Swing Shoe"),
        t("Tango Shoe"),
        t("Waltz Shoe"),
        t("Bachata Shoe"),
        t("Kizomba Shoe"),
      ]),
    ]),

    // ══════════════════════════════════════════════
    //  PERFORMANCE & COSTUME FOOTWEAR
    // ══════════════════════════════════════════════
    t("Performance & Costume Footwear", [
      t("Theater & Stage", [
        t("Costume Shoe"),
        t("Period Drama Shoe"),
        t("Pantomime Shoe"),
        t("Stage Boot"),
        t("Opera Stage Shoe"),
        t("Elizabethan Stage Shoe"),
        t("Court Costume Shoe"),
      ]),
      t("Circus & Acrobat", [
        t("Trapeze Shoe"),
        t("Tightrope Shoe"),
        t("Clown Shoe"),
        t("Aerialist Shoe"),
        t("Acrobat Slipper"),
        t("Contortion Shoe"),
      ]),
      t("Cosplay & Costume", [
        t("Character Replica"),
        t("Fantasy Costume Boot"),
        t("LARP Shoe"),
        t("Steampunk Boot", [], ["Steampunk"]),
        t("Armor Costume Boot"),
      ]),
      t("Urban Movement & Street Performance", [
        t("Breakdance Shoe"),
        t("Capoeira Shoe"),
        t("Freestyle Dance Sneaker"),
      ]),
    ]),

    // ══════════════════════════════════════════════
    //  MEDICAL & CORRECTIVE FOOTWEAR
    // ══════════════════════════════════════════════
    t("Medical & Corrective Footwear", [
      t("Orthopedic", [
        t("Custom Orthopedic Shoe"),
        t("Prescription Shoe"),
        t("Extra-Depth Shoe"),
        t("Arch-Support Shoe"),
        t("Wide-Fit Medical Shoe"),
        t("Therapeutic Walking Shoe"),
        t("Rocker-Bottom Shoe"),
        t("Heel-Offloading Shoe"),
        t("Posture-Corrective Shoe"),
      ]),
      t("Post-Surgical", [
        t("CAM Boot"),
        t("Fracture Walker"),
        t("Post-Op Shoe"),
        t("Wound Care Shoe"),
        t("Immobilization Boot"),
        t("Recovery Sandal"),
      ]),
      t("Diabetic", [
        t("Seamless Diabetic Shoe"),
        t("Pressure-Relief Shoe"),
        t("Neuropathy Shoe"),
        t("Diabetic House Shoe"),
        t("Offloading Diabetic Shoe"),
      ]),
      t("Pediatric", [
        t("Clubfoot Orthopedic Shoe"),
        t("Flatfoot Support Shoe"),
        t("Developmental Support Shoe"),
        t("Ankle-Foot Orthosis (AFO) Shoe"),
      ]),
      t("Rehabilitation", [
        t("Gait Training Shoe"),
        t("Balance Training Shoe"),
        t("Prosthetic Training Shoe"),
        t("Post-Stroke Rehabilitation Shoe"),
      ]),
      t("Accessibility", [
        t("Adaptive Shoe"),
        t("Magnetic Closure Shoe"),
        t("One-Hand Shoe"),
        t("Wheelchair-Compatible Shoe"),
        t("Sensory-Sensitive Shoe"),
        t("Slip-On Adaptive Shoe"),
        t("Expandable Upper Shoe"),
        t("Braced Orthotic Shoe"),
      ]),
      t("Pain-Relief", [
        t("Plantar Fasciitis Shoe"),
        t("Arthritis Relief Shoe"),
        t("Heel Cushion Shoe"),
        t("Shock-Absorbing Therapeutic Shoe"),
        t("Neuroma Relief Shoe"),
      ]),
    ]),

    // ══════════════════════════════════════════════
    //  PROTECTIVE & SAFETY FOOTWEAR
    // ══════════════════════════════════════════════
    t("Protective & Safety Footwear", [
      t("Industrial", [
        t("Slip-Resistant Work Shoe"),
        t("Puncture-Resistant Shoe"),
        t("Insulated Safety Shoe"),
        t("High-Voltage Electrical Shoe"),
        t("Cut-Resistant Shoe"),
      ]),
      t("Emergency Response", [
        t("EMS Shoe"),
        t("Paramedic Shoe"),
        t("Rescue Shoe"),
        t("Search-and-Rescue Shoe"),
      ]),
      t("Law Enforcement", [
        t("Police Duty Shoe"),
        t("Tactical Patrol Shoe"),
        t("Mounted Police Shoe"),
        t("Riot Control Shoe"),
      ]),
      t("Chemical & Hazard", [
        t("Biohazard Shoe"),
        t("Radiation Shoe"),
        t("Cleanroom Shoe"),
        t("Lab Safety Shoe"),
        t("Lead Shielding Shoe"),
      ]),
      t("Agricultural", [
        t("Farming Shoe"),
        t("Forestry Shoe"),
      ]),
      t("Medical Safety", [
        t("Surgical Shoe"),
        t("Healthcare Professional Shoe"),
        t("Sterile Room Shoe"),
        t("Anti-Slip Medical Shoe"),
        t("Hospital Clog"),
        t("Anti-Microbial Medical Shoe"),
      ]),
      t("Electrical & Static", [
        t("Anti-Static Shoe"),
        t("Spark-Resistant Shoe"),
      ]),
    ], [], { description: "Low-cut protective/safety footwear. Protective BOOTS (firefighter, hazmat, steel-toe work, combat, etc.) live under Boots." }),

    // ══════════════════════════════════════════════
    //  WATER & AMPHIBIOUS FOOTWEAR
    // ══════════════════════════════════════════════
    t("Water & Amphibious Footwear", [
      t("Water Shoe"),
      t("Aqua Sock"),
      t("Diving / Aquatic Booties", [
        t("Scuba Bootie"),
        t("Freediving Bootie"),
        t("Snorkeling Bootie"),
        t("Neoprene Dive Boot"),
      ]),
      t("Surf Bootie"),
      t("Reef Bootie"),
      t("Kayak / Canoe Shoe"),
      t("Whitewater Shoe"),
      t("Performance Boat Shoe", [], ["Nautical"]),
      t("Sailing Shoe"),
      t("Fly Fishing Shoe"),
      t("Marsh / Swamp Shoe"),
      t("Bog Shoe"),
      t("Amphibious Hybrid Shoe", [
        t("Drainage Amphibious Shoe"),
        t("Convertible Water-Land Shoe"),
        t("Quick-Dry Hybrid Shoe"),
      ]),
    ]),

    // ══════════════════════════════════════════════
    //  EXTREME ENVIRONMENT FOOTWEAR
    // ══════════════════════════════════════════════
    t("Extreme Environment Footwear", [
      t("Arctic & Polar", [
        t("Polar Expedition Boot"),
        t("Tundra Boot"),
        t("Glacier Boot"),
      ]),
      t("Desert & Arid", [
        t("Desert Travel Boot"),
        t("Sand Walking Shoe"),
        t("Dune Trekking Shoe"),
        t("Bedouin Travel Sandal"),
      ]),
      t("High-Altitude", [
        t("Alpine Climbing Boot"),
        t("Ice Climbing Boot"),
        t("Summit Boot"),
        t("Expedition Double Boot"),
      ]),
      t("Jungle & Rainforest", [
        t("Tropical Hiking Boot"),
        t("Insect-Protection Boot"),
        t("Anti-Leech Jungle Boot"),
      ]),
      t("Geothermal & Volcanic", [
        t("Lava Terrain Shoe"),
        t("Volcanic Hiking Boot"),
        t("Geothermal Boot"),
      ]),
      t("Cave & Subterranean", [
        t("Speleology Boot"),
        t("Cave Exploration Boot"),
      ]),
      t("Long-Distance Expedition", [
        t("Multi-Day Trekking Boot"),
        t("Endurance Walking Boot"),
        t("Survival Bushcraft Boot"),
      ]),
    ]),

    // ══════════════════════════════════════════════
    //  BAREFOOT & MINIMALIST FOOTWEAR
    // ══════════════════════════════════════════════
    t("Barefoot & Minimalist Footwear", [
      t("True Barefoot", [
        t("Skin Sock Shoe"),
        t("Foot Glove"),
        t("Sock Shoe"),
      ]),
      t("Toe Shoe", [
        t("Five-Toe Shoe"),
        t("Toe Pocket Running Shoe"),
      ]),
      t("Minimalist Running Shoe"),
      t("Minimalist Walking Shoe"),
      t("Minimalist Hiking Shoe"),
      t("Minimalist Sandal"),
      t("Zero-Drop Shoe"),
      t("Grounding / Earthing Shoe"),
    ], ["Minimalist"]),

    // ══════════════════════════════════════════════
    //  LUXURY & CEREMONIAL FOOTWEAR
    // ══════════════════════════════════════════════
    t("Luxury & Ceremonial Footwear", [
      t("Haute Couture", [
        t("Runway Couture Shoe"),
        t("Atelier-Made Shoe"),
        t("Sculptural Couture Shoe"),
        t("Couture Exhibition Piece"),
      ]),
      t("Royal & State", [
        t("Coronation Shoe"),
        t("Ceremonial Court Shoe"),
        t("Palace Slipper"),
        t("Diplomatic Dress Shoe"),
        t("Investiture Shoe"),
        t("State Ceremony Boot"),
        t("Royal Riding Boot"),
      ]),
      t("Evening Formal", [
        t("Tuxedo Shoe"),
        t("Formal Ballroom Shoe"),
        t("Red Carpet Shoe"),
        t("Bridal Heel"),
        t("Bridal Pump"),
        t("Groom Formal Shoe"),
        t("Black-Tie Pump"),
        t("White-Tie Opera Pump"),
      ]),
      t("Bespoke Construction", [
        t("Hand-Lasted Shoe"),
        t("Custom-Fitted Formal"),
        t("Made-to-Measure Shoe"),
      ]),
      t("Personalized Luxury", [
        t("Monogram Shoe"),
        t("Heritage Bespoke"),
        t("Custom-Embellished Shoe"),
        t("One-of-a-Kind Luxury Shoe"),
      ]),
      t("Prestige Materials", [
        t("Alligator Leather Shoe"),
        t("Ostrich Leather Shoe"),
        t("Snakeskin Shoe"),
        t("Silk Formal Shoe"),
        t("Jewel-Embellished Shoe"),
        t("Velvet Formal Shoe"),
        t("Gold-Thread Embroidered Shoe"),
      ]),
      t("Religious & Spiritual", [
        t("Buddhist Monastic Sandal"),
        t("Hindu Ritual Sandal"),
        t("Christian Liturgical Shoe"),
        t("Islamic Prayer Sandal"),
        t("Shinto Ceremonial Geta"),
        t("Monastic Footwear"),
      ]),
      t("Wedding Ritual", [
        t("Cultural Wedding Shoe"),
        t("Henna Ceremony Shoe"),
        t("Traditional Bridal"),
        t("Wedding Dance Shoe"),
        t("Ceremonial Groom Shoe"),
      ]),
      t("Funeral & Memorial", [
        t("Funeral Dress Shoe"),
        t("Memorial Ceremony Shoe"),
      ]),
      t("Rites of Passage", [
        t("Initiation Shoe"),
        t("Coming-of-Age Shoe"),
        t("Pilgrimage Shoe"),
      ]),
      t("Military Honor", [
        t("Parade Dress Boot"),
        t("Honor Guard Boot"),
        t("Ceremonial Officer Boot"),
        t("Drill Ceremony Boot"),
      ]),
      t("Festival & Carnival", [
        t("Carnival Shoe"),
        t("Masquerade Shoe"),
        t("Festival Parade Shoe"),
      ]),
      t("Collectible", [
        t("Museum Display Shoe"),
        t("Art Installation Shoe"),
        t("Archive Revival"),
        t("Collector Edition"),
        t("Designer Anniversary Edition"),
        t("Historic Replica Shoe"),
      ]),
    ], ["Quiet Luxury","Elegant"]),

    // ══════════════════════════════════════════════
    //  EXPERIMENTAL & FUTURISTIC FOOTWEAR
    // ══════════════════════════════════════════════
    t("Experimental & Futuristic Footwear", [
      t("Smart Footwear", [
        t("Fitness Tracking Shoe"),
        t("Gait Analysis Shoe"),
        t("GPS-Enabled Shoe"),
        t("App-Controlled Shoe"),
        t("Haptic Navigation Shoe"),
        t("Health Monitoring Shoe"),
        t("Fall-Detection Shoe"),
        t("AI-Powered Shoe"),
      ]),
      t("Self-Adjusting", [
        t("Self-Lacing Shoe"),
        t("Shape-Memory Shoe"),
        t("Auto-Tightening Shoe"),
        t("Adaptive Fit Shoe"),
        t("Pressure-Adaptive Shoe"),
        t("Self-Cleaning Shoe"),
        t("Self-Repairing Shoe"),
      ]),
      t("Sensory Footwear", [
        t("Heated Shoe"),
        t("Cooling Shoe"),
        t("Scent-Emitting Shoe"),
        t("Sound-Emitting Shoe"),
        t("LED / Light-Up Shoe"),
        t("Glow-in-the-Dark Shoe"),
      ]),
      t("Powered", [
        t("Motor-Assisted Walking Shoe"),
        t("Exoskeleton-Compatible Shoe"),
        t("Powered Exosuit Boot"),
        t("Jump-Assisted Shoe"),
        t("Energy-Harvesting Shoe"),
      ]),
      t("Advanced Materials", [
        t("Carbon Fiber Shoe"),
        t("Graphene Shoe"),
        t("3D-Printed Shoe"),
        t("Biofabricated Shoe"),
        t("Self-Healing Shoe"),
        t("Energy-Return Shoe"),
        t("Aerogel Insulated Shoe"),
        t("Transparent Polymer Shoe"),
      ]),
      t("Eco-Fabricated", [
        t("Mycelium Leather Shoe", [], ["Sustainable"]),
        t("Algae Shoe"),
        t("Ocean Plastic Knit"),
        t("Plant Leather Shoe"),
        t("Biodegradable Shoe"),
        t("Recycled Rubber Shoe"),
        t("Closed-Loop Recyclable Shoe"),
      ]),
      t("Modular", [
        t("Interchangeable-Sole Shoe"),
        t("Detachable-Upper Shoe"),
        t("Convertible Boot-to-Shoe"),
        t("Snap-On Skin Sneaker"),
        t("Replaceable-Component Shoe"),
        t("Expandable-Size Shoe"),
      ]),
      t("Space", [
        t("Spacewalk Boot"),
        t("Lunar Surface Boot"),
        t("Zero-Gravity Shoe"),
        t("Orbital Station Shoe"),
        t("Mars Surface Boot"),
        t("Radiation-Shielded Boot"),
      ]),
      t("Speculative", [
        t("Anti-Gravity Concept"),
        t("Hover Shoe Concept"),
        t("Holographic Shoe"),
        t("AI-Controlled Shoe"),
        t("Liquid-Based Concept"),
        t("Neural Interface Shoe"),
      ]),
    ], ["Futuristic","Techwear"]),

    // ══════════════════════════════════════════════
    //  NOVELTY & CONCEPTUAL FOOTWEAR
    // ══════════════════════════════════════════════
    t("Novelty & Conceptual Footwear", [
      t("Artistic & Sculptural", [
        t("Wearable Art Shoe"),
        t("Sculpture Shoe"),
        t("Gallery Exhibition Shoe"),
        t("Surrealist Concept Shoe"),
        t("Dadaist Shoe"),
        t("Abstract Form Shoe"),
      ]),
      t("Absurd & Humor", [
        t("Oversized Shoe"),
        t("Cartoon Shoe"),
        t("Inflatable Shoe"),
        t("Animal-Shaped Shoe"),
        t("Food-Shaped Shoe"),
        t("Gag Shoe"),
      ]),
      t("Statement & Protest", [
        t("Political Message Shoe"),
        t("Activist Shoe"),
        t("Slogan Shoe"),
        t("Satirical Shoe"),
      ]),
      t("Pop Culture", [
        t("Movie Replica Shoe"),
        t("Anime Shoe"),
        t("Video Game Shoe"),
        t("Music Icon Shoe"),
        t("Comic Book Shoe"),
        t("TV Series Replica Shoe"),
        t("Celebrity Signature Shoe"),
      ]),
      t("Festival", [
        t("Burning Man Shoe"),
        t("Music Festival Shoe"),
        t("Light-Up Event Shoe"),
      ]),
      t("Extreme Platform", [
        t("Stilt Shoe"),
        t("Tower Heel"),
        t("Architectural Platform"),
      ]),
    ], ["Avant-Garde","Art"]),

    // ══════════════════════════════════════════════
    //  ANIMAL & NON-HUMAN FOOTWEAR
    // ══════════════════════════════════════════════
    t("Animal & Non-Human Footwear", [
      t("Domestic", [
        t("Dog Boot", [
          t("Winter Dog Boot"),
          t("Hiking Dog Boot"),
          t("Paw Protection Boot"),
          t("Waterproof Dog Boot"),
        ]),
        t("Cat Paw Protector"),
        t("Horse Hoof Boot", [
          t("Therapeutic Hoof Boot"),
          t("Trail Hoof Boot"),
          t("Recovery Hoof Boot"),
        ]),
        t("Rabbit Shoe"),
        t("Livestock Hoof Boot"),
        t("Goat Hoof Boot"),
        t("Sheep Hoof Protector"),
      ]),
      t("Working Animal", [
        t("Sled Dog Boot"),
        t("Police K9 Boot"),
        t("Guide Dog Shoe"),
        t("Military Working Dog Boot"),
        t("Search-and-Rescue Dog Boot"),
      ]),
      t("Medical Animal", [
        t("Orthopedic Dog Boot"),
        t("Wound Protection Boot"),
        t("Hoof Recovery Boot"),
      ]),
      t("Exotic", [
        t("Camel Foot Protection"),
        t("Elephant Hoof Shoe"),
        t("Bird Talon Protector"),
        t("Zoo Animal Protective Boot"),
      ]),
      t("Speculative", [
        t("Robot Foot Pad"),
        t("Sci-Fi Creature Boot"),
        t("Quadruped Robot Boot"),
        t("Alien Footwear Concept"),
      ]),
    ]),

    // ══════════════════════════════════════════════
    //  ACCESSORIES & COMPONENTS
    //  Worn WITH shoes or attached to them. Care
    //  products (polish, horn, trees) are out of scope.
    // ══════════════════════════════════════════════
    t("Accessories & Components", [
      t("Protective Overlayers", [
        t("Galosh"),
        t("Rubber Overshoe"),
        t("Winter Overshoe"),
        t("Gaiter", [], ["Outdoorsy","Gorpcore"]),
        t("Spat", [], ["Historical","Dandy"], { era: "Edwardian" }),
        t("Shoe Cover"),
        t("Rain Shoe Cover"),
      ]),
      t("Traction Add-Ons", [
        t("Crampon"),
        t("Ice Cleat"),
        t("Spike Attachment"),
        t("Snow Traction Chain"),
        t("Mud Grip Attachment"),
      ]),
      t("Augmentations", [
        t("Detachable Spur", [], ["Western"]),
        t("Heel Protector"),
        t("Toe Guard"),
        t("Heel Stabilizer"),
        t("Ankle Support Attachment"),
        t("Shoe Lift Attachment"),
      ]),
      t("Decorative", [
        t("Shoe Charm (Jibbitz-type)"),
        t("Decorative Buckle"),
        t("Shoe Bow"),
        t("Ankle Chain"),
      ]),
      t("Replacement Components", [
        t("Replacement Laces"),
        t("Replacement Buckle"),
        t("Replacement Strap"),
        t("Replacement Sole"),
        t("Replacement Insole"),
        t("Replacement Heel"),
      ]),
      t("Orthotic Inserts", [
        t("Orthotic Insole"),
        t("Arch Support Insert"),
        t("Heel Cup"),
        t("Metatarsal Pad"),
        t("Gel Cushion Insert"),
        t("Shock Absorption Insert"),
        t("Heel Lift Insert"),
        t("Energy Return Insert"),
      ]),
      t("Disposable", [
        t("Surgical Bootie"),
        t("Cleanroom Cover"),
        t("Hotel Disposable Slipper"),
        t("Visitor Shoe Cover"),
        t("Event Disposable Shoe"),
      ]),
      t("Portable / Emergency", [
        t("Foldable Emergency Flat"),
        t("Foldable Travel Shoe"),
        t("Emergency Flip-Flop"),
        t("Compact Backup Shoe"),
        t("Packable Rain Boot"),
      ]),
    ]),

    // ══════════════════════════════════════════════
    //  EDGE CASES & PROTOTYPES
    // ══════════════════════════════════════════════
    t("Edge Cases & Prototypes", [
      t("Structural Edge Cases", [
        t("Elevator Shoe"),
        t("Invisible Shoe"),
        t("Multi-Functional Shoe"),
        t("Convertible Shoe"),
        t("Split-Structure Shoe"),
        t("Inside-Out Wearable Shoe"),
        t("Non-Symmetrical Pair Shoe"),
        t("Single-Foot Concept Shoe"),
      ]),
      t("Prototype & Development", [
        t("Concept Prototype Shoe"),
        t("Speculative Design Shoe"),
        t("Experimental Material Shoe"),
      ]),
    ]),

  ]),
]; };
