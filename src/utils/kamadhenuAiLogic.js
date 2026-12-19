import {
  MENU_ITEMS,
  CATEGORIES,
  FREE_SAMPLES,
  CUSTOMER_REVIEWS,
  PHONE_NUMBER,
  DISPLAY_PHONE,
} from '../data/menuData.js';

export const UNAVAILABLE_REPLY = 'Sorry, this item is not available in Kamadhenu';

const ITEM_ALIASES = {
  'besan-laddu': ['besan laddu', 'besan ladoo', 'besan', 'senaga pindi laddu'],
  'dry-fruit-laddu': ['dry fruit laddu', 'dry fruits laddu', 'dryfruit laddu', 'dry fruit'],
  'sesame-laddu': ['sesame laddu', 'nuvvula laddu', 'til laddu', 'sesame'],
  'boondi-laddu': ['boondi laddu', 'boondi ladoo', 'boondi'],
  'garijalu': ['garijalu', 'kajjikayalu', 'kajjikaya', 'gujiya'],
  'murmura-laddu': ['murmura laddu', 'mumura laddu', 'murmura', 'maramarala laddu', 'puffed rice laddu'],
  'shankarpali': ['shankarpali', 'shakkarpara', 'shankar pali'],
  'murukkulu': ['murukkulu', 'murkulu', 'chakralu', 'jantikalu'],
  'homemade-mixture': ['homemade mixture', 'mixture', 'kara mixture'],
  'namakpara': ['namakpara', 'namak para'],
  'appalu': ['chekkalu', 'appalu', 'rice crackers'],
  'sev-namkeen': ['sev namkeen', 'sev'],
  'karampusa': ['karampusa', 'karapusa', 'kara poosa'],
  'tomato-pickle': ['tomato pickle', 'tamato pickle', 'tomato thokku', 'thokku', 'tomato'],
  'mango-pickle': ['avakaya mango pickle', 'avakaya', 'mango pickle', 'mango'],
  'lemon-pickle': ['lemon pickle', 'nimmakaya', 'nimmakaya pickle', 'lemon', 'lime pickle'],
  'pandu-mirapakaya-pickle': ['pandu mirapakaya pickle', 'pandu mirapakaya', 'pandu mirchi', 'red chili pickle'],
  'chicken-pickle-bone': ['chicken pickle with bone', 'bone chicken pickle', 'chicken bone pickle', 'with bone chicken'],
  'chicken-pickle-boneless': ['chicken pickle boneless', 'boneless chicken pickle', 'boneless chicken'],
  'egg-pickle': ['egg pickle', 'kodi guddu', 'kodi guddu pickle'],
  'ellipaya-karam-podi': ['ellipaya karam podi', 'ellipaya podi', 'ellipaya karam', 'ellipaya', 'garlic podi'],
  'nuvvula-karam-podi': ['nuvvula karam podi', 'nuvulu karam podi', 'nuvvula podi', 'nuvvula karam', 'sesame podi'],
  'karivepaku-podi': ['karivepaku podi', 'karvepaku podi', 'karivepaku', 'curry leaf podi'],
  'kobari-karam-podi': ['kobari karam podi', 'kobari podi', 'kobbari podi', 'coconut podi'],
  'flaxseed-podi': ['flaxseed podi', 'flax seed podi', 'flaxseed', 'avisi ginjala'],
};

const KNOWN_UNAVAILABLE_FOOD_WORDS = [
  'mutton', 'prawn', 'prawns', 'shrimp', 'fish', 'crab', 'gongura', 'amla', 'usirikaya',
  'garlic pickle', 'ginger pickle', 'allam pickle', 'kaju katli', 'kaju barfi', 'gulab jamun',
  'rasgulla', 'mysore pak', 'jalebi', 'peda', 'barfi', 'halwa', 'pootharekulu', 'ariselu',
  'bobbatlu', 'gavvalu', 'sunnundalu', 'kobbari laddu', 'rava laddu', 'motichoor',
  'samosa', 'kachori', 'boondi mixture', 'chivda', 'pakodi', 'chakodi',
  'idli podi', 'sambar podi', 'rasam podi', 'kandi podi', 'paruppu podi', 'munagaku podi',
  'paneer', 'biryani', 'pizza', 'burger', 'cake', 'chocolate', 'cookie', 'cookies',
];

