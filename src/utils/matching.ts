import {
  AgeBracket,
  EligibilityAnswers,
  EligibilityMatch,
  LanguageCode,
  Scheme,
  SchemeCategory,
  SpeechLocale,
} from '../types/scheme';

const AGE_RANGE_BY_BRACKET: Record<AgeBracket, [number, number]> = {
  under18: [5, 17],
  '18to25': [18, 25],
  '26to40': [26, 40],
  '41to59': [41, 59],
  '60plus': [60, 90],
};

function overlapsAge(
  bracket: AgeBracket,
  minAge?: number,
  maxAge?: number
): boolean {
  const [userMin, userMax] = AGE_RANGE_BY_BRACKET[bracket];
  const ruleMin = minAge ?? 0;
  const ruleMax = maxAge ?? 120;
  return userMax >= ruleMin && userMin <= ruleMax;
}

export function evaluateEligibility(
  answers: EligibilityAnswers,
  schemes: Scheme[],
  lang: LanguageCode
): EligibilityMatch[] {
  const matches: EligibilityMatch[] = [];

  for (const scheme of schemes) {
    const { rules } = scheme;

    // 1. Gender check
    if (answers.gender && !rules.genders.includes(answers.gender)) {
      continue;
    }

    // 2. Age check
    if (
      answers.age &&
      !overlapsAge(answers.age, rules.minAge, rules.maxAge)
    ) {
      // Special rule: Ayushman Bharat covers all 70+ / 60+ seniors
      const isSeniorUniversalHealth =
        scheme.id === 'ayushman-bharat' && answers.age === '60plus';
      if (!isSeniorUniversalHealth) {
        continue;
      }
    }

    // 3. Income check (except universal 70+ health or Janaushadhi)
    const isSeniorAyushman =
      scheme.id === 'ayushman-bharat' && answers.age === '60plus';
    if (
      answers.income &&
      !rules.incomeBrackets.includes(answers.income) &&
      !isSeniorAyushman
    ) {
      continue;
    }

    // 4. Area check
    if (answers.area && !rules.areas.includes(answers.area)) {
      continue;
    }

    // 5. State focus check
    if (
      rules.stateFocus === 'ap_ts' &&
      answers.region !== 'ap_ts' &&
      answers.occupation !== 'farmer'
    ) {
      continue;
    }

    // Compute relevance score & localized reasons
    let score = 0;
    const reasons: string[] = [];

    // Occupation / category match
    const occMap: Record<string, string[]> = {
      farmer: ['farmer'],
      student: ['student'],
      women: ['women'],
      senior: ['pension', 'senior', 'healthcare'],
      worker: ['employment', 'worker', 'pension'],
      general: ['healthcare', 'any', 'employment'],
    };

    if (answers.occupation) {
      const targetTags = occMap[answers.occupation] || [];
      const matchesOcc = rules.categories.some((c) => targetTags.includes(c));
      if (matchesOcc) {
        score += 40;
        reasons.push(
          lang === 'te'
            ? 'మీరు ఎంచుకున్న వృత్తి / ప్రాధాన్యతకు సరిపోతుంది'
            : lang === 'hi'
              ? 'आपके चयनित व्यवसाय / श्रेणी से मेल खाता है'
              : 'Matches your selected occupation & household profile'
        );
      } else if (rules.categories.includes('any')) {
        score += 15;
      } else {
        // If user specifically picked farmer/student/senior, keep only highly relevant or universal ones
        continue;
      }
    }

    // Age reason
    if (answers.age) {
      score += 15;
      if (scheme.id === 'ayushman-bharat' && answers.age === '60plus') {
        reasons.push(
          lang === 'te'
            ? '70+ వయసు వృద్ధులకు ఆదాయ పరిమితి లేకుండా వయ వందన వర్తిస్తుంది (60–69 వారికి BPL/SECC అర్హత)'
            : lang === 'hi'
              ? '70+ वरिष्ठ नागरिकों को आय सीमा के बिना वय वंदना कवर मिलता है (60–69 के लिए BPL/SECC)'
              : '70+ seniors qualify under Vaya Vandana; ages 60–69 qualify via BPL/SECC rules'
        );
      } else if (rules.minAge !== undefined || rules.maxAge !== undefined) {
        reasons.push(
          lang === 'te'
            ? 'మీ వయసు ఈ పథకం అర్హత పరిధిలో ఉంది'
            : lang === 'hi'
              ? 'आपकी आयु इस योजना की पात्रता सीमा के भीतर है'
              : 'Your age group falls within the eligible range'
        );
      }
    }

    // Income reason
    if (answers.income) {
      score += 15;
      if (answers.income === 'bpl' || answers.income === 'low') {
        reasons.push(
          lang === 'te'
            ? 'మీ కుటుంబ వార్షిక ఆదాయం అర్హత ప్రమాణాలకు సరిపోతుంది'
            : lang === 'hi'
              ? 'आपकी पारिवारिक आय इस योजना की सीमा के अनुरूप है'
              : 'Your household income bracket meets priority criteria'
        );
      } else if (scheme.id === 'pm-janaushadhi' || scheme.id === 'sukanya-samriddhi' || scheme.id === 'pm-mudra') {
        reasons.push(
          lang === 'te'
            ? 'ఆదాయ పరిమితి లేకుండా పౌరులందరికీ అందుబాటులో ఉంది'
            : lang === 'hi'
              ? 'बिना किसी आय सीमा के सभी नागरिकों के लिए उपलब्ध'
              : 'Open across income brackets with no upper income cap'
        );
      }
    }

    // Gender reason
    if (answers.gender === 'female' && rules.categories.includes('women')) {
      score += 20;
      reasons.push(
        lang === 'te'
          ? 'మహిళలు / బాలికల సాధికారత కోసం ప్రత్యేకంగా రూపొందించబడింది'
          : lang === 'hi'
            ? 'महिलाओं और बालिकाओं के सशक्तिकरण के लिए विशेष योजना'
            : 'Dedicated benefit designed for women & girl children'
      );
    }

    // Location / state bonus
    if (rules.stateFocus === 'ap_ts' && answers.region === 'ap_ts') {
      score += 20;
      reasons.push(
        lang === 'te'
          ? 'ఆంధ్రప్రదేశ్ / తెలంగాణ రాష్ట్ర రైతులకు ప్రత్యక్ష లబ్ధి'
          : lang === 'hi'
            ? 'आंध्र प्रदेश / तेलंगाना क्षेत्र के किसानों के लिए विशेष राज्य सहायता'
            : 'Regional match for Andhra Pradesh & Telangana cultivators'
      );
    } else if (answers.area === 'rural' && rules.areas.includes('rural') && !rules.areas.includes('urban')) {
      score += 15;
      reasons.push(
        lang === 'te'
          ? 'గ్రామీణ ప్రాంత నివాసితుల కోసం ప్రత్యేకించబడింది'
          : lang === 'hi'
            ? 'ग्रामीण क्षेत्र के निवासियों के लिए विशेष रूप से उपलब्ध'
            : 'Targeted specifically for rural Gram Panchayat households'
      );
    }

    if (reasons.length === 0) {
      reasons.push(
        lang === 'te'
          ? 'ప్రభుత్వ ప్రాథమిక అర్హత నియమాలకు అనుగుణంగా ఉంది'
          : lang === 'hi'
            ? 'प्रमुख पात्रता मानदंडों के अनुरूप है'
            : 'Meets core scheme eligibility guidelines'
      );
    }

    matches.push({
      scheme,
      score,
      reasons: reasons.slice(0, 3),
    });
  }

  return matches.sort((a, b) => b.score - a.score);
}

