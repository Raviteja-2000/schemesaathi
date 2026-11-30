import { LanguageCode, SchemeCategory, SpeechLocale } from '../types/scheme';

export const SPEECH_LOCALE_BY_LANG: Record<LanguageCode, SpeechLocale> = {
  en: 'en-IN',
  te: 'te-IN',
  hi: 'hi-IN',
};

export const LANG_BY_SPEECH_LOCALE: Record<SpeechLocale, LanguageCode> = {
  'en-IN': 'en',
  'te-IN': 'te',
  'hi-IN': 'hi',
};

export interface UITranslations {
  brandName: string;
  nav: {
    discover: string;
    voice: string;
    eligibility: string;
    saved: string;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    ctaEligibility: string;
    ctaBrowse: string;
    statSchemes: string;
    statCategories: string;
    statLanguages: string;
  };
  voice: {
    heading: string;
    subheading: string;
    offlineNotice: string;
    illustrativeMatchTag: string;
    micStart: string;
    micListening: string;
    micSpeaking: string;
    micUnsupported: string;
    micPermissionDenied: string;
    micNoSpeech: string;
    micAudioError: string;
    ttsUnsupported: string;
    voiceLanguageLabel: string;
    inputPlaceholder: string;
    sendButton: string;
    clearButton: string;
    listenButton: string;
    stopButton: string;
    samplePromptsLabel: string;
    samplePrompts: string[];
    welcomeMessage: string;
    recommendedHeading: string;
    emptyInputError: string;
    speechErrorFallback: string;
  };
  discovery: {
    heading: string;
    subheading: string;
    searchPlaceholder: string;
    allCategories: string;
    allLevels: string;
    centralLevel: string;
    stateLevel: string;
    resultsCount: string;
    verifiedSourceTag: string;
    noResultsTitle: string;
    noResultsBody: string;
    clearFilters: string;
    viewDetails: string;
    saveScheme: string;
    savedScheme: string;
    officialBadgeCentral: string;
    officialBadgeState: string;
  };
  categories: Record<SchemeCategory, { label: string; shortDesc: string }>;
  eligibility: {
    heading: string;
    subheading: string;
    stepOf: string;
    back: string;
    next: string;
    seeResults: string;
    reset: string;
    refine: string;
    resultsHeading: string;
    resultsSubheading: string;
    illustrativeNotice: string;
    officialDisclaimer: string;
    whyYouQualify: string;
    noMatchesTitle: string;
    noMatchesBody: string;
    steps: {
      occupation: {
        question: string;
        helper: string;
        options: {
          farmer: string;
          student: string;
          women: string;
          senior: string;
          worker: string;
          general: string;
        };
      };
      age: {
        question: string;
        helper: string;
        options: {
          under18: string;
          '18to25': string;
          '26to40': string;
          '41to59': string;
          '60plus': string;
        };
      };
      income: {
        question: string;
        helper: string;
        options: {
          bpl: string;
          low: string;
          middle: string;
          high: string;
        };
      };
      gender: {
        question: string;
        helper: string;
        options: {
          female: string;
          male: string;
          other: string;
        };
      };
      location: {
        question: string;
        helper: string;
        areaLabel: string;
        regionLabel: string;
        areas: {
          rural: string;
          urban: string;
        };
        regions: {
          all: string;
          ap_ts: string;
        };
      };
    };
  };
  modal: {
    close: string;
    verifiedTag: string;
    benefitsHeading: string;
    eligibilityHeading: string;
    documentsHeading: string;
    documentsNote: string;
    stepsHeading: string;
    officialPortal: string;
    readAloud: string;
    stopReading: string;
    ttsUnsupported: string;
    save: string;
    saved: string;
    ministryLabel: string;
  };
  saved: {
    heading: string;
    subheading: string;
    emptyTitle: string;
    emptyBody: string;
    discoverCta: string;
    removeButton: string;
    docsReadyLabel: string;
    guidanceHeading: string;
    checklistHeading: string;
    openDetails: string;
    openPortal: string;
  };
  footer: {
    disclaimer: string;
    note: string;
    downloadZip: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, UITranslations> = {
  en: {
    brandName: 'SchemeSaathi',
    nav: {
      discover: 'Discover',
      voice: 'Voice Help',
      eligibility: 'Eligibility',
      saved: 'Saved',
    },
    hero: {
      kicker: 'Public Welfare Directory · Telugu, Hindi & English',
      title: 'Discover Indian government welfare schemes in your language.',
      subtitle:
        'Explore verified central and state scheme summaries, ask questions by voice or text in Telugu, Hindi, or English, run an illustrative eligibility check, and prepare your application documents.',
      ctaEligibility: 'Check Preliminary Eligibility',
      ctaBrowse: 'Browse All Schemes',
      statSchemes: '18 Official Schemes',
      statCategories: '6 Welfare Categories',
      statLanguages: '3 Supported Languages',
    },
    voice: {
      heading: 'Voice Assistant',
      subheading: 'Speak or type your need to get instant scheme suggestions.',
      offlineNotice: 'API key not set — running in offline/demo mode',
      illustrativeMatchTag: 'Illustrative suggestion — verify full criteria on official portal',
      micStart: 'Tap to Speak',
      micListening: 'Listening... Speak now',
      micSpeaking: 'Speaking recommendation...',
      micUnsupported:
        'Microphone recognition is unavailable in this browser. Use the text query bar or sample prompts below.',
      micPermissionDenied:
        'Microphone permission was denied. Allow mic access in browser settings or use the text box below.',
      micNoSpeech:
        'No speech was detected. Please try speaking closer to your microphone or type your query below.',
      micAudioError:
        'No working microphone was detected on this device. Please type your query below.',
      ttsUnsupported:
        'Voice playback (speech synthesis) is unavailable in this browser. Showing text response.',
      voiceLanguageLabel: 'Voice Language',
      inputPlaceholder: 'Ask about farmer support, scholarships, pension, health...',
      sendButton: 'Ask',
      clearButton: 'Clear',
      listenButton: 'Listen',
      stopButton: 'Stop',
      samplePromptsLabel: 'Try a sample question:',
      samplePrompts: [
        'I am a small farmer looking for financial support',
        'Student scholarship for college fees',
        'Health insurance scheme up to 5 lakh for my family',
        'Pension scheme for senior citizens or workers',
      ],
      welcomeMessage:
        'Namaste! Tap the microphone or choose a sample question below to discover relevant government schemes.',
      recommendedHeading: 'Suggested Schemes',
      emptyInputError: 'Please enter or speak a question first.',
      speechErrorFallback:
        'Could not capture microphone audio. Please type your query below or tap a sample prompt.',
    },
    discovery: {
      heading: 'Scheme Discovery',
      subheading:
        'Filter across six essential welfare categories or search by keyword in any language.',
      searchPlaceholder: 'Search schemes (e.g., PM-KISAN, scholarship, pension, health)...',
      allCategories: 'All Categories',
      allLevels: 'All Levels',
      centralLevel: 'Central Govt',
      stateLevel: 'State Govt',
      resultsCount: 'schemes shown',
      verifiedSourceTag: 'Verified scheme summary',
      noResultsTitle: 'No schemes match your search',
      noResultsBody: 'Try removing a category filter or searching with a broader keyword.',
      clearFilters: 'Clear Filters',
      viewDetails: 'View Details',
      saveScheme: 'Save',
      savedScheme: 'Saved',
      officialBadgeCentral: 'Central Government',
      officialBadgeState: 'State Government',
    },
    categories: {
      farmer: {
        label: 'Farmer',
        shortDesc: 'Income support, crop insurance & credit',
      },
      student: {
        label: 'Student',
        shortDesc: 'Scholarships, fellowships & tuition aid',
      },
      women: {
        label: 'Women',
        shortDesc: 'Clean fuel, savings & self-help support',
      },
      pension: {
        label: 'Pension',
        shortDesc: 'Old-age & unorganized worker pensions',
      },
      employment: {
        label: 'Employment',
        shortDesc: 'Skill loans, artisan tools & rural wages',
      },
      healthcare: {
        label: 'Healthcare',
        shortDesc: 'Hospital cover, maternity & generic medicines',
      },
    },
    eligibility: {
      heading: 'Eligibility Checker',
      subheading:
        'Answer 5 quick questions for an illustrative match against public scheme criteria.',
      stepOf: 'Step',
      back: 'Back',
      next: 'Next',
      seeResults: 'See Preliminary Matches',
      reset: 'Start Over',
      refine: 'Refine Answers',
      resultsHeading: 'Preliminary Scheme Matches',
      resultsSubheading: 'Illustrative matching based on your occupation, age, income bracket, and location.',
      illustrativeNotice: 'Illustrative Eligibility Match',
      officialDisclaimer:
        'Preliminary guidance only. Final eligibility is determined by the relevant government authority.',
      whyYouQualify: 'Why this may apply',
      noMatchesTitle: 'No illustrative matches found',
      noMatchesBody:
        'Try refining your income bracket or occupation category to explore broader central programs.',
      steps: {
        occupation: {
          question: 'Which category best describes you or your household?',
          helper: 'Select your primary occupation or life stage.',
          options: {
            farmer: 'Farmer / Agricultural Cultivator',
            student: 'Student / Youth in School or College',
            women: 'Woman / Homemaker / Woman Entrepreneur',
            senior: 'Senior Citizen / Retired / Elderly Care',
            worker: 'Artisan / Daily Wage / Small Business Worker',
            general: 'Citizen Seeking Family Healthcare or General Aid',
          },
        },
        age: {
          question: 'What is your age group?',
          helper: 'Many scholarships, pensions, and savings schemes have age bands.',
          options: {
            under18: 'Under 18 years',
            '18to25': '18 – 25 years',
            '26to40': '26 – 40 years',
            '41to59': '41 – 59 years',
            '60plus': '60 years and above',
          },
        },
        income: {
          question: 'What is your annual household income bracket?',
          helper: 'Approximate total yearly income from all family members.',
          options: {
            bpl: 'Below ₹1.5 Lakh (BPL / Antyodaya)',
            low: '₹1.5 Lakh – ₹3 Lakh',
            middle: '₹3 Lakh – ₹8 Lakh',
            high: 'Above ₹8 Lakh',
          },
        },
        gender: {
          question: 'Select your gender',
          helper: 'Helps highlight dedicated women and girl-child welfare programs.',
          options: {
            female: 'Female',
            male: 'Male',
            other: 'Other / Prefer to include all',
          },
        },
        location: {
          question: 'Where do you reside?',
          helper: 'Some employment and state farmer programs vary by rural/urban area and state.',
          areaLabel: 'Area Type',
          regionLabel: 'State / Region Focus',
          areas: {
            rural: 'Rural / Gram Panchayat',
            urban: 'Urban / Municipality',
          },
          regions: {
            all: 'All India (Central Schemes)',
            ap_ts: 'Telangana / Andhra Pradesh',
          },
        },
      },
    },
    modal: {
      close: 'Close',
      verifiedTag: 'Verified scheme information',
      benefitsHeading: 'Key Benefits',
      eligibilityHeading: 'Official Eligibility Criteria',
      documentsHeading: 'Required Documents',
      documentsNote: 'Check off documents you already have ready (saved automatically).',
      stepsHeading: 'How to Apply Step-by-Step',
      officialPortal: 'Visit Official Portal',
      readAloud: 'Read Aloud',
      stopReading: 'Stop Audio',
      ttsUnsupported: 'Audio playback is unavailable in this browser.',
      save: 'Save Scheme',
      saved: 'Saved',
      ministryLabel: 'Department',
    },
    saved: {
      heading: 'Saved Schemes & Application Readiness',
      subheading:
        'Your bookmarked schemes are stored locally on this device with step-by-step application guidance and document checklists.',
      emptyTitle: 'No saved schemes yet',
      emptyBody:
        'Bookmark any scheme while browsing or from your eligibility results to track required documents and application steps here.',
      discoverCta: 'Explore Schemes',
      removeButton: 'Remove',
      docsReadyLabel: 'documents ready',
      guidanceHeading: 'Step-by-Step Application Guidance',
      checklistHeading: 'Document Readiness Checklist',
      openDetails: 'Full Details',
      openPortal: 'Official Portal',
    },
    footer: {
      disclaimer:
        'Preliminary guidance only. Final eligibility is determined by the relevant government authority.',
      note: 'Works locally in your browser · No account or API key required',
      downloadZip: 'Download Source (.zip)',
    },
  },

  te: {
    brandName: 'SchemeSaathi',
    nav: {
      discover: 'పథకాలు',
      voice: 'వాయిస్ సహాయం',
      eligibility: 'అర్హత',
      saved: 'సేవ్ చేసినవి',
    },
    hero: {
      kicker: 'ప్రజా సంక్షేమ మార్గదర్శి · తెలుగు, హిందీ & ఇంగ్లీష్',
      title: 'మీ భాషలో భారత ప్రభుత్వ సంక్షేమ పథకాలను సులభంగా తెలుసుకోండి.',
      subtitle:
        'ధృవీకరించబడిన కేంద్ర మరియు రాష్ట్ర ప్రభుత్వ పథకాల వివరాలను చూడండి, తెలుగు, హిందీ లేదా ఇంగ్లీషులో మాట్లాడి లేదా టైప్ చేసి సమాచారం పొందండి, ప్రాథమిక అర్హతను తనిఖీ చేయండి.',
      ctaEligibility: 'ప్రాథమిక అర్హత తనిఖీ చేయండి',
      ctaBrowse: 'అన్ని పథకాలు చూడండి',
      statSchemes: '18 అధికారిక పథకాలు',
      statCategories: '6 సంక్షేమ విభాగాలు',
      statLanguages: '3 భాషలలో అందుబాటు',
    },
    voice: {
      heading: 'వాయిస్ సహాయకుడు',
      subheading: 'మీ అవసరాన్ని మాట్లాడండి లేదా టైప్ చేయండి, వెంటనే పథకాల సూచనలు పొందండి.',
      offlineNotice: 'API key not set — running in offline/demo mode',
      illustrativeMatchTag: 'ఉదాహరణ సూచన మాత్రమే — పూర్తి నియమాలను అధికారిక పోర్టల్‌లో చూడండి',
      micStart: 'మాట్లాడటానికి నొక్కండి',
      micListening: 'వింటున్నాను... ఇప్పుడు మాట్లాడండి',
      micSpeaking: 'సమాచారం వినిపిస్తున్నాము...',
      micUnsupported:
        'ఈ బ్రౌజర్‌లో మైక్రోఫోన్ సపోర్ట్ లేదు. క్రింది టెక్స్ట్ బాక్స్ లేదా నమూనా ప్రశ్నలను ఉపయోగించండి.',
      micPermissionDenied:
        'మైక్రోఫోన్ అనుమతి నిరాకరించబడింది. బ్రౌజర్ సెట్టింగ్స్‌లో అనుమతి ఇవ్వండి లేదా క్రింది టెక్స్ట్ బాక్స్ ఉపయోగించండి.',
      micNoSpeech:
        'మీ మాట వినిపించలేదు. మైక్‌కు దగ్గరగా మాట్లాడండి లేదా క్రింది బాక్స్‌లో టైప్ చేయండి.',
      micAudioError:
        'ఈ పరికరంలో మైక్రోఫోన్ గుర్తించబడలేదు. దయచేసి క్రింది టెక్స్ట్ బాక్స్‌లో అడగండి.',
      ttsUnsupported:
        'ఈ బ్రౌజర్‌లో వాయిస్ ప్లేబ్యాక్ (Speech Synthesis) అందుబాటులో లేదు. టెక్స్ట్ సమాధానం చూపబడుతోంది.',
      voiceLanguageLabel: 'వాయిస్ భాష',
      inputPlaceholder: 'రైతు సహాయం, స్కాలర్‌షిప్, పెన్షన్, ఆరోగ్యం గురించి అడగండి...',
      sendButton: 'అడగండి',
      clearButton: 'క్లియర్',
      listenButton: 'వినండి',
      stopButton: 'ఆపండి',
      samplePromptsLabel: 'నమూనా ప్రశ్నను ఎంచుకోండి:',
      samplePrompts: [
        'నేను చిన్న రైతును, నాకు ఆర్థిక సహాయం పథకాలు చెప్పండి',
        'కాలేజీ విద్యార్థుల కోసం స్కాలర్‌షిప్ పథకం',
        'మా కుటుంబానికి 5 లక్షల ఆరోగ్య బీమా పథకం',
        'వృద్ధులు లేదా కార్మికుల కోసం పెన్షన్ పథకం',
      ],
      welcomeMessage:
        'నమస్కారం! సంబంధిత ప్రభుత్వ పథకాలను తెలుసుకోవడానికి మైక్ నొక్కండి లేదా క్రింది నమూనా ప్రశ్నలలో ఒకదాన్ని ఎంచుకోండి.',
      recommendedHeading: 'సూచించిన పథకాలు',
      emptyInputError: 'దయచేసి ముందుగా ప్రశ్నను టైప్ చేయండి లేదా మాట్లాడండి.',
      speechErrorFallback:
        'మైక్రోఫోన్ ద్వారా వాయిస్ అందలేదు. దయచేసి క్రింది బాక్స్‌లో టైప్ చేయండి లేదా నమూనా ప్రశ్న నొక్కండి.',
    },
    discovery: {
      heading: 'పథకాల అన్వేషణ',
      subheading:
        'ఆరు ప్రధాన విభాగాల ద్వారా ఫిల్టర్ చేయండి లేదా ఏ భాషలోనైనా కీవర్డ్‌తో శోధించండి.',
      searchPlaceholder: 'పథకాలను శోధించండి (ఉదా: PM-KISAN, స్కాలర్‌షిప్, పెన్షన్, ఆరోగ్యం)...',
      allCategories: 'అన్ని విభాగాలు',
      allLevels: 'అన్ని స్థాయిలు',
      centralLevel: 'కేంద్ర ప్రభుత్వం',
      stateLevel: 'రాష్ట్ర ప్రభుత్వం',
      resultsCount: 'పథకాలు కనిపించాయి',
      verifiedSourceTag: 'ధృవీకరించబడిన పథకం సారాంశం',
      noResultsTitle: 'మీ శోధనకు సరిపోయే పథకాలు లేవు',
      noResultsBody: 'దయచేసి విభాగ ఫిల్టర్‌ను తీసివేయండి లేదా వేరే పదంతో శోధించండి.',
      clearFilters: 'ఫిల్టర్లు క్లియర్ చేయండి',
      viewDetails: 'వివరాలు చూడండి',
      saveScheme: 'సేవ్ చేయండి',
      savedScheme: 'సేవ్ అయింది',
      officialBadgeCentral: 'కేంద్ర ప్రభుత్వం',
      officialBadgeState: 'రాష్ట్ర ప్రభుత్వం',
    },
    categories: {
      farmer: {
        label: 'రైతు',
        shortDesc: 'పెట్టుబడి సహాయం, పంట బీమా & రుణాలు',
      },
      student: {
        label: 'విద్యార్థి',
        shortDesc: 'స్కాలర్‌షిప్‌లు, ఫీజు సహాయం & ఫెలోషిప్',
      },
      women: {
        label: 'మహిళలు',
        shortDesc: 'గ్యాస్ సిలిండర్, పొదుపు & స్వయం ఉపాధి',
      },
      pension: {
        label: 'పెన్షన్',
        shortDesc: 'వృద్ధాప్య & అసంఘటిత కార్మిక పెన్షన్లు',
      },
      employment: {
        label: 'ఉపాధి',
        shortDesc: 'నైపుణ్య రుణాలు, పనిముట్లు & ఉపాధి హామీ',
      },
      healthcare: {
        label: 'ఆరోగ్యం',
        shortDesc: 'ఆసుపత్రి బీమా, ప్రసూతి & తక్కువ ధర మందులు',
      },
    },
    eligibility: {
      heading: 'అర్హత తనిఖీ',
      subheading:
        'ప్రాథమిక ఉదాహరణ సరిపోలిక కోసం 5 సులభమైన ప్రశ్నలకు సమాధానం ఇవ్వండి.',
      stepOf: 'దశ',
      back: 'వెనుకకు',
      next: 'తరువాత',
      seeResults: 'ప్రాథమిక ఫలితాలు చూడండి',
      reset: 'మళ్లీ ప్రారంభించండి',
      refine: 'సమాధానాలు మార్చండి',
      resultsHeading: 'ప్రాథమికంగా సరిపోయే పథకాలు',
      resultsSubheading: 'మీ వృత్తి, వయసు, ఆదాయం మరియు నివాస ప్రాంతం ఆధారంగా ఉదాహరణ సరిపోలిక.',
      illustrativeNotice: 'ఉదాహరణ అర్హత సరిపోలిక (Illustrative Match)',
      officialDisclaimer:
        'Preliminary guidance only. Final eligibility is determined by the relevant government authority. (ఇది ప్రాథమిక మార్గదర్శకం మాత్రమే. తుది అర్హతను సంబంధిత ప్రభుత్వ శాఖ నిర్ణయిస్తుంది.)',
      whyYouQualify: 'ఇది మీకు ఎందుకు వర్తించవచ్చు',
      noMatchesTitle: 'సరిపోయే పథకాలు కనుగొనబడలేదు',
      noMatchesBody: 'మరిన్ని కేంద్ర పథకాలను చూడటానికి మీ ఆదాయం లేదా వృత్తి వివరాలను సవరించండి.',
      steps: {
        occupation: {
          question: 'మీరు లేదా మీ కుటుంబం ఏ విభాగానికి చెందుతారు?',
          helper: 'మీ ప్రధాన వృత్తి లేదా పరిస్థితిని ఎంచుకోండి.',
          options: {
            farmer: 'రైతు / వ్యవసాయ సాగుదారు',
            student: 'విద్యార్థి (పాఠశాల లేదా కళాశాల)',
            women: 'మహిళ / గృహిణి / మహిళా పారిశ్రామికవేత్త',
            senior: 'సీనియర్ సిటిజన్ / వృద్ధులు',
            worker: 'చేతివృత్తిదారు / దినసరి కూలీ / చిన్న వ్యాపారి',
            general: 'కుటుంబ ఆరోగ్య లేదా సాధారణ సహాయం కోరే పౌరుడు',
          },
        },
        age: {
          question: 'మీ వయసు ఎంత?',
          helper: 'స్కాలర్‌షిప్, పెన్షన్ మరియు పొదుపు పథకాలకు వయసు ముఖ్యం.',
          options: {
            under18: '18 సంవత్సరాల లోపు',
            '18to25': '18 – 25 సంవత్సరాలు',
            '26to40': '26 – 40 సంవత్సరాలు',
            '41to59': '41 – 59 సంవత్సరాలు',
            '60plus': '60 సంవత్సరాలు మరియు అంతకంటే ఎక్కువ',
          },
        },
        income: {
          question: 'మీ కుటుంబ వార్షిక ఆదాయం ఎంత?',
          helper: 'కుటుంబ సభ్యులందరి సుమారు వార్షిక ఆదాయం.',
          options: {
            bpl: '₹1.5 లక్షల లోపు (BPL / తెల్ల రేషన్ కార్డు)',
            low: '₹1.5 లక్షల – ₹3 లక్షలు',
            middle: '₹3 లక్షల – ₹8 లక్షలు',
            high: '₹8 లక్షల పైన',
          },
        },
        gender: {
          question: 'మీ లింగాన్ని ఎంచుకోండి',
          helper: 'మహిళలు మరియు బాలికల ప్రత్యేక పథకాలను చూపడానికి సహాయపడుతుంది.',
          options: {
            female: 'మహిళ',
            male: 'పురుషుడు',
            other: 'ఇతర / అన్నీ చూపించు',
          },
        },
        location: {
          question: 'మీరు ఎక్కడ నివసిస్తున్నారు?',
          helper: 'కొన్ని ఉపాధి మరియు రాష్ట్ర రైతు పథకాలు ప్రాంతం మీద ఆధారపడతాయి.',
          areaLabel: 'ప్రాంతం',
          regionLabel: 'రాష్ట్రం / ప్రాంతం',
          areas: {
            rural: 'గ్రామీణ ప్రాంతం (గ్రామ పంచాయతీ)',
            urban: 'పట్టణ ప్రాంతం (మున్సిపాలిటీ)',
          },
          regions: {
            all: 'భారతదేశం అంతటా (కేంద్ర పథకాలు)',
            ap_ts: 'తెలంగాణ / ఆంధ్రప్రదేశ్',
          },
        },
      },
    },
    modal: {
      close: 'మూసివేయండి',
      verifiedTag: 'ధృవీకరించబడిన పథకం సమాచారం',
      benefitsHeading: 'ప్రధాన ప్రయోజనాలు',
      eligibilityHeading: 'అధికారిక అర్హత నియమాలు',
      documentsHeading: 'అవసరమైన పత్రాలు',
      documentsNote: 'మీ వద్ద సిద్ధంగా ఉన్న పత్రాలను టిక్ చేయండి (ఆటోమేటిక్‌గా సేవ్ అవుతుంది).',
      stepsHeading: 'దరఖాస్తు విధానం (దశల వారీగా)',
      officialPortal: 'అధికారిక వెబ్‌సైట్‌కు వెళ్లండి',
      readAloud: 'వాయిస్‌లో వినండి',
      stopReading: 'వాయిస్ ఆపండి',
      ttsUnsupported: 'ఈ బ్రౌజర్‌లో వాయిస్ ప్లేబ్యాక్ అందుబాటులో లేదు.',
      save: 'పథకం సేవ్ చేయండి',
      saved: 'సేవ్ చేయబడింది',
      ministryLabel: 'శాఖ',
    },
    saved: {
      heading: 'సేవ్ చేసిన పథకాలు & దరఖాస్తు సన్నద్ధత',
      subheading:
        'మీరు సేవ్ చేసిన పథకాలు, దరఖాస్తు దశలు మరియు పత్రాల చెక్‌లిస్ట్ ఇక్కడ భద్రంగా ఉంటాయి.',
      emptyTitle: 'ఇంకా ఏ పథకాలు సేవ్ చేయలేదు',
      emptyBody:
        'పథకాల విభాగం లేదా అర్హత ఫలితాల నుండి మీకు కావాల్సిన పథకాలను సేవ్ చేసుకుని, పత్రాలను సిద్ధం చేసుకోండి.',
      discoverCta: 'పథకాలను చూడండి',
      removeButton: 'తొలగించండి',
      docsReadyLabel: 'పత్రాలు సిద్ధంగా ఉన్నాయి',
      guidanceHeading: 'దశల వారీ దరఖాస్తు మార్గదర్శి',
      checklistHeading: 'పత్రాల సన్నద్ధత చెక్‌లిస్ట్',
      openDetails: 'పూర్తి వివరాలు',
      openPortal: 'అధికారిక పోర్టల్',
    },
    footer: {
      disclaimer:
        'Preliminary guidance only. Final eligibility is determined by the relevant government authority.',
      note: 'మీ బ్రౌజర్‌లోనే పనిచేస్తుంది · ఖాతా లేదా API కీ అవసరం లేదు',
      downloadZip: 'సోర్స్ కోడ్ (.zip)',
    },
  },

  hi: {
    brandName: 'SchemeSaathi',
    nav: {
      discover: 'योजनाएं',
      voice: 'वॉइस मदद',
      eligibility: 'पात्रता',
      saved: 'सहेजी गई',
    },
    hero: {
      kicker: 'जन कल्याण निर्देशिका · तेलुगु, हिंदी और अंग्रेजी',
      title: 'अपनी भाषा में भारतीय सरकारी कल्याण योजनाएं खोजें।',
      subtitle:
        'सत्यापित केंद्र और राज्य सरकार की योजनाओं का सारांश देखें, हिंदी, तेलुगु या अंग्रेजी में बोलकर या लिखकर जानकारी पाएं, प्रारंभिक पात्रता जांचें और दस्तावेज तैयार करें।',
      ctaEligibility: 'प्रारंभिक पात्रता जांचें',
      ctaBrowse: 'सभी योजनाएं देखें',
      statSchemes: '18 आधिकारिक योजनाएं',
      statCategories: '6 कल्याण श्रेणियां',
      statLanguages: '3 भाषाओं में उपलब्ध',
    },
    voice: {
      heading: 'वॉइस सहायक',
      subheading: 'बोलकर या लिखकर अपनी जरूरत बताएं और तुरंत योजनाओं के सुझाव पाएं।',
      offlineNotice: 'API key not set — running in offline/demo mode',
      illustrativeMatchTag: 'प्रारंभिक सुझाव — अंतिम नियमों के लिए आधिकारिक पोर्टल देखें',
      micStart: 'बोलने के लिए दबाएं',
      micListening: 'सुन रहे हैं... अब बोलें',
      micSpeaking: 'सुझाव सुनाया जा रहा है...',
      micUnsupported:
        'इस ब्राउज़र में माइक्रोफ़ोन उपलब्ध नहीं है। कृपया नीचे दिए गए टेक्स्ट बॉक्स या उदाहरण प्रश्नों का उपयोग करें।',
      micPermissionDenied:
        'माइक्रोफ़ोन की अनुमति अस्वीकार की गई। ब्राउज़र सेटिंग्स में अनुमति दें या नीचे टेक्स्ट बॉक्स का उपयोग करें।',
      micNoSpeech:
        'कोई आवाज़ नहीं सुनी गई। कृपया माइक के पास बोलें या नीचे अपना प्रश्न लिखें।',
      micAudioError:
        'इस डिवाइस में माइक्रोफ़ोन नहीं मिला। कृपया नीचे टेक्स्ट बॉक्स में पूछें।',
      ttsUnsupported:
        'इस ब्राउज़र में वॉइस प्लेबैक (Speech Synthesis) उपलब्ध नहीं है। टेक्स्ट उत्तर दिखाया जा रहा है।',
      voiceLanguageLabel: 'वॉइस भाषा',
      inputPlaceholder: 'किसान सहायता, छात्रवृत्ति, पेंशन, स्वास्थ्य बीमा के बारे में पूछें...',
      sendButton: 'पूछें',
      clearButton: 'साफ़ करें',
      listenButton: 'सुनें',
      stopButton: 'रोकें',
      samplePromptsLabel: 'उदाहरण प्रश्न चुनें:',
      samplePrompts: [
        'मैं एक छोटा किसान हूँ, मुझे आर्थिक मदद की योजनाएं बताएं',
        'कॉलेज की पढ़ाई के लिए छात्रवृत्ति योजना',
        'परिवार के लिए 5 लाख रुपये तक का स्वास्थ्य बीमा',
        'बुजुर्गों या श्रमिकों के लिए पेंशन योजना',
      ],
      welcomeMessage:
        'नमस्ते! संबंधित सरकारी योजनाएं जानने के लिए माइक बटन दबाएं या नीचे कोई उदाहरण प्रश्न चुनें।',
      recommendedHeading: 'सुझाई गई योजनाएं',
      emptyInputError: 'कृपया पहले अपना प्रश्न बोलें या लिखें।',
      speechErrorFallback:
        'माइक्रोफ़ोन से आवाज़ नहीं मिल सकी। कृपया नीचे अपना प्रश्न लिखें या उदाहरण चुनें।',
    },
    discovery: {
      heading: 'योजना खोजें',
      subheading:
        'छह प्रमुख कल्याण श्रेणियों से फ़िल्टर करें या किसी भी भाषा में कीवर्ड से खोजें।',
      searchPlaceholder: 'योजना खोजें (जैसे: PM-KISAN, छात्रवृत्ति, पेंशन, आयुष्मान)...',
      allCategories: 'सभी श्रेणियां',
      allLevels: 'सभी स्तर',
      centralLevel: 'केंद्र सरकार',
      stateLevel: 'राज्य सरकार',
      resultsCount: 'योजनाएं मिलीं',
      verifiedSourceTag: 'सत्यापित योजना सारांश',
      noResultsTitle: 'आपकी खोज से मेल खाने वाली कोई योजना नहीं मिली',
      noResultsBody: 'कृपया श्रेणी फ़िल्टर हटाएं या किसी सामान्य शब्द से खोजें।',
      clearFilters: 'फ़िल्टर साफ़ करें',
      viewDetails: 'विवरण देखें',
      saveScheme: 'सहेजें',
      savedScheme: 'सहेजी गई',
      officialBadgeCentral: 'केंद्र सरकार',
      officialBadgeState: 'राज्य सरकार',
    },
    categories: {
      farmer: {
        label: 'किसान',
        shortDesc: 'आय सहायता, फसल बीमा और कृषि ऋण',
      },
      student: {
        label: 'छात्र',
        shortDesc: 'छात्रवृत्ति, फेलोशिप और ट्यूशन सहायता',
      },
      women: {
        label: 'महिलाएं',
        shortDesc: 'मुफ्त गैस कनेक्शन, बचत और सशक्तिकरण',
      },
      pension: {
        label: 'पेंशन',
        shortDesc: 'वृद्धावस्था और असंगठित श्रमिक पेंशन',
      },
      employment: {
        label: 'रोजगार',
        shortDesc: 'कौशल ऋण, कारीगर टूलकिट और ग्रामीण रोजगार',
      },
      healthcare: {
        label: 'स्वास्थ्य',
        shortDesc: 'अस्पताल बीमा, मातृत्व और सस्ती दवाएं',
      },
    },
    eligibility: {
      heading: 'पात्रता जांचक',
      subheading:
        'सरकारी योजनाओं से प्रारंभिक मिलान देखने के लिए 5 आसान सवालों के जवाब दें।',
      stepOf: 'चरण',
      back: 'पीछे',
      next: 'आगे',
      seeResults: 'प्रारंभिक परिणाम देखें',
      reset: 'फिर से शुरू करें',
      refine: 'जवाब बदलें',
      resultsHeading: 'प्रारंभिक मिलान वाली योजनाएं',
      resultsSubheading: 'आपके व्यवसाय, आयु, वार्षिक आय और निवास क्षेत्र के आधार पर उदाहरण मिलान।',
      illustrativeNotice: 'उदाहरण पात्रता मिलान (Illustrative Match)',
      officialDisclaimer:
        'Preliminary guidance only. Final eligibility is determined by the relevant government authority. (यह केवल प्रारंभिक मार्गदर्शन है। अंतिम पात्रता संबंधित सरकारी प्राधिकरण द्वारा तय की जाती है।)',
      whyYouQualify: 'यह क्यों लागू हो सकता है',
      noMatchesTitle: 'कोई सटीक मिलान नहीं मिला',
      noMatchesBody:
        'अधिक केंद्रीय योजनाएं देखने के लिए अपनी आय सीमा या श्रेणी के उत्तर को संशोधित करें।',
      steps: {
        occupation: {
          question: 'आप या आपका परिवार किस श्रेणी में आता है?',
          helper: 'अपना मुख्य व्यवसाय या स्थिति चुनें।',
          options: {
            farmer: 'किसान / कृषि काश्तकार',
            student: 'छात्र (स्कूल या कॉलेज विद्यार्थी)',
            women: 'महिला / गृहिणी / महिला उद्यमी',
            senior: 'वरिष्ठ नागरिक / बुजुर्ग',
            worker: 'कारीगर / दिहाड़ी मजदूर / छोटा व्यापारी',
            general: 'परिवार स्वास्थ्य या सामान्य सहायता चाहने वाले नागरिक',
          },
        },
        age: {
          question: 'आपका आयु वर्ग क्या है?',
          helper: 'छात्रवृत्ति, पेंशन और बचत योजनाओं में आयु सीमा लागू होती है।',
          options: {
            under18: '18 वर्ष से कम',
            '18to25': '18 – 25 वर्ष',
            '26to40': '26 – 40 वर्ष',
            '41to59': '41 – 59 वर्ष',
            '60plus': '60 वर्ष और उससे अधिक',
          },
        },
        income: {
          question: 'आपकी वार्षिक पारिवारिक आय कितनी है?',
          helper: 'सभी परिवार के सदस्यों की अनुमानित सालाना आय।',
          options: {
            bpl: '₹1.5 लाख से कम (BPL / अंत्योदय)',
            low: '₹1.5 लाख – ₹3 लाख',
            middle: '₹3 लाख – ₹8 लाख',
            high: '₹8 लाख से अधिक',
          },
        },
        gender: {
          question: 'अपना लिंग चुनें',
          helper: 'महिलाओं और बालिकाओं की विशेष योजनाओं को दिखाने में मदद करता है।',
          options: {
            female: 'महिला',
            male: 'पुरुष',
            other: 'अन्य / सभी दिखाएं',
          },
        },
        location: {
          question: 'आप कहाँ निवास करते हैं?',
          helper: 'कुछ रोजगार और राज्य किसान योजनाएं ग्रामीण/शहरी क्षेत्र पर निर्भर करती हैं।',
          areaLabel: 'क्षेत्र का प्रकार',
          regionLabel: 'राज्य / क्षेत्र',
          areas: {
            rural: 'ग्रामीण (ग्राम पंचायत)',
            urban: 'शहरी (नगर पालिका)',
          },
          regions: {
            all: 'पूरा भारत (केंद्र सरकार की योजनाएं)',
            ap_ts: 'तेलंगाना / आंध्र प्रदेश',
          },
        },
      },
    },
    modal: {
      close: 'बंद करें',
      verifiedTag: 'सत्यापित योजना जानकारी',
      benefitsHeading: 'मुख्य लाभ',
      eligibilityHeading: 'आधिकारिक पात्रता मानदंड',
      documentsHeading: 'आवश्यक दस्तावेज़',
      documentsNote: 'जो दस्तावेज़ आपके पास तैयार हैं उन्हें टिक करें (स्वतः सहेजा जाएगा)।',
      stepsHeading: 'आवेदन करने की चरणबद्ध प्रक्रिया',
      officialPortal: 'आधिकारिक पोर्टल पर जाएं',
      readAloud: 'आवाज़ में सुनें',
      stopReading: 'आवाज़ रोकें',
      ttsUnsupported: 'इस ब्राउज़र में वॉइस प्लेबैक उपलब्ध नहीं है।',
      save: 'योजना सहेजें',
      saved: 'सहेजी गई',
      ministryLabel: 'विभाग',
    },
    saved: {
      heading: 'सहेजी गई योजनाएं और आवेदन तैयारी',
      subheading:
        'आपकी बुकमार्क की गई योजनाएं इस डिवाइस में चरणबद्ध आवेदन मार्गदर्शन और दस्तावेज़ चेकलिस्ट के साथ सहेजी जाती हैं।',
      emptyTitle: 'अभी कोई योजना सहेजी नहीं गई है',
      emptyBody:
        'दस्तावेज़ चेकलिस्ट और आवेदन चरणों को ट्रैक करने के लिए किसी भी योजना पर सहेजें बटन दबाएं।',
      discoverCta: 'योजनाएं खोजें',
      removeButton: 'हटाएं',
      docsReadyLabel: 'दस्तावेज़ तैयार',
      guidanceHeading: 'चरणबद्ध आवेदन मार्गदर्शन',
      checklistHeading: 'दस्तावेज़ तैयारी चेकलिस्ट',
      openDetails: 'पूरा विवरण',
      openPortal: 'आधिकारिक पोर्टल',
    },
    footer: {
      disclaimer:
        'Preliminary guidance only. Final eligibility is determined by the relevant government authority.',
      note: 'आपके ब्राउज़र में स्थानीय रूप से चलता है · किसी खाते या API कुंजी की आवश्यकता नहीं',
      downloadZip: 'सोर्स कोड (.zip)',
    },
  },
};
