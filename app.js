/**
 * Real Base Gold Price — Mobile-Responsive & User-Friendly Engine
 * Includes 3-language (Simple English, Hindi, Hinglish) help for every input field,
 * mobile sticky bill bar, responsive shop comparison cards, and interactive footer.
 */

const PURITY_CONFIG = {
  gold: [
    { label: '24K Pure Gold (99.9%)', factor: 1.0, code: '24K' },
    { label: '22K Jewelry Gold (91.6%)', factor: 0.916, code: '22K' },
    { label: '20K Gold (83.3%)', factor: 0.833, code: '20K' },
    { label: '18K Diamond / Studded (75%)', factor: 0.75, code: '18K' },
    { label: '14K Light / Daily Wear (58.5%)', factor: 0.585, code: '14K' },
  ],
  silver: [
    { label: '999 Pure Silver (99.9%)', factor: 0.999, code: '999' },
    { label: '925 Sterling Silver (92.5%)', factor: 0.925, code: '925' },
    { label: '800 Normal Silver (80%)', factor: 0.8, code: '800' },
  ],
};

/* ==========================================================================
   3-LANGUAGE HELP DICTIONARY FOR EVERY INPUT FIELD
   ========================================================================== */
const FIELD_HELP = {
  baseRateCarat: {
    title: 'Rate Is For Which Gold?',
    en: 'Ask the shopkeeper: "Is the gold rate on your board for 24K pure gold or 22K gold?" Choose that here so the app calculates the right price.',
    hi: 'दुकानदार से पूछें कि बोर्ड पर लिखा सोने का भाव 24 कैरेट (शुद्ध सोने) का है या 22 कैरेट का। वही यहाँ चुनें ताकि सही हिसाब लग सके।',
    hg: 'Shopkeeper se pucho ki jo rate unke board par likha hai wo 24K pure gold ka hai ya 22K ka. Wahi yahan select kar lo.',
  },
  silverRateUnit: {
    title: 'Silver Rate Is For?',
    en: 'Choose whether the silver rate you have is for 1 Kilo (1000 grams) or for 10 grams.',
    hi: 'यह चुनें कि आपके पास जो चांदी का भाव है, वह 1 किलो (1000 ग्राम) का है या 10 ग्राम का।',
    hg: 'Ye select karo ki aapke paas jo chandi ka rate hai wo 1 kilo ka hai ya 10 gram ka.',
  },
  puritySelect: {
    title: 'Jewelry Quality (Carat / Silver Purity)',
    en: 'Select the quality of the jewelry you are buying. Most gold necklaces, chains, and bangles are 22K. Diamond jewelry is usually 18K.',
    hi: 'आप जो गहना खरीद रहे हैं उसकी शुद्धता चुनें। ज़्यादातर सोने की चेन, हार और चूड़ियाँ 22K की होती हैं। हीरे के गहने ज़्यादातर 18K के होते हैं।',
    hg: 'Jo jewelry aap kharid rahe ho uski quality select karo. Zyadatar gold jewelry 22K ki hoti hai, aur diamond wali 18K ki.',
  },
  benchmarkRate: {
    title: "Today's Real Market Rate (₹)",
    en: 'Enter today’s real gold or silver rate from Google, TV news, or newspaper (Example: 88500 for 10g gold). This helps you check if the shopkeeper is asking too much.',
    hi: 'गूगल, टीवी न्यूज़ या अख़बार से आज का असली बाज़ार भाव यहाँ भरें (जैसे: 10 ग्राम सोने का 88500)। इससे पता चलेगा कि दुकानदार ज़्यादा भाव तो नहीं ले रहा।',
    hg: 'Google ya news me aaj ka asli gold/silver rate dekh kar yahan daalo (jaise 88500). Isse pata chalega ki shopkeeper zyada rate to nahi laga raha.',
  },
  shopRate: {
    title: "Shopkeeper's Rate (₹)",
    en: 'Enter the gold or silver rate that the shopkeeper is charging you today (written on their shop board or told to you).',
    hi: 'दुकानदार आज आपको सोने या चांदी का जो भाव लगा रहा है, वह यहाँ लिखें।',
    hg: 'Dukandar aaj aapko jo gold ya silver ka rate bata raha hai (ya board par likha hai), wo yahan bharo.',
  },
  grossWeight: {
    title: 'Total Weight on Scale (grams)',
    en: 'Enter the full weight of the jewelry shown on the shopkeeper’s weighing machine, in grams (Example: 12.50).',
    hi: 'दुकान की तौल मशीन पर पूरे गहने का जो कुल वज़न ग्राम में दिख रहा है, वह यहाँ भरें (जैसे: 12.50)।',
    hg: 'Dukan ki weighing machine par jewelry ka jo total weight gram me dikh raha hai, wo yahan daal do (jaise 12.50).',
  },
  stoneWeight: {
    title: 'Stone / Moti / Nag Weight (grams)',
    en: 'If the jewelry has stones, beads, pearls, or moti, enter their weight in grams here. You should NEVER pay gold price for stones! If there are no stones, write 0.',
    hi: 'अगर गहने में नग, मोती या पत्थर लगे हैं, तो उनका वज़न ग्राम में यहाँ लिखें। नग के वज़न पर सोने का भाव नहीं देना चाहिए! अगर कोई नग नहीं है, तो 0 लिखें।',
    hg: 'Agar jewelry me moti, nag ya stone lage hain to unka weight gram me yahan likho. Stone ka gold rate nahi dena hota! Agar koi stone nahi hai to 0 likh do.',
  },
  stoneCost: {
    title: 'Stone / Moti Price (₹)',
    en: 'Enter the separate price of the stones or beads told by the shopkeeper (in Rupees). If there are no stones, write 0.',
    hi: 'दुकानदार ने नग या मोती की जो अलग कीमत (रुपयों में) बताई है, वह यहाँ लिखें। अगर कोई नग नहीं है, तो 0 लिखें।',
    hg: 'Shopkeeper ne stones ya moti ka jo alag se paisa bataya hai wo yahan daalo. Agar stone nahi hai to 0 rehne do.',
  },
  makingType: {
    title: 'How Is Making Charge Counted?',
    en: 'Ask the shopkeeper how they charge for making the design: in Percent (like 12%), Per Gram (like ₹600 per gram), or one Fixed Amount (like ₹2500 total).',
    hi: 'दुकानदार से पूछें कि वे मेकिंग चार्ज (गड़ाई) कैसे ले रहे हैं: प्रतिशत में (जैसे 12%), प्रति ग्राम (जैसे ₹600 प्रति ग्राम), या एक तय रकम (जैसे कुल ₹2500)।',
    hg: 'Shopkeeper se pucho ki making charge kaise lag raha hai: Percent me (jaise 12%), Per Gram (jaise ₹600/gram), ya direct fixed paisa (jaise ₹2500).',
  },
  makingValue: {
    title: 'Making / Design Charge',
    en: 'Enter the making charge number told by the shopkeeper. Example: write 12 if they say 12%, or write 600 if they say ₹600 per gram.',
    hi: 'दुकानदार ने जो मेकिंग चार्ज (गड़ाई) बताया है, वह नंबर यहाँ लिखें। जैसे 12% के लिए 12 लिखें, या ₹600 प्रति ग्राम के लिए 600 लिखें।',
    hg: 'Dukandar ne jo making charge bataya hai wo number yahan likho. Jaise 12% bola to 12, ya ₹600 per gram bola to 600.',
  },
  wastagePercent: {
    title: 'Extra Wastage Charge (%)',
    en: 'Some shops add an extra "wastage" or "VA" percentage along with making charge. If your shop does not charge extra wastage, keep this as 0.',
    hi: 'कुछ दुकानें मेकिंग चार्ज के अलावा अलग से "वेस्टेज" (%) भी जोड़ती हैं। अगर दुकानदार अलग से वेस्टेज नहीं ले रहा, तो इसे 0 ही रहने दें।',
    hg: 'Kuch shops making charge ke alawa extra wastage (%) bhi jodti hain. Agar alag se wastage nahi lag raha to isko 0 hi rehne do.',
  },
  hallmarkCount: {
    title: 'Hallmark Stamp Pieces (₹45 each)',
    en: 'Government hallmarking costs ₹45 per jewelry item. If you are buying 1 chain, write 1. If buying 2 earrings (a pair), write 2. Write 0 if not charged.',
    hi: 'सरकारी हॉलमार्क स्टाम्प का खर्च ₹45 प्रति गहना होता है। अगर 1 चेन ले रहे हैं तो 1 लिखें, 2 कान के झुमके ले रहे हैं तो 2 लिखें।',
    hg: 'Hallmark stamp ka govt charge ₹45 per piece hota hai. 1 item le rahe ho to 1 likho, 2 item ho to 2. Nahi lag raha to 0 kar do.',
  },
  gstPercent: {
    title: 'Government Tax / GST (%)',
    en: 'In India, government tax (GST) on gold and silver jewelry is fixed at 3%. Keep it as 3 unless tax rules change.',
    hi: 'भारत में सोने-चांदी के गहनों पर सरकारी टैक्स (GST) 3% तय है। इसे 3 ही रहने दें।',
    hg: 'India me gold aur silver par GST 3% fix hota hai. Isko 3 hi rehne do.',
  },
  quoteNameInput: {
    title: 'Shop Name / Item Name',
    en: 'Write the shop name and jewelry item here (Example: "Gupta Jewellers - Ring") and click Save so you can compare it with other shops later.',
    hi: 'यहाँ दुकान और गहने का नाम लिखें (जैसे: "गुप्ता ज्वैलर्स - अंगूठी") और Save दबाएँ ताकि बाद में दूसरी दुकानों से तुलना कर सकें।',
    hg: 'Yahan shop ka naam aur item likho (jaise "Sharma Jewellers - Ring") aur Save dabao, taaki baad me dusri dukano se compare kar sako.',
  },
  revFinalPrice: {
    title: 'Final Price Told by Shop (₹)',
    en: 'Enter the single final amount the shopkeeper asked you to pay for the jewelry (Example: 105000).',
    hi: 'दुकानदार ने गहने की जो कुल आख़िरी कीमत बताई है, वह यहाँ लिखें (जैसे: 105000)।',
    hg: 'Dukandar ne jo final total paisa manga hai (jaise 105000), wo yahan daal do.',
  },
  revGstIncluded: {
    title: 'Is 3% GST Included?',
    en: 'Ask the shopkeeper: "Is 3% GST already inside this price, or will I pay GST extra?" Pick the right option.',
    hi: 'दुकानदार से पूछें कि क्या इस कीमत में 3% GST जुड़ा हुआ है, या GST अलग से लगेगा। वही यहाँ चुनें।',
    hg: 'Shopkeeper se pucho ki is final price me 3% GST juda hua hai ya GST alag se lagega. Wahi option choose karo.',
  },
  revBenchmarkRate: {
    title: "Today's Real Market Rate (₹)",
    en: 'Enter today’s real 24K gold rate (for 10g) or 999 silver rate from Google/news. This helps find out how much extra the shopkeeper added.',
    hi: 'गूगल या न्यूज़ से आज का 24K सोने (10 ग्राम) या चांदी का असली भाव यहाँ भरें। इससे पता चलेगा कि दुकानदार ने कितना अतिरिक्त पैसा जोड़ा है।',
    hg: 'Google par aaj ka 24K gold (10g) ya silver ka asli rate dekh kar yahan daalo. Isse shopkeeper ka chhupa hua charge pakda jayega.',
  },
  revPurity: {
    title: 'Jewelry Quality (Carat / Silver Purity)',
    en: 'Select the quality of the jewelry (like 22K or 18K) that the shopkeeper is selling you.',
    hi: 'दुकानदार आपको किस शुद्धता (जैसे 22K या 18K) का गहना दे रहा है, वह यहाँ चुनें।',
    hg: 'Dukandar aapko jo quality (jaise 22K ya 18K) ka item de raha hai wo select karo.',
  },
  revGrossWeight: {
    title: 'Total Weight on Scale (grams)',
    en: 'Enter the total weight of the jewelry in grams shown on the weighing scale.',
    hi: 'तौल मशीन पर गहने का जो कुल वज़न ग्राम में है, वह यहाँ लिखें।',
    hg: 'Weighing scale par jewelry ka total weight kitna gram hai wo yahan likho.',
  },
  revStoneWeight: {
    title: 'Stone / Moti Weight (grams)',
    en: 'If there are stones or moti in the jewelry, enter their weight in grams. Write 0 if there are no stones.',
    hi: 'अगर गहने में नग या मोती हैं तो उनका वज़न ग्राम में लिखें। नहीं हैं तो 0 लिखें।',
    hg: 'Agar stone ya moti hai to uska weight gram me daalo, warna 0 rehne do.',
  },
  revStoneCost: {
    title: 'Stone / Moti Price (₹)',
    en: 'Enter the fair price of stones/beads in Rupees if any. Write 0 if there are no stones.',
    hi: 'अगर गहने में नग या मोती लगे हैं तो उनकी कीमत रुपयों में लिखें। नहीं हैं तो 0 लिखें।',
    hg: 'Agar stone hai to uska fair price Rupees me likho, warna 0 rehne do.',
  },
};