const CATEGORY_PATTERNS: Array<{ category: SchemeCategory; terms: string[] }> = [
  {
    category: 'farmer',
    terms: [
      'farmer', 'farm', 'crop', 'kisan', 'agriculture', 'land', 'rythu', 'fasal', 'bharosa', 'bandhu',
      'రైతు', 'వ్యవసాయం', 'పంట', 'భూమి', 'కిసాన్', 'పెట్టుబడి',
      'किसान', 'खेती', 'फसल', 'कृषि', 'जमीन', 'रायथु',
    ],
  },
  {
    category: 'student',
    terms: [
      'student', 'study', 'college', 'school', 'scholarship', 'tuition', 'education', 'fees', 'degree', 'diploma',
      'విద్యార్థి', 'స్కాలర్', 'చదువు', 'కాలేజీ', 'పాఠశాల', 'ఫీజు',
      'छात्र', 'छात्रवृत्ति', 'पढ़ाई', 'कॉलेज', 'स्कूल', 'फीस', 'विद्यार्थी',
    ],
  },
  {
    category: 'women',
    terms: [
      'woman', 'women', 'girl', 'daughter', 'mother', 'gas', 'lpg', 'ujjwala', 'sukanya', 'shg', 'didi', 'mahila',
      'మహిళ', 'ఆడపిల్ల', 'గ్యాస్', 'ఉజ్వల', 'సుకన్య', 'డ్వాక్రా', 'లఖ్‌పతి',
      'महिला', 'लड़की', 'बेटी', 'गैस', 'उज्ज्वला', 'सुकन्या', 'दीदी', 'नारी',
    ],
  },
  {
    category: 'pension',
    terms: [
      'pension', 'old age', 'senior', 'elderly', 'retire', 'atal', 'maandhan', '60',
      'పెన్షన్', 'వృద్ధ', 'అటల్', 'మాన్‌ధన్', 'పదవీ',
      'पेंशन', 'बुजुर्ग', 'वरिष्ठ', 'वृद्धावस्था', 'अटल', 'मानधन',
    ],
  },
  {
    category: 'employment',
    terms: [
      'job', 'work', 'employment', 'loan', 'business', 'shop', 'artisan', 'carpenter', 'tailor', 'vishwakarma', 'mudra', 'nrega', 'mgnrega', 'wage',
      'ఉపాధి', 'పని', 'వ్యాపారం', 'రుణం', 'విశ్వకర్మ', 'ముద్ర', 'కూలీ',
      'रोजगार', 'काम', 'व्यवसाय', 'दुकान', 'ऋण', 'विश्वकर्मा', 'मुद्रा', 'मनरेगा', 'मजदूरी', 'कारीगर',
    ],
  },
  {
    category: 'healthcare',
    terms: [
      'health', 'hospital', 'medical', 'insurance', 'doctor', 'medicine', 'ayushman', 'pmjay', 'pregnant', 'delivery', '5 lakh', 'janaushadhi',
      'ఆరోగ్యం', 'ఆసుపత్రి', 'బీమా', 'మందులు', 'ఆయుష్మాన్', 'వైద్యం', 'గర్భిణి',
      'स्वास्थ्य', 'अस्पताल', 'बीमा', 'दवाई', 'दवा', 'आयुष्मान', 'इलाज', 'गर्भवती', '5 लाख',
    ],
  },
];