export function normalizeText(text = '') {
  return String(text)
    .toLowerCase()
    .replace(/[^\w\s./-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function parseVariantAmount(label) {
  const clean = String(label).toLowerCase().trim();
  const kgMatch = clean.match(/^(\d+(?:\.\d+)?)\s*kg$/);
  if (kgMatch) return { unit: 'g', amount: Math.round(parseFloat(kgMatch[1]) * 1000) };
  const gMatch = clean.match(/^(\d+(?:\.\d+)?)\s*g(?:m|ms|rams?)?$/);
  if (gMatch) return { unit: 'g', amount: Math.round(parseFloat(gMatch[1])) };
  const pcsMatch = clean.match(/^(\d+)\s*pcs?$/);
  if (pcsMatch) return { unit: 'pcs', amount: parseInt(pcsMatch[1], 10) };
  return null;
}

export function parseRequestedQuantities(message) {
  const text = normalizeText(message);
  const quantities = [];

  const patterns = [
    {
      regex: /(?:(\d+)\s*(?:x|packs?\s+of)\s+)?(?:half\s*(?:a\s*)?(?:kg|kilo|kilogram)|1\/2\s*(?:kg|kilo)|0\.5\s*kg)\b/gi,
      resolve: (m) => ({ unit: 'g', amount: 500, label: '500g (Half kg)', multiplier: m[1] ? parseInt(m[1], 10) : 1 }),
    },
    {
      regex: /(?:(\d+)\s*(?:x|packs?\s+of)\s+)?(?:quarter\s*(?:kg|kilo)|1\/4\s*(?:kg|kilo)|0\.25\s*kg)\b/gi,
      resolve: (m) => ({ unit: 'g', amount: 250, label: '250g', multiplier: m[1] ? parseInt(m[1], 10) : 1 }),
    },
    {
      regex: /(?:(\d+)\s*(?:x|packs?\s+of)\s+)?(?:3\/4\s*(?:kg|kilo)|0\.75\s*kg)\b/gi,
      resolve: (m) => ({ unit: 'g', amount: 750, label: '750g', multiplier: m[1] ? parseInt(m[1], 10) : 1 }),
    },
    {
      regex: /(?:(\d+)\s*(?:x|packs?\s+of)\s+)?(\d+(?:\.\d+)?)\s*(?:kg|kgs|kilo|kilos|kilogram|kilograms)\b/gi,
      resolve: (m) => {
        const kgVal = parseFloat(m[2]);
        const grams = Math.round(kgVal * 1000);
        return {
          unit: 'g',
          amount: grams,
          label: `${kgVal} kg`,
          multiplier: m[1] ? parseInt(m[1], 10) : 1,
        };
      },
    },
    {
      regex: /(?:(\d+)\s*(?:x|packs?\s+of)\s+)?(\d+(?:\.\d+)?)\s*(?:g|gm|gms|gram|grams)\b/gi,
      resolve: (m) => {
        const grams = Math.round(parseFloat(m[2]));
        return {
          unit: 'g',
          amount: grams,
          label: `${grams}g`,
          multiplier: m[1] ? parseInt(m[1], 10) : 1,
        };
      },
    },
    {
      regex: /(?:(\d+)\s*(?:x|packs?\s+of)\s+)?(\d+)\s*(?:pcs|pc|pieces|piece)\b/gi,
      resolve: (m) => {
        const pcs = parseInt(m[2], 10);
        return {
          unit: 'pcs',
          amount: pcs,
          label: `${pcs} pcs`,
          multiplier: m[1] ? parseInt(m[1], 10) : 1,
        };
      },
    },
  ];

  const occupied = [];
  for (const { regex, resolve } of patterns) {
    let match;
    while ((match = regex.exec(text)) !== null) {
      const start = match.index;
      const end = start + match[0].length;
      const overlaps = occupied.some(([s, e]) => start < e && end > s);
      if (overlaps) continue;
      const resolved = resolve(match);
      if (resolved.amount > 0) {
        occupied.push([start, end]);
        quantities.push({ ...resolved, index: start });
      }
    }
  }

  quantities.sort((a, b) => a.index - b.index);
  return quantities;
}

export function findExactPackCombination(variants, targetAmount, unit) {
  const parsed = variants
    .map((v) => ({ ...v, parsed: parseVariantAmount(v.label) }))
    .filter((v) => v.parsed && v.parsed.unit === unit)
    .sort((a, b) => a.parsed.amount - b.parsed.amount);

  if (parsed.length === 0) return null;

  // Exact single variant check
  const direct = parsed.find((v) => v.parsed.amount === targetAmount);
  if (direct) {
    return {
      mode: 'exact_variant',
      packs: [{ label: direct.label, price: direct.price, count: 1 }],
      totalPrice: direct.price,
    };
  }

  // Exact pack sum via DP (minimizing number of packs, then price)
  const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
  const step = parsed.reduce((acc, v) => gcd(acc, v.parsed.amount), parsed[0].parsed.amount);

  if (targetAmount % step === 0 && targetAmount <= 20000) {
    const scaledTarget = targetAmount / step;
    const dp = new Array(scaledTarget + 1).fill(null);
    dp[0] = { count: 0, price: 0, prev: -1, variant: null };

    for (let s = 1; s <= scaledTarget; s++) {
      for (const v of parsed) {
        const vStep = v.parsed.amount / step;
        if (s >= vStep && dp[s - vStep]) {
          const candCount = dp[s - vStep].count + 1;
          const candPrice = dp[s - vStep].price + v.price;
          const cur = dp[s];
          if (!cur || candCount < cur.count || (candCount === cur.count && candPrice < cur.price)) {
            dp[s] = { count: candCount, price: candPrice, prev: s - vStep, variant: v };
          }
        }
      }
    }

    if (dp[scaledTarget]) {
      const counts = new Map();
      let cursor = scaledTarget;
      while (cursor > 0 && dp[cursor]?.variant) {
        const v = dp[cursor].variant;
        const existing = counts.get(v.label) || { label: v.label, price: v.price, count: 0 };
        existing.count += 1;
        counts.set(v.label, existing);
        cursor = dp[cursor].prev;
      }
      return {
        mode: 'pack_combo',
        packs: Array.from(counts.values()),
        totalPrice: dp[scaledTarget].price,
      };
    }
  }

  // Proportional rate from closest smaller-or-equal reference pack (or smallest pack)
  const refPack = [...parsed].reverse().find((v) => v.parsed.amount <= targetAmount) || parsed[0];
  const proportionalPrice = Math.round((refPack.price / refPack.parsed.amount) * targetAmount);
  return {
    mode: 'custom_weight_estimate',
    packs: [],
    referenceVariant: refPack,
    totalPrice: proportionalPrice,
  };
}

export function calculateItemQuote(item, qtySpec) {
  if (!item.isAvailable) {
    return {
      item,
      available: false,
      requested: qtySpec,
      message: UNAVAILABLE_REPLY,
    };
  }

  const itemUnit = parseVariantAmount(item.variants[0].label)?.unit || 'g';

  if (!qtySpec) {
    return {
      item,
      available: true,
      requested: null,
      variants: item.variants,
    };
  }

  if (qtySpec.unit !== itemUnit) {
    return {
      item,
      available: true,
      unitMismatch: true,
      expectedUnit: itemUnit,
      requested: qtySpec,
      variants: item.variants,
    };
  }

  const multiplier = qtySpec.multiplier || 1;
  const combo = findExactPackCombination(item.variants, qtySpec.amount, itemUnit);
  if (!combo) {
    return { item, available: true, requested: qtySpec, variants: item.variants };
  }

  const scaledPacks = combo.packs.map((p) => ({ ...p, count: p.count * multiplier }));
  return {
    item,
    available: true,
    requested: qtySpec,
    mode: combo.mode,
    packs: scaledPacks,
    referenceVariant: combo.referenceVariant,
    unitTotalPrice: combo.totalPrice,
    totalPrice: combo.totalPrice * multiplier,
  };
}

export function findMentionedItems(message) {
  const norm = normalizeText(message);
  const matches = [];

  // Generic "chicken pickle" check when neither "bone" nor "boneless" is specified
  const mentionsChickenPickle =
    /\bchicken\s*(?:pickle|achaar|pachadi)?\b/i.test(norm) &&
    !/\bboneless\b/i.test(norm) &&
    !/\bwith\s*bone\b|\bbone\b/i.test(norm);

  if (mentionsChickenPickle) {
    const bone = MENU_ITEMS.find((i) => i.id === 'chicken-pickle-bone');
    const boneless = MENU_ITEMS.find((i) => i.id === 'chicken-pickle-boneless');
    if (bone) matches.push(bone);
    if (boneless) matches.push(boneless);
  }

  for (const item of MENU_ITEMS) {
    if (matches.some((m) => m.id === item.id)) continue;
    const aliases = ITEM_ALIASES[item.id] || [item.name.toLowerCase()];
    const matched = aliases.some((alias) => {
      const escaped = alias.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return new RegExp(`\\b${escaped}\\b`, 'i').test(norm);
    });
    if (matched) {
      matches.push(item);
    }
  }

  return matches;
}

export function detectUnavailableProductQuery(message, matchedItems) {
  const norm = normalizeText(message);

  // If only unavailable items in MENU_ITEMS matched (e.g., Lemon Pickle)
  if (matchedItems.length > 0 && matchedItems.every((i) => !i.isAvailable)) {
    return true;
  }

  // If no catalog item matched, check if user is asking for a food product Kamadhenu doesn't carry
  if (matchedItems.length === 0) {
    const hitsKnownUnavailableFood = KNOWN_UNAVAILABLE_FOOD_WORDS.some((word) => {
      const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return new RegExp(`\\b${escaped}\\b`, 'i').test(norm);
    });
    if (hitsKnownUnavailableFood) {
      return true;
    }

    // Also detect generic product availability/price questions like "do you have X", "price of X", "X 500g"
    const productAskPattern =
      /(?:do you (?:have|sell|make)|is .+ available|price of|rate of|cost of|want to order|order\s+\d)/i.test(norm);
    const generalCatalogWords =
      /\b(menu|items|products|sweets|snacks|pickles|podi|podis|laddu|laddus|sample|samples|cart|order|delivery|shipping|bulk|whatsapp|call|phone|contact|veg|non-veg|non veg|price|prices|under|below|above|best|bestseller|popular|reviews|rating)\b/i.test(
        norm
      );

    if (productAskPattern && !generalCatalogWords) {
      return true;
    }
  }

  return false;
}

export function buildMenuContextSnapshot(cartState = {}) {
  const catalogLines = MENU_ITEMS.map((item) => {
    const stock = item.isAvailable ? 'IN_STOCK' : 'OUT_OF_STOCK';
    const type = item.isVeg ? 'Veg' : 'Non-Veg';
    const variants = item.variants.map((v) => `${v.label}: ₹${v.price}`).join(', ');
    return `- ${item.name} [id:${item.id}] | Category: ${item.category} | ${type} | Stock: ${stock} | Rating: ${item.rating}/5 (${item.reviewsCount} reviews) | Packs: ${variants} | Desc: ${item.desc}`;
  }).join('\n');

  const sampleLines = FREE_SAMPLES.map(
    (s) => `- ${s.name} (${s.weight}) — ${s.tag}`
  ).join('\n');

  const reviewLines = CUSTOMER_REVIEWS.map(
    (r) => `- ${r.name} (${r.location}, ${r.rating}/5 on ${r.item}): "${r.comment}"`
  ).join('\n');

  const cartItems = Array.isArray(cartState.items) ? cartState.items : [];
  const cartTotal = Number(cartState.totalAmount || 0);
  const cartSummary =
    cartItems.length > 0
      ? `Current User Cart (${cartItems.length} line items, Total: ₹${cartTotal}, Minimum Order ₹500 & Free Sample Unlocked: ${
          cartTotal >= 500 ? 'YES' : `NO - needs ₹${500 - cartTotal} more`
        }, Selected Sample: ${cartState.selectedSample || 'None'}):\n` +
        cartItems
          .map((c) => `  • ${c.name} (${c.variantLabel}) x ${c.quantity} = ₹${c.price * c.quantity}`)
          .join('\n')
      : 'Current User Cart: Empty (₹0).';

  return {
    catalogLines,
    sampleLines,
    reviewLines,
    cartSummary,
  };
}

export function analyzeUserQuery(message, cartState = {}) {
  const matchedItems = findMentionedItems(message);
  const quantities = parseRequestedQuantities(message);

  const quotes = [];
  const suggestedActions = [];

  if (matchedItems.length > 0) {
    const qtyToApply = quantities[0] || null;
    for (const item of matchedItems) {
      const q = calculateItemQuote(item, qtyToApply);
      quotes.push(q);

      if (item.isAvailable) {
        if (q.packs && q.packs.length > 0) {
          suggestedActions.push({
            type: 'add_combo_to_cart',
            itemId: item.id,
            itemName: item.name,
            packs: q.packs,
            totalPrice: q.totalPrice,
            label:
              q.packs.length === 1 && q.packs[0].count === 1
                ? `Add ${item.name} (${q.packs[0].label}) — ₹${q.totalPrice}`
                : `Add ${item.name} (${q.packs.map((p) => `${p.count > 1 ? `${p.count}×` : ''}${p.label}`).join(' + ')}) — ₹${q.totalPrice}`,
          });
        } else if (item.variants.length > 0) {
          const v = item.variants[0];
          suggestedActions.push({
            type: 'add_combo_to_cart',
            itemId: item.id,
            itemName: item.name,
            packs: [{ label: v.label, price: v.price, count: 1 }],
            totalPrice: v.price,
            label: `Add ${item.name} (${v.label}) — ₹${v.price}`,
          });
        }
      }
    }
  }

  // Format verified calculation summary for Gemini
  const quoteSummaryLines = quotes.map((q) => {
    if (!q.available) {
      return `* ${q.item.name}: OUT_OF_STOCK -> MUST state "${UNAVAILABLE_REPLY}" without suggesting alternatives.`;
    }
    if (!q.requested) {
      return `* ${q.item.name} (IN_STOCK, ${q.item.isVeg ? 'Veg' : 'Non-Veg'}): ${q.item.variants
        .map((v) => `${v.label} = ₹${v.price}`)
        .join(', ')}`;
    }
    if (q.unitMismatch) {
      return `* ${q.item.name} is sold by ${q.expectedUnit === 'pcs' ? 'pieces' : 'weight'}, not ${q.requested.label}. Available packs: ${q.item.variants
        .map((v) => `${v.label} = ₹${v.price}`)
        .join(', ')}`;
    }
    if (q.mode === 'exact_variant') {
      const p = q.packs[0];
      return `* ${q.item.name} (${q.requested.label}): EXACT PACK ${p.count} × ${p.label} = ₹${q.totalPrice}`;
    }
    if (q.mode === 'pack_combo') {
      const desc = q.packs.map((p) => `${p.count} × ${p.label} (₹${p.price * p.count})`).join(' + ');
      return `* ${q.item.name} (${q.requested.label}): EXACT COMBINATION ${desc} = ₹${q.totalPrice}`;
    }
    return `* ${q.item.name} (${q.requested.label}): Custom weight estimate based on ${q.referenceVariant.label} (₹${q.referenceVariant.price}) = ₹${q.totalPrice}. Note available packs: ${q.item.variants
      .map((v) => `${v.label} = ₹${v.price}`)
      .join(', ')}`;
  });

  // Grand total across multiple available quoted items if user asked for multiple items together
  const availableQuotesWithPrice = quotes.filter((q) => q.available && typeof q.totalPrice === 'number');
  const combinedTotal =
    availableQuotesWithPrice.length > 1
      ? availableQuotesWithPrice.reduce((sum, q) => sum + q.totalPrice, 0)
      : null;

  return {
    matchedItems,
    quantities,
    quotes,
    quoteSummary: quoteSummaryLines.join('\n'),
    combinedTotal,
    suggestedActions: suggestedActions.slice(0, 3),
    cartSummary: buildMenuContextSnapshot(cartState),
  };
}

export function buildGeminiSystemInstruction(analysis) {
  const { catalogLines, sampleLines, reviewLines, cartSummary } = analysis.cartSummary;

  return `You are the official AI Assistant for **Kamadhenu Foods** ("Pure Homemade Sweets, Snacks & Pickles").

STRICT GROUNDING & BEHAVIOR RULES:
1. Answer **strictly** using the Kamadhenu Foods portal data below (products, prices, stock, services, reviews, free sample offer, and live cart). NEVER invent products, packs, prices, discounts, ingredients not listed, or stock.
2. Always check **Stock** before answering:
   - If a requested item is OUT_OF_STOCK or NOT in the catalog below, say ONLY: "${UNAVAILABLE_REPLY}" — do NOT suggest any alternative products.
   - If a user asks about both an available item and an unavailable item in the same message, answer the available item accurately and say "${UNAVAILABLE_REPLY}" for the unavailable item without suggesting an alternative for it.
3. Understand quantities (250g, 500g, half kg, 750g, 1kg, 100g, 200g, 6 pcs, etc.) and use the VERIFIED PRICE CALCULATIONS provided below so all prices are 100% mathematically exact. Always use Indian Rupee symbol ₹.
4. Answer **ONLY** Kamadhenu Foods-related questions (menu items, sweets, snacks, pickles, podis, prices, stock, veg/non-veg status, quantity price calculations, free 50g taste sample offer, cart, WhatsApp ordering, bulk/event orders, shipping, quality promise, contact info, reviews).
5. If a question is unrelated to Kamadhenu Foods (e.g., general trivia, coding, news, weather, politics, math homework, movies, recipes for cooking at home), politely decline and explain that you can only assist with Kamadhenu Foods products, prices, availability, and orders.
6. Keep replies friendly, crisp, well-formatted with short bullet points when listing multiple items, and mobile-friendly.

PORTAL SERVICES & POLICIES:
- Brand: Kamadhenu Foods — "Pure Homemade Sweets, Snacks & Pickles"
- Contact Phone & WhatsApp: ${DISPLAY_PHONE} (WhatsApp link: https://wa.me/${PHONE_NUMBER})
- Overall Rating: 4.9 / 5.0 (650+ Happy Families across India & Overseas)
- Quality Promise: 100% pure homemade, traditional Andhra recipes, pure cold-pressed oils & desi ghee, zero artificial preservatives, zero palm oil, zero artificial colors, freshly made on order, spill-proof food-grade vacuum-sealed packaging.
- Shipping & Delivery: Orders shipped across Telangana, Andhra Pradesh, and all Indian metro hubs; international travel packaging available on request.
- Bulk & Event Orders: Accepted for Weddings, Gruhapravesam, Birthdays, and Festivals with custom festive packaging (via WhatsApp or phone ${DISPLAY_PHONE}).
- Ordering Flow: Minimum order value is ₹500+ (customers can mix & combine any 2, 3, or more items to reach ₹500+). Add items & pack sizes to the Cart on the website (with optional Name, Street Address, Pincode) and tap "Order on WhatsApp".
- Free Taste Sample Offer: Once the order reaches ₹500+, a Free 50g Tasting Sample is revealed and selectable inside the Cart (1 complimentary sample at ₹0). Only reveal the sample choices when the user's cart/order total is ₹500+; if under ₹500, explain that minimum order is ₹500+ (combine 2–3 items) and the free sample options will unlock & reveal once ₹500+ is reached. Sample Choices (when ₹500+):
${sampleLines}

LIVE KAMADHENU PRODUCT CATALOG:
${catalogLines}

VERIFIED CUSTOMER REVIEWS:
${reviewLines}

${cartSummary}

${
  analysis.quoteSummary
    ? `VERIFIED REAL-TIME QUANTITY & PRICE CALCULATIONS FOR THIS QUERY:\n${analysis.quoteSummary}${
        analysis.combinedTotal !== null
          ? `\n* Combined Total for all available quoted items: ₹${analysis.combinedTotal} (${
              analysis.combinedTotal >= 500
                ? 'Meets ₹500+ minimum order and unlocks a Free 50g Tasting Sample!'
                : `Add ₹${500 - analysis.combinedTotal} more (combine 2–3 items) to meet the ₹500+ minimum order and reveal a Free 50g Tasting Sample.`
            })`
          : ''
      }`
    : ''
}`;
}

export function buildDeterministicFallbackReply(message, analysis) {
  const norm = normalizeText(message);

  if (analysis.shortCircuitReply) {
    return analysis.shortCircuitReply;
  }

  if (analysis.quotes.length > 0) {
    const lines = analysis.quotes.map((q) => {
      if (!q.available) return `${q.item.name}: ${UNAVAILABLE_REPLY}`;
      if (!q.requested) {
        const packList = q.item.variants.map((v) => `${v.label}: ₹${v.price}`).join(' | ');
        return `• **${q.item.name}** (${q.item.isVeg ? 'Veg' : 'Non-Veg'}, In Stock)\n  ${packList}`;
      }
      if (q.unitMismatch) {
        const packList = q.item.variants.map((v) => `${v.label}: ₹${v.price}`).join(' | ');
        return `• **${q.item.name}** is sold by ${q.expectedUnit === 'pcs' ? 'pieces' : 'weight'}: ${packList}`;
      }
      if (q.mode === 'exact_variant') {
        return `• **${q.item.name} (${q.packs[0].label})** — **₹${q.totalPrice}** (In Stock)`;
      }
      if (q.mode === 'pack_combo') {
        const comboText = q.packs.map((p) => `${p.count} × ${p.label}`).join(' + ');
        return `• **${q.item.name} (${q.requested.label})** = **₹${q.totalPrice}** (${comboText}, In Stock)`;
      }
      return `• **${q.item.name} (${q.requested.label})** ≈ **₹${q.totalPrice}** (calculated from ${q.referenceVariant.label} @ ₹${q.referenceVariant.price})`;
    });
    if (analysis.combinedTotal !== null) {
      lines.push(`\n**Combined Total:** ₹${analysis.combinedTotal}`);
    }
    return lines.join('\n');
  }

  if (/\b(hi|hello|hey|namaste)\b/i.test(norm)) {
    return `Namaste! 🙏 Welcome to **Kamadhenu Foods**. Ask me about any of our homemade Sweets, Snacks, Pickles, or Podis — including live stock, exact prices for 250g / 500g / half kg / 750g / 1kg, our ₹500+ minimum order & free 50g taste sample offer, or delivery details!`;
  }

  if (/\b(free sample|sample|taste pack|50g)\b/i.test(norm)) {
    return `Minimum order is **₹500+** (you can mix & add any 2–3 items). Once your cart reaches **₹500+**, our **Free 50g Tasting Sample** options are revealed inside the Cart for you to pick 1 free sample!`;
  }

  if (/\b(contact|phone|whatsapp|call|number|bulk|delivery|shipping)\b/i.test(norm)) {
    return `📞 **Phone & WhatsApp:** ${DISPLAY_PHONE}\n🚚 **Delivery:** Across Telangana, Andhra Pradesh, and all Indian metro hubs (international travel packaging available on request).\n📦 **Bulk & Event Orders:** Accepted for weddings, Gruhapravesam, birthdays, and festivals.`;
  }

  if (/\b(menu|sweets|snacks|pickles|podi|podis|veg|all items|categories)\b/i.test(norm)) {
    const inStock = MENU_ITEMS.filter((i) => i.isAvailable);
    const outCount = MENU_ITEMS.length - inStock.length;
    return `Kamadhenu Foods offers **${inStock.length} in-stock homemade items** across ${CATEGORIES.filter((c) => c.id !== 'all')
      .map((c) => c.label)
      .join(', ')} (${outCount} item currently out of stock). Ask me for any item or quantity like *"Besan Laddu 750g"* or *"Half kg Chicken Pickle Boneless"*!`;
  }

  return `Namaste! I can only help with **Kamadhenu Foods** — our homemade sweets, snacks, pickles, podis, live stock, quantity prices (250g, 500g, 750g, 1kg), free taste samples, and orders. Please ask a Kamadhenu-related question!`;
}