const HALLMARK_FEE_PER_PIECE = 45;
const STORAGE_KEYS = {
  theme: 'rbgp_theme',
  quotes: 'rbgp_saved_quotes',
  helpLang: 'rbgp_help_lang',
};

const state = {
  metal: 'gold',
  activeTab: 'forward',
  savedQuotes: [],
  lastCalculation: null,
  helpLang: 'all',
};

const $ = (id) => document.getElementById(id);

const formatINR = (num, decimals = 0) => {
  const safe = Number.isFinite(num) ? num : 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(safe);
};

let toastTimer = null;
function showToast(message) {
  const el = $('toast');
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

/* ==========================================================================
   1. INITIALIZATION & THEME
   ========================================================================== */
function init() {
  const yearEl = $('footerYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  loadTheme();
  loadSavedQuotes();
  loadHelpLang();
  populatePurityDropdowns();
  bindEvents();
  calculateForward();
  calculateReverse();
  renderCompareTable();
  updateMobileStickyVisibility();
}

function loadTheme() {
  const saved = localStorage.getItem(STORAGE_KEYS.theme) || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  $('themeIcon').textContent = saved === 'dark' ? '☀️' : '🌙';
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem(STORAGE_KEYS.theme, next);
  $('themeIcon').textContent = next === 'dark' ? '☀️' : '🌙';
}

/* ==========================================================================
   2. TAB SWITCHING & MOBILE STICKY BAR
   ========================================================================== */
function switchTab(target) {
  state.activeTab = target;
  document.querySelectorAll('.tab-btn').forEach((b) => {
    const active = b.dataset.tab === target;
    b.classList.toggle('active', active);
    b.setAttribute('aria-selected', active);
  });
  document.querySelectorAll('.tab-panel').forEach((panel) => {
    panel.classList.toggle('hidden', panel.id !== `tab-${target}`);
  });
  updateMobileStickyVisibility();
}

function updateMobileStickyVisibility() {
  const bar = $('mobileStickyBar');
  if (!bar) return;
  bar.classList.toggle('hidden', state.activeTab !== 'forward');
}

/* ==========================================================================
   3. 3-LANGUAGE INFO HELP MODAL
   ========================================================================== */
function loadHelpLang() {
  const saved = localStorage.getItem(STORAGE_KEYS.helpLang) || 'all';
  setHelpLang(saved, false);
}

function setHelpLang(lang, persist = true) {
  state.helpLang = lang;
  if (persist) {
    localStorage.setItem(STORAGE_KEYS.helpLang, lang);
  }
  document.querySelectorAll('.lang-pill').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  document.querySelectorAll('[data-lang-box]').forEach((box) => {
    const show = lang === 'all' || box.dataset.langBox === lang;
    box.classList.toggle('hidden', !show);
  });
}

function openInfoModal(fieldKey) {
  const data = FIELD_HELP[fieldKey];
  if (!data) return;
  $('infoModalTitle').textContent = data.title;
  $('infoTextEn').textContent = data.en;
  $('infoTextHi').textContent = data.hi;
  $('infoTextHg').textContent = data.hg;
  $('infoModalBackdrop').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  $('closeInfoModal').focus();
}

function closeInfoModal() {
  $('infoModalBackdrop').classList.add('hidden');
  document.body.style.overflow = '';
}

/* ==========================================================================
   4. METAL & QUALITY SWITCHING
   ========================================================================== */
function populatePurityDropdowns() {
  const options = PURITY_CONFIG[state.metal];
  const forwardSel = $('puritySelect');
  const reverseSel = $('revPurity');

  forwardSel.innerHTML = '';
  reverseSel.innerHTML = '';

  options.forEach((opt, idx) => {
    const o1 = new Option(opt.label, opt.factor);
    o1.dataset.code = opt.code;
    const o2 = new Option(opt.label, opt.factor);
    o2.dataset.code = opt.code;

    if (idx === 1) {
      o1.selected = true;
      o2.selected = true;
    }
    forwardSel.add(o1);
    reverseSel.add(o2);
  });
}

function switchMetal(metal) {
  if (state.metal === metal) return;
  state.metal = metal;

  document.querySelectorAll('.metal-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.metal === metal);
  });

  const isGold = metal === 'gold';
  $('goldBaseCaratField').classList.toggle('hidden', !isGold);
  $('silverUnitField').classList.toggle('hidden', isGold);
  $('purityLabel').textContent = isGold ? 'Jewelry Quality (Carat)' : 'Silver Quality (Purity)';
  $('revPurityLabel').textContent = isGold ? 'Jewelry Quality (Carat)' : 'Silver Quality (Purity)';

  if (isGold) {
    $('benchmarkRate').value = 88500;
    $('shopRate').value = 90200;
    $('revBenchmarkRate').value = 88500;
    $('grossWeight').value = 12.5;
    $('stoneWeight').value = 1.5;
    $('stoneCost').value = 1200;
    $('makingValue').value = 12;
  } else {
    $('silverRateUnit').value = '1000';
    $('benchmarkRate').value = 98000;
    $('shopRate').value = 102000;
    $('revBenchmarkRate').value = 98000;
    $('grossWeight').value = 50;
    $('stoneWeight').value = 0;
    $('stoneCost').value = 0;
    $('makingValue').value = 15;
  }

  updateRateLabels();
  populatePurityDropdowns();
  calculateForward();
  calculateReverse();
}

function updateRateLabels() {
  if (state.metal === 'gold') {
    const baseCarat = $('baseRateCarat').value;
    $('benchmarkLabel').textContent = `Today's Real Market Rate (${baseCarat}K / 10g)`;
    $('shopRateLabel').textContent = `Shopkeeper's Rate (${baseCarat}K / 10g)`;
    $('revBenchmarkLabel').textContent = "Today's Real Market Rate (24K / 10g)";
  } else {
    const unit = $('silverRateUnit').value === '1000' ? '1 kg' : '10g';
    $('benchmarkLabel').textContent = `Today's Real Silver Rate (999 / ${unit})`;
    $('shopRateLabel').textContent = `Shopkeeper's Rate (999 / ${unit})`;
    $('revBenchmarkLabel').textContent = `Today's Real Silver Rate (999 / ${unit})`;
  }
}

/* ==========================================================================
   5. CHECK REAL PRICE (FORWARD CALCULATION)
   ========================================================================== */
function getPerGramPure24K(rateInput) {
  if (state.metal === 'gold') {
    const baseCarat = $('baseRateCarat').value;
    const perGramEntered = rateInput / 10;
    return baseCarat === '22' ? perGramEntered / 0.916 : perGramEntered;
  } else {
    const divisor = parseFloat($('silverRateUnit').value) || 1000;
    return rateInput / divisor;
  }
}

function calculateForward() {
  const benchmarkInput = Math.max(0, parseFloat($('benchmarkRate').value) || 0);
  const shopInput = Math.max(0, parseFloat($('shopRate').value) || 0);
  const purityFactor = parseFloat($('puritySelect').value) || 0.916;
  const purityOption = $('puritySelect').selectedOptions[0];
  const purityCode = purityOption ? purityOption.dataset.code : '22K';

  let grossWt = Math.max(0, parseFloat($('grossWeight').value) || 0);
  let stoneWt = Math.max(0, parseFloat($('stoneWeight').value) || 0);
  if (stoneWt > grossWt) {
    stoneWt = grossWt;
    $('stoneWeight').value = grossWt;
  }
  const netWt = Math.max(0, grossWt - stoneWt);
  const stoneCost = Math.max(0, parseFloat($('stoneCost').value) || 0);

  const makingType = $('makingType').value;
  const makingInput = Math.max(0, parseFloat($('makingValue').value) || 0);
  const wastagePct = Math.max(0, parseFloat($('wastagePercent').value) || 0);
  const hallmarkCount = Math.max(0, parseInt($('hallmarkCount').value, 10) || 0);
  const gstPct = Math.max(0, parseFloat($('gstPercent').value) || 0);

  const shopPerGram = getPerGramPure24K(shopInput) * purityFactor;
  const marketPerGram = getPerGramPure24K(benchmarkInput) * purityFactor;

  const shopMetalVal = netWt * shopPerGram;
  const marketMetalVal = netWt * marketPerGram;

  let makingCharge = 0;
  let makingLabelText = '';
  if (makingType === 'percent') {
    makingCharge = shopMetalVal * (makingInput / 100);
    makingLabelText = `${makingInput}% of real metal price`;
  } else if (makingType === 'per_gram') {
    makingCharge = netWt * makingInput;
    makingLabelText = `${formatINR(makingInput)}/g × ${netWt.toFixed(2)}g`;
  } else {
    makingCharge = makingInput;
    makingLabelText = 'Fixed making charge';
  }

  const wastageCharge = shopMetalVal * (wastagePct / 100);
  const totalMakingAndVA = makingCharge + wastageCharge;
  if (wastagePct > 0) {
    makingLabelText += ` + ${wastagePct}% wastage`;
  }

  let marketMaking = makingCharge;
  if (makingType === 'percent') {
    marketMaking = marketMetalVal * (makingInput / 100);
  }
  const marketTotalMaking = marketMaking + marketMetalVal * (wastagePct / 100);

  const hallmarkTotal = hallmarkCount * HALLMARK_FEE_PER_PIECE;
  const shopSubtotal = shopMetalVal + stoneCost + totalMakingAndVA + hallmarkTotal;
  const shopGst = shopSubtotal * (gstPct / 100);
  const shopFinalTotal = shopSubtotal + shopGst;

  const marketSubtotal = marketMetalVal + stoneCost + marketTotalMaking + hallmarkTotal;
  const marketFinalTotal = marketSubtotal * (1 + gstPct / 100);

  const effMakingPct = shopMetalVal > 0 ? (totalMakingAndVA / shopMetalVal) * 100 : 0;
  const effMakingPerGram = netWt > 0 ? totalMakingAndVA / netWt : 0;

  if (makingType === 'percent') {
    $('makingValueLabel').textContent = 'Making / Design Charge (%)';
    $('makingEquivHint').textContent = `≈ ${formatINR(effMakingPerGram)} per gram`;
  } else if (makingType === 'per_gram') {
    $('makingValueLabel').textContent = 'Making Charge (₹ per gram)';
    $('makingEquivHint').textContent = `≈ ${effMakingPct.toFixed(1)}% of metal price`;
  } else {
    $('makingValueLabel').textContent = 'Fixed Making Charge (₹)';
    $('makingEquivHint').textContent = `≈ ${effMakingPct.toFixed(1)}% (${formatINR(effMakingPerGram)}/g)`;
  }

  $('netWeightDisplay').textContent = `${netWt.toFixed(2)} g`;
  $('effectivePerGramDisplay').textContent = `${formatINR(shopPerGram, 2)} / g`;

  // Shopkeeper Extra Rate Alert
  const markupAlert = $('markupAlert');
  const rateDiff = shopInput - benchmarkInput;
  const totalOverpay = shopFinalTotal - marketFinalTotal;
  const unitLabel = state.metal === 'gold' ? '10g' : $('silverRateUnit').value === '1000' ? '1 kg' : '10g';

  if (benchmarkInput > 0 && Math.abs(rateDiff) > 1) {
    markupAlert.classList.remove('hidden', 'good', 'warn', 'danger');
    const diffPct = (rateDiff / benchmarkInput) * 100;
    if (rateDiff > 0) {
      markupAlert.classList.add(diffPct > 2.5 ? 'danger' : 'warn');
      markupAlert.innerHTML = `<strong>Watch Out — Higher Rate:</strong> Shopkeeper's rate is <b>${formatINR(rateDiff)} / ${unitLabel}</b> more than today's real market rate. This adds <b>${formatINR(totalOverpay)} extra</b> to your bill.`;
    } else {
      markupAlert.classList.add('good');
      markupAlert.innerHTML = `<strong>Good Rate:</strong> Shopkeeper's rate is <b>${formatINR(Math.abs(rateDiff))} / ${unitLabel}</b> cheaper than the market rate.`;
    }
  } else {
    markupAlert.classList.add('hidden');
  }

  // Stone Savings Alert
  const stoneTrapAlert = $('stoneTrapAlert');
  if (stoneWt > 0) {
    const savedByDeducting = stoneWt * shopPerGram * (1 + gstPct / 100);
    stoneTrapAlert.classList.remove('hidden');
    stoneTrapAlert.innerHTML = `<strong>Money Saved on Stones:</strong> By removing <b>${stoneWt.toFixed(2)}g</b> stone weight from ${state.metal} weight, you saved <b>${formatINR(savedByDeducting)}</b> (with GST).`;
  } else {
    stoneTrapAlert.classList.add('hidden');
  }

  // Update Receipt Hero & Mobile Sticky Bar
  const formattedFinal = formatINR(shopFinalTotal);
  $('finalTotalDisplay').textContent = formattedFinal;
  $('marketFairTotalDisplay').textContent = formatINR(marketFinalTotal);
  const mobileStickyTotal = $('mobileStickyTotal');
  if (mobileStickyTotal) mobileStickyTotal.textContent = formattedFinal;

  const overpayBadge = $('overpayBadge');
  if (Math.abs(totalOverpay) >= 50) {
    overpayBadge.classList.remove('hidden', 'savings');
    if (totalOverpay > 0) {
      overpayBadge.textContent = `+${formatINR(totalOverpay)} extra`;
    } else {
      overpayBadge.classList.add('savings');
      overpayBadge.textContent = `Saves ${formatINR(Math.abs(totalOverpay))}`;
    }
  } else {
    overpayBadge.classList.add('hidden');
  }

  // Update Receipt Table
  $('rowMetalDetail').textContent = `${netWt.toFixed(2)}g (${purityCode}) × ${formatINR(shopPerGram, 2)}/g`;
  $('rowMetalVal').textContent = formatINR(shopMetalVal);

  $('rowStoneTr').classList.toggle('hidden', stoneWt === 0 && stoneCost === 0);
  $('rowStoneDetail').textContent = `${stoneWt.toFixed(2)}g stone weight removed`;
  $('rowStoneVal').textContent = formatINR(stoneCost);

  $('rowMakingDetail').textContent = makingLabelText;
  $('rowMakingVal').textContent = formatINR(totalMakingAndVA);

  $('rowHallmarkTr').classList.toggle('hidden', hallmarkCount === 0);
  $('rowHallmarkDetail').textContent = `${hallmarkCount} item(s) × ₹${HALLMARK_FEE_PER_PIECE}`;
  $('rowHallmarkVal').textContent = formatINR(hallmarkTotal);

  $('rowSubtotal').textContent = formatINR(shopSubtotal);
  $('rowGstPct').textContent = gstPct;
  $('rowGstVal').textContent = formatINR(shopGst);
  $('rowGrandTotal').textContent = formattedFinal;

  // Stacked Visual Bar
  const totalForBar = Math.max(1, shopFinalTotal);
  const pMetal = (shopMetalVal / totalForBar) * 100;
  const pMaking = ((totalMakingAndVA + hallmarkTotal) / totalForBar) * 100;
  const pStone = (stoneCost / totalForBar) * 100;
  const pTax = (shopGst / totalForBar) * 100;

  $('barMetal').style.width = `${pMetal}%`;
  $('barMaking').style.width = `${pMaking}%`;
  $('barStone').style.width = `${pStone}%`;
  $('barTax').style.width = `${pTax}%`;

  $('pctMetal').textContent = `${pMetal.toFixed(1)}%`;
  $('pctMaking').textContent = `${pMaking.toFixed(1)}%`;
  $('pctStone').textContent = `${pStone.toFixed(1)}%`;
  $('pctTax').textContent = `${pTax.toFixed(1)}%`;

  state.lastCalculation = {
    metal: state.metal === 'gold' ? 'Gold' : 'Silver',
    purityCode,
    netWt,
    stoneWt,
    shopRate: shopInput,
    unitLabel,
    effMakingPct,
    shopMetalVal,
    stoneCost,
    totalMakingAndVA,
    hallmarkTotal,
    gstPct,
    shopGst,
    shopFinalTotal,
    marketFinalTotal,
    totalOverpay,
  };
}

/* ==========================================================================
   6. CHECK FINAL BILL (REVERSE CALCULATOR)
   ========================================================================== */
function calculateReverse() {
  const finalQuote = Math.max(0, parseFloat($('revFinalPrice').value) || 0);
  const gstIncluded = $('revGstIncluded').value === 'yes';
  const benchmarkInput = Math.max(0, parseFloat($('revBenchmarkRate').value) || 0);
  const purityFactor = parseFloat($('revPurity').value) || 0.916;

  let grossWt = Math.max(0, parseFloat($('revGrossWeight').value) || 0);
  let stoneWt = Math.max(0, parseFloat($('revStoneWeight').value) || 0);
  if (stoneWt > grossWt) stoneWt = grossWt;
  const netWt = Math.max(0, grossWt - stoneWt);
  const stoneCost = Math.max(0, parseFloat($('revStoneCost').value) || 0);

  const divisor = state.metal === 'gold' ? 10 : parseFloat($('silverRateUnit').value) || 1000;
  const marketPerGram = (benchmarkInput / divisor) * purityFactor;
  const trueMetalValue = netWt * marketPerGram;

  const preGstTotal = gstIncluded ? finalQuote / 1.03 : finalQuote;
  const gstComponent = gstIncluded ? finalQuote - preGstTotal : finalQuote * 0.03;

  const hiddenMakingTotal = preGstTotal - trueMetalValue - stoneCost;
  const hiddenMakingPct = trueMetalValue > 0 ? (hiddenMakingTotal / trueMetalValue) * 100 : 0;
  const hiddenPerGram = netWt > 0 ? hiddenMakingTotal / netWt : 0;

  $('revHiddenPct').textContent = `${hiddenMakingPct.toFixed(1)}%`;
  $('revHiddenTotal').textContent = formatINR(hiddenMakingTotal);
  $('revHiddenPerGram').textContent = `${formatINR(hiddenPerGram)} / g`;
  $('revMetalValue').textContent = formatINR(trueMetalValue);
  $('revGstValue').textContent = formatINR(gstComponent);

  const banner = $('revVerdictBanner');
  const tag = $('revVerdictLabel');
  const advice = $('revAdviceBox');

  banner.classList.remove('warn', 'danger');

  if (hiddenMakingPct <= 0) {
    tag.textContent = 'Too Cheap — Check Purity Carefully!';
    banner.classList.add('warn');
    advice.innerHTML = '<strong>Be Careful:</strong> This price is lower than the real metal price. Check the <b>HUID hallmark</b> and confirm the exact carat before paying.';
  } else if (hiddenMakingPct <= 10) {
    tag.textContent = 'Very Good Price (Low Charge)';
    advice.innerHTML = '<strong>Result:</strong> Very honest price! Extra charge under 10% is a great deal.';
  } else if (hiddenMakingPct <= 15) {
    tag.textContent = 'Normal / Fair Price';
    advice.innerHTML = '<strong>Result:</strong> This is normal (10% to 15%) for good designs. You can still politely ask for a small discount.';
  } else if (hiddenMakingPct <= 22) {
    tag.textContent = 'High Charge — Ask for Discount';
    banner.classList.add('warn');
    advice.innerHTML = `<strong>Tip:</strong> You are paying <b>${formatINR(hiddenPerGram)} per gram</b> in extra charges. Ask the shopkeeper for a written bill showing gold rate, weight, and making charge separately.`;
  } else {
    tag.textContent = 'Too Expensive — Do Not Overpay!';
    banner.classList.add('danger');
    advice.innerHTML = '<strong>Warning:</strong> More than 22% extra charge found! The shop may be using a high gold rate, charging gold price for stones, or taking very high making charges.';
  }
}

/* ==========================================================================
   7. COMPARE SHOPS & COPY BILL
   ========================================================================== */
function loadSavedQuotes() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.quotes);
    state.savedQuotes = raw ? JSON.parse(raw) : [];
  } catch {
    state.savedQuotes = [];
  }
  updateSavedCount();
}