export function processVoiceQuery(
  rawQuery: string,
  schemes: Scheme[],
  lang: LanguageCode
): { reply: string; matchedSchemes: Scheme[] } {
  const query = rawQuery.toLowerCase().trim();

  // Score every scheme by keyword overlap + category intent
  const detectedCategories = new Set<SchemeCategory>();
  for (const group of CATEGORY_PATTERNS) {
    if (group.terms.some((term) => query.includes(term))) {
      detectedCategories.add(group.category);
    }
  }

  const scored = schemes
    .map((scheme) => {
      let score = 0;
      if (detectedCategories.has(scheme.category)) {
        score += 10;
      }

      // Direct keyword hits
      for (const kw of scheme.keywords) {
        if (query.includes(kw.toLowerCase())) {
          score += 6;
        }
      }

      // Title / tagline word matches across all 3 languages
      const searchable = [
        scheme.name.en,
        scheme.name.te,
        scheme.name.hi,
        scheme.tagline.en,
        scheme.tagline.te,
        scheme.tagline.hi,
      ]
        .join(' ')
        .toLowerCase();

      const tokens = query.split(/\s+/).filter((t) => t.length >= 2);
      for (const token of tokens) {
        if (searchable.includes(token)) {
          score += 3;
        }
      }

      return { scheme, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  const topMatches = scored.slice(0, 3).map((s) => s.scheme);

  if (topMatches.length === 0) {
    // Provide helpful fallback recommendations across core flagship schemes
    const fallback = schemes.filter((s) =>
      ['pm-kisan', 'ayushman-bharat', 'nsp-scholarship'].includes(s.id)
    );
    const reply =
      lang === 'te'
        ? `మీ ప్రశ్నకు నేరుగా సరిపోయే పథకాలు దొరకలేదు, కానీ మీరు ప్రజాదరణ పొందిన ఈ పథకాలను చూడవచ్చు: ${fallback.map((s) => s.name.te).join(', ')}. "రైతు", "స్కాలర్‌షిప్", "పెన్షన్", లేదా "ఆరోగ్యం" అని అడిగి చూడండి.`
        : lang === 'hi'
          ? `आपके प्रश्न से सटीक मेल नहीं मिला, लेकिन आप इन प्रमुख योजनाओं को देख सकते हैं: ${fallback.map((s) => s.name.hi).join(', ')}। कृपया "किसान", "छात्रवृत्ति", "पेंशन", या "स्वास्थ्य" जैसे शब्दों से पूछें।`
          : `I couldn't find an exact keyword match for "${rawQuery}", so here are three widely used national schemes to explore: ${fallback.map((s) => s.name.en).join(', ')}. Try asking about farmer support, scholarships, women’s schemes, pensions, or healthcare.`;

    return { reply, matchedSchemes: fallback };
  }

  const primary = topMatches[0];
  const others = topMatches.slice(1).map((s) => s.name[lang]);

  let reply = '';
  if (lang === 'te') {
    reply = `మీ అవసరానికి "${primary.name.te}" చాలా ఉపయోగకరంగా ఉంటుంది — ${primary.benefitHighlight.te}. ${primary.tagline.te}.`;
    if (others.length > 0) {
      reply += ` అలాగే ${others.join(' మరియు ')} కూడా పరిశీలించవచ్చు.`;
    }
  } else if (lang === 'hi') {
    reply = `आपकी आवश्यकता के अनुसार "${primary.name.hi}" सबसे उपयुक्त है — ${primary.benefitHighlight.hi}। ${primary.tagline.hi}।`;
    if (others.length > 0) {
      reply += ` इसके अलावा आप ${others.join(' और ')} भी देख सकते हैं।`;
    }
  } else {
    reply = `Based on your query, I recommend ${primary.name.en} (${primary.benefitHighlight.en}) — ${primary.tagline.en}.`;
    if (others.length > 0) {
      reply += ` You may also check ${others.join(' and ')}.`;
    }
  }

  return { reply, matchedSchemes: topMatches };
}

export function isSpeechSynthesisSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined'
  );
}

export function speakText(
  text: string,
  locale: SpeechLocale,
  onStart?: () => void,
  onEnd?: () => void
): boolean {
  if (!isSpeechSynthesisSupported()) {
    onEnd?.();
    return false;
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = locale;
    utterance.rate = 0.96;

    const voices = window.speechSynthesis.getVoices();
    const langPrefix = locale.split('-')[0];
    const matchedVoice =
      voices.find((v) => v.lang.toLowerCase() === locale.toLowerCase()) ||
      voices.find((v) => v.lang.toLowerCase().startsWith(langPrefix));
    if (matchedVoice) {
      utterance.voice = matchedVoice;
    }

    utterance.onstart = () => onStart?.();
    utterance.onend = () => onEnd?.();
    utterance.onerror = () => onEnd?.();

    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    onEnd?.();
    return false;
  }
}

export function stopSpeaking(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore synthesis cancel errors
    }
  }
}