function persistQuotes() {
  localStorage.setItem(STORAGE_KEYS.quotes, JSON.stringify(state.savedQuotes));
  updateSavedCount();
  renderCompareTable();
}

function updateSavedCount() {
  $('savedCount').textContent = state.savedQuotes.length;
}

function saveCurrentQuote() {
  if (!state.lastCalculation) return;
  const labelInput = $('quoteNameInput');
  const label = labelInput.value.trim() || `Shop #${state.savedQuotes.length + 1}`;

  state.savedQuotes.unshift({
    id: Date.now(),
    label,
    ...state.lastCalculation,
  });

  labelInput.value = '';
  persistQuotes();
  showToast(`Saved "${label}" in Compare Shops`);
}

function deleteQuote(id) {
  state.savedQuotes = state.savedQuotes.filter((q) => q.id !== id);
  persistQuotes();
}

function renderCompareTable() {
  const empty = $('compareEmpty');
  const wrap = $('compareTableWrap');
  const tbody = $('compareTableBody');

  if (state.savedQuotes.length === 0) {
    empty.classList.remove('hidden');
    wrap.classList.add('hidden');
    return;
  }

  empty.classList.add('hidden');
  wrap.classList.remove('hidden');
  tbody.innerHTML = '';

  state.savedQuotes.forEach((q) => {
    const tr = document.createElement('tr');
    const diffText =
      q.totalOverpay > 0
        ? `<span style="color: var(--danger)">+${formatINR(q.totalOverpay)}</span>`
        : `<span style="color: var(--emerald)">${formatINR(q.totalOverpay)}</span>`;

    tr.innerHTML = `
      <td data-label="Shop / Item"><strong>${escapeHtml(q.label)}</strong></td>
      <td data-label="Metal & Quality">${q.metal} (${q.purityCode})</td>
      <td data-label="Real Weight" class="mono">${q.netWt.toFixed(2)}g</td>
      <td data-label="Shop Rate" class="mono">${formatINR(q.shopRate)}/${q.unitLabel}</td>
      <td data-label="Making %" class="mono">${q.effMakingPct.toFixed(1)}%</td>
      <td data-label="Final Bill" class="mono"><strong>${formatINR(q.shopFinalTotal)}</strong></td>
      <td data-label="Extra Over Market" class="mono">${diffText}</td>
      <td data-label=""><button type="button" class="delete-row-btn" data-id="${q.id}" title="Delete">Remove ✕</button></td>
    `;
    tbody.appendChild(tr);
  });
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (m) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[m]));
}

async function copyReceiptToClipboard() {
  const c = state.lastCalculation;
  if (!c) return;

  const text = [
    `=== REAL ${c.metal.toUpperCase()} PRICE BILL ===`,
    `Quality: ${c.purityCode} | Real Weight: ${c.netWt.toFixed(2)}g (Stones: ${c.stoneWt.toFixed(2)}g)`,
    `Real Metal Price: ${formatINR(c.shopMetalVal)}`,
    c.stoneCost > 0 ? `Stones / Moti Price: ${formatINR(c.stoneCost)}` : null,
    `Making Charge (${c.effMakingPct.toFixed(1)}%): ${formatINR(c.totalMakingAndVA)}`,
    c.hallmarkTotal > 0 ? `Hallmark Stamp: ${formatINR(c.hallmarkTotal)}` : null,
    `GST (${c.gstPct}%): ${formatINR(c.shopGst)}`,
    `--------------------------------`,
    `Final Amount to Pay: ${formatINR(c.shopFinalTotal)}`,
    `Real Market Fair Bill: ${formatINR(c.marketFinalTotal)}`,
  ]
    .filter(Boolean)
    .join('\n');

  try {
    await navigator.clipboard.writeText(text);
    showToast('Bill copied! You can paste it on WhatsApp');
  } catch {
    showToast('Could not copy automatically');
  }
}

/* ==========================================================================
   8. EVENT BINDINGS
   ========================================================================== */
function bindEvents() {
  $('themeToggle').addEventListener('click', toggleTheme);

  // Info mark buttons (event delegation)
  document.addEventListener('click', (e) => {
    const infoBtn = e.target.closest('.info-btn');
    if (infoBtn) {
      openInfoModal(infoBtn.dataset.info);
    }
  });

  // Modal close & language pills
  $('closeInfoModal').addEventListener('click', closeInfoModal);
  $('gotItBtn').addEventListener('click', closeInfoModal);
  $('infoModalBackdrop').addEventListener('click', (e) => {
    if (e.target === $('infoModalBackdrop')) closeInfoModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !$('infoModalBackdrop').classList.contains('hidden')) {
      closeInfoModal();
    }
  });
  document.querySelectorAll('.lang-pill').forEach((btn) => {
    btn.addEventListener('click', () => setHelpLang(btn.dataset.lang));
  });

  // Metal switcher
  document.querySelectorAll('.metal-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchMetal(btn.dataset.metal));
  });

  // Tab navigation
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  // Footer quick-jump tab buttons
  document.querySelectorAll('.footer-link-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      switchTab(btn.dataset.jumpTab);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  // Mobile sticky bar scroll to bill button
  const scrollBtn = $('scrollToBillBtn');
  if (scrollBtn) {
    scrollBtn.addEventListener('click', () => {
      const billEl = $('billSummaryCard');
      if (billEl) {
        billEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  // Forward calculator inputs
  const forwardInputs = [
    'baseRateCarat',
    'silverRateUnit',
    'puritySelect',
    'benchmarkRate',
    'shopRate',
    'grossWeight',
    'stoneWeight',
    'stoneCost',
    'makingType',
    'makingValue',
    'wastagePercent',
    'hallmarkCount',
    'gstPercent',
  ];
  forwardInputs.forEach((id) => {
    $(id).addEventListener('input', () => {
      if (id === 'baseRateCarat' || id === 'silverRateUnit') updateRateLabels();
      calculateForward();
    });
    $(id).addEventListener('change', () => {
      if (id === 'baseRateCarat' || id === 'silverRateUnit') updateRateLabels();
      calculateForward();
    });
  });

  // Reverse calculator inputs
  const reverseInputs = [
    'revFinalPrice',
    'revGstIncluded',
    'revBenchmarkRate',
    'revPurity',
    'revGrossWeight',
    'revStoneWeight',
    'revStoneCost',
  ];
  reverseInputs.forEach((id) => {
    $(id).addEventListener('input', calculateReverse);
    $(id).addEventListener('change', calculateReverse);
  });

  // Reset defaults
  $('resetBtn').addEventListener('click', () => {
    const current = state.metal;
    state.metal = current === 'gold' ? 'silver' : 'gold';
    switchMetal(current);
    showToast('All fields reset to default');
  });

  // Save / Copy / Print
  $('saveQuoteBtn').addEventListener('click', saveCurrentQuote);
  $('copyReceiptBtn').addEventListener('click', copyReceiptToClipboard);
  $('printReceiptBtn').addEventListener('click', () => window.print());

  // Compare table actions
  $('clearQuotesBtn').addEventListener('click', () => {
    state.savedQuotes = [];
    persistQuotes();
    showToast('Cleared all saved shops');
  });

  $('compareTableBody').addEventListener('click', (e) => {
    const btn = e.target.closest('.delete-row-btn');
    if (btn) {
      deleteQuote(Number(btn.dataset.id));
    }
  });
}

document.addEventListener('DOMContentLoaded', init);
