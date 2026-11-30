import { Scheme } from '../types/scheme';

export const SCHEMES: Scheme[] = [
  // =========================================================================
  // 1. FARMER (3 Schemes)
  // =========================================================================
  {
    id: 'pm-kisan',
    category: 'farmer',
    level: 'central',
    officialPortal: 'https://pmkisan.gov.in/',
    name: {
      en: 'PM-KISAN Samman Nidhi',
      te: 'పీఎం-కిసాన్ సమ్మాన్ నిధి',
      hi: 'पीएम-किसान सम्मान निधि',
    },
    tagline: {
      en: '₹6,000 annual direct income support for landholding farmer families',
      te: 'భూమి ఉన్న రైతు కుటుంబాలకు ఏటా ₹6,000 నేరుగా ఆర్థిక సహాయం',
      hi: 'भूमिधारक किसान परिवारों को प्रति वर्ष ₹6,000 की सीधी आय सहायता',
    },
    ministry: {
      en: 'Ministry of Agriculture & Farmers Welfare',
      te: 'వ్యవసాయ మరియు రైతు సంక్షేమ మంత్రిత్వ శాఖ',
      hi: 'कृषि एवं किसान कल्याण मंत्रालय',
    },
    benefitHighlight: {
      en: '₹6,000 / year in 3 installments',
      te: 'ఏటా ₹6,000 (3 విడతలలో)',
      hi: '₹6,000 / वर्ष (3 किस्तों में)',
    },
    benefitsSummary: {
      en: 'Eligible landholding farmer families receive ₹6,000 per year, transferred directly to their Aadhaar-linked bank account in three equal installments of ₹2,000 every four months.',
      te: 'అర్హులైన భూమి ఉన్న రైతు కుటుంబాలకు ఏటా ₹6,000 చొప్పున, ప్రతి నాలుగు నెలలకు ₹2,000 వంతున మూడు సమాన విడతలలో నేరుగా బ్యాంకు ఖాతాలో జమ చేస్తారు.',
      hi: 'पात्र भूमिधारक किसान परिवारों को हर चार महीने में ₹2,000 की तीन समान किस्तों में कुल ₹6,000 प्रति वर्ष सीधे उनके आधार-लिंक्ड बैंक खाते में प्राप्त होते हैं।',
    },
    eligibilityCriteria: {
      en: [
        'Must be an Indian citizen and landholding farmer family with cultivable land.',
        'Land ownership records must be updated in state revenue registers.',
        'Bank account must be seeded with Aadhaar and e-KYC completed.',
        'Institutional landholders, serving/retired govt officers, and income taxpayers are excluded.',
      ],
      te: [
        'భారతీయ పౌరుడై ఉండి, సాగు భూమి కలిగిన రైతు కుటుంబమై ఉండాలి.',
        'రాష్ట్ర రెవెన్యూ రికార్డులలో భూమి యాజమాన్య వివరాలు నమోదై ఉండాలి.',
        'బ్యాంకు ఖాతా ఆధార్‌తో అనుసంధానమై e-KYC పూర్తి చేసి ఉండాలి.',
        'ప్రభుత్వ ఉద్యోగులు, ఆదాయపు పన్ను చెల్లించేవారు అర్హులు కారు.',
      ],
      hi: [
        'भारतीय नागरिक और कृषि योग्य भूमि वाले किसान परिवार का सदस्य होना चाहिए।',
        'राज्य राजस्व अभिलेखों में भूमि स्वामित्व दर्ज होना आवश्यक है।',
        'बैंक खाता आधार से जुड़ा होना चाहिए और e-KYC पूर्ण होना चाहिए।',
        'सरकारी अधिकारी और आयकर दाता इस योजना के पात्र नहीं हैं।',
      ],
    },
    requiredDocuments: {
      en: [
        'Aadhaar Card (with active mobile number for OTP)',
        'Landholding Papers / Pattadar Passbook / Khatauni',
        'Aadhaar-linked Bank Account Passbook',
        'Active Mobile Number',
      ],
      te: [
        'ఆధార్ కార్డు (OTP కోసం మొబైల్ నంబర్ లింక్ అయి ఉండాలి)',
        'భూమి పట్టాదారు పాస్‌బుక్ / 1B రికార్డు',
        'ఆధార్ లింక్ అయిన బ్యాంకు ఖాతా పాస్‌బుక్',
        'యాక్టివ్ మొబైల్ నంబర్',
      ],
      hi: [
        'आधार कार्ड (ओटीपी के लिए सक्रिय मोबाइल नंबर सहित)',
        'भूमि स्वामित्व दस्तावेज़ / खतौनी / भू-अधिकार पुस्तिका',
        'आधार से जुड़ा बैंक खाता पासबुक',
        'सक्रिय मोबाइल नंबर',
      ],
    },
    applicationSteps: {
      en: [
        'Visit the official PM-KISAN portal (pmkisan.gov.in) and select "New Farmer Registration".',
        'Enter your Aadhaar number, mobile number, and select your state.',
        'Verify OTP and upload/enter land record details (Survey/Khata number).',
        'Complete mandatory e-KYC online via OTP or at the nearest Common Service Centre (CSC).',
      ],
      te: [
        'అధికారిక PM-KISAN పోర్టల్ (pmkisan.gov.in)లో "New Farmer Registration" ఎంచుకోండి.',
        'మీ ఆధార్ నంబర్, మొబైల్ నంబర్ మరియు రాష్ట్రం నమోదు చేయండి.',
        'OTP ధృవీకరించి మీ భూమి సర్వే/ఖాతా వివరాలను నమోదు చేయండి.',
        'సమీప CSC కేంద్రం లేదా ఆన్‌లైన్ ద్వారా e-KYC పూర్తి చేయండి.',
      ],
      hi: [
        'आधिकारिक PM-KISAN पोर्टल (pmkisan.gov.in) पर जाएं और "New Farmer Registration" चुनें।',
        'अपना आधार नंबर, मोबाइल नंबर दर्ज करें और राज्य चुनें।',
        'ओटीपी सत्यापित करें और अपनी भूमि खतौनी/सर्वे नंबर का विवरण भरें।',
        'ऑनलाइन ओटीपी या नजदीकी सीएससी (CSC) केंद्र से अनिवार्य e-KYC पूरा करें।',
      ],
    },
    keywords: [
      'farmer', 'kisan', 'pm kisan', 'agriculture', 'crop', 'land', '6000',
      'రైతు', 'కిసాన్', 'వ్యవసాయం', 'భూమి', 'rythu',
      'किसान', 'खेती', 'कृषि', 'जमीन',
    ],
    rules: {
      categories: ['farmer'],
      minAge: 18,
      incomeBrackets: ['bpl', 'low', 'middle'],
      genders: ['female', 'male', 'other'],
      areas: ['rural', 'urban'],
      stateFocus: 'all',
    },
  },
  {
    id: 'pm-fasal-bima',
    category: 'farmer',
    level: 'central',
    officialPortal: 'https://pmfby.gov.in/',
    name: {
      en: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
      te: 'ప్రధానమంత్రి ఫసల్ బీమా యోజన (PMFBY)',
      hi: 'प्रधानमंत्री फसल बीमा योजना (PMFBY)',
    },
    tagline: {
      en: 'Low-premium crop insurance protecting farmers against natural calamities',
      te: 'ప్రకృతి వైపరీత్యాల నుండి రైతుల పంటలకు తక్కువ ప్రీమియంతో పంట బీమా',
      hi: 'प्राकृतिक आपदाओं से फसल नुकसान पर किसानों के लिए कम प्रीमियम वाला फसल बीमा',
    },
    ministry: {
      en: 'Ministry of Agriculture & Farmers Welfare',
      te: 'వ్యవసాయ మరియు రైతు సంక్షేమ మంత్రిత్వ శాఖ',
      hi: 'कृषि एवं किसान कल्याण मंत्रालय',
    },
    benefitHighlight: {
      en: 'Only 1.5% – 2% farmer premium',
      te: 'రైతు ప్రీమియం కేవలం 1.5% – 2%',
      hi: 'किसान प्रीमियम केवल 1.5% – 2%',
    },
    benefitsSummary: {
      en: 'Provides comprehensive crop loss coverage from pre-sowing to post-harvest against droughts, floods, cyclones, pests, and unseasonal rains. Farmers pay a capped premium of 2% for Kharif and 1.5% for Rabi crops.',
      te: 'విత్తనం వేసినప్పటి నుండి కోత తర్వాత వరకు కరువు, వరదలు, తుఫాన్లు, చీడపీడల వల్ల పంట నష్టానికి పూర్తి బీమా కవరేజీ లభిస్తుంది. ఖరీఫ్‌కు 2%, రబీకి 1.5% మాత్రమే ప్రీమియం.',
      hi: 'बुवाई से कटाई के बाद तक सूखा, बाढ़, ओलावृष्टि, कीट और बेमौसम बारिश से होने वाले नुकसान की भरपाई करता है। खरीफ फसलों पर केवल 2% और रबी पर 1.5% प्रीमियम देना होता है।',
    },
    eligibilityCriteria: {
      en: [
        'All farmers including sharecroppers and tenant farmers growing notified crops.',
        'Voluntary for both loanee and non-loanee farmers.',
        'Crop sowing details must be declared within the seasonal cut-off date.',
      ],
      te: [
        'నోటిఫైడ్ పంటలు సాగు చేసే భూమి యజమానులు మరియు కౌలు రైతులు అర్హులు.',
        'బ్యాంకు రుణం తీసుకున్న మరియు తీసుకోని రైతులందరికీ ఐచ్ఛికంగా అందుబాటులో ఉంది.',
        'గడువు తేదీ లోపు పంట సాగు వివరాలను నమోదు చేయాలి.',
      ],
      hi: [
        'अधिसूचित फसलें उगाने वाले सभी किसान, बटाईदार और किराएदार किसान पात्र हैं।',
        'ऋणी और गैर-ऋणी दोनों किसानों के लिए स्वैच्छिक।',
        'बुवाई का विवरण निर्धारित समय सीमा के भीतर दर्ज होना चाहिए।',
      ],
    },
    requiredDocuments: {
      en: [
        'Aadhaar Card',
        'Bank Account Details / Passbook',
        'Land Record (RoR) or Registered Lease Agreement',
        'Sowing Certificate from Village Revenue Officer / Patwari',
      ],
      te: [
        'ఆధార్ కార్డు',
        'బ్యాంకు ఖాతా పాస్‌బుక్',
        'భూమి రికార్డు లేదా కౌలు ఒప్పంద పత్రం',
        'గ్రామ రెవెన్యూ అధికారి పంట సాగు ధృవీకరణ పత్రం',
      ],
      hi: [
        'आधार कार्ड',
        'बैंक खाता पासबुक',
        'भूमि रिकॉर्ड (खतौनी) या किराया अनुबंध',
        'पटवारी / ग्राम अधिकारी द्वारा जारी बुवाई प्रमाण पत्र',
      ],
    },
    applicationSteps: {
      en: [
        'Visit pmfby.gov.in or your nearest bank branch / CSC center before the seasonal deadline.',
        'Select "Farmer Corner" and create an account using your mobile number.',
        'Choose your district, crop season (Kharif/Rabi), and insured area.',
        'Pay the subsidized farmer premium online and download the policy receipt.',
      ],
      te: [
        'గడువు లోపు pmfby.gov.in లేదా సమీప బ్యాంకు / CSC కేంద్రాన్ని సందర్శించండి.',
        '"Farmer Corner" లో మీ మొబైల్ నంబర్‌తో లాగిన్ అవ్వండి.',
        'మీ జిల్లా, పంట కాలం (ఖరీఫ్/రబీ) మరియు విస్తీర్ణం ఎంచుకోండి.',
        'సబ్సిడీ ప్రీమియం చెల్లించి బీమా రసీదును డౌన్‌లోడ్ చేసుకోండి.',
      ],
      hi: [
        'निर्धारित अंतिम तिथि से पहले pmfby.gov.in या नजदीकी बैंक / CSC केंद्र पर जाएं।',
        '"Farmer Corner" में अपने मोबाइल नंबर से पंजीकरण करें।',
        'अपना जिला, फसल का मौसम (खरीफ/रबी) और भूमि क्षेत्र चुनें।',
        'सब्सिडी वाला प्रीमियम ऑनलाइन जमा करें और पॉलिसी रसीद डाउनलोड करें।',
      ],
    },
    keywords: [
      'crop', 'insurance', 'fasal bima', 'farmer', 'rain', 'flood', 'drought',
      'పంట బీమా', 'ఫసల్ బీమా', 'రైతు', 'కౌలు',
      'फसल बीमा', 'किसान', 'बाढ़', 'सूखा',
    ],
    rules: {
      categories: ['farmer'],
      minAge: 18,
      incomeBrackets: ['bpl', 'low', 'middle', 'high'],
      genders: ['female', 'male', 'other'],
      areas: ['rural'],
      stateFocus: 'all',
    },
  },
  {
    id: 'rythu-bharosa',
    category: 'farmer',
    level: 'state',
    stateLabel: {
      en: 'Telangana',
      te: 'తెలంగాణ',
      hi: 'तेलंगाना',
    },
    officialPortal: 'https://rythubharosa.telangana.gov.in/',
    name: {
      en: 'Telangana Rythu Bharosa Investment Support',
      te: 'తెలంగాణ రైతు భరోసా పెట్టుబడి సహాయం',
      hi: 'तेलंगाना रायथु भरोसा कृषि निवेश सहायता',
    },
    tagline: {
      en: 'Seasonal crop investment assistance per acre for Telangana farmers',
      te: 'తెలంగాణ రైతులకు ఎకరాకు పంట పెట్టుబడి ఆర్థిక సహాయం',
      hi: 'तेलंगाना के किसानों को प्रति एकड़ फसल निवेश सहायता',
    },
    ministry: {
      en: 'Department of Agriculture, Government of Telangana',
      te: 'వ్యవసాయ శాఖ, తెలంగాణ ప్రభుత్వం',
      hi: 'कृषि विभाग, तेलंगाना सरकार',
    },
    benefitHighlight: {
      en: '₹12,000 / acre / year',
      te: 'ఎకరాకు ఏటా ₹12,000',
      hi: '₹12,000 / एकड़ / वर्ष',
    },
    benefitsSummary: {
      en: 'Provides ₹6,000 per acre per crop season (₹12,000 per acre annually across Kharif and Rabi) directly into farmers’ bank accounts to cover seeds, fertilizers, and timely cultivation expenses.',
      te: 'ఖరీఫ్ మరియు రబీ సీజన్లలో ఎకరాకు ₹6,000 చొప్పున (ఏటా ఎకరాకు ₹12,000) రైతుల బ్యాంకు ఖాతాలలో నేరుగా పెట్టుబడి సహాయం అందిస్తుంది.',
      hi: 'खरीफ और रबी मौसम में प्रति एकड़ ₹6,000 (सालाना ₹12,000 प्रति एकड़) सीधे किसानों के बैंक खातों में बीज और खाद के खर्च के लिए भेजे जाते हैं।',
    },
    eligibilityCriteria: {
      en: [
        'Permanent resident farmer cultivating agricultural land in Telangana.',
        'Must hold valid land records / Pattadar Passbook in Telangana revenue registers.',
        'Aadhaar and NPCI-mapped bank account required.',
      ],
      te: [
        'తెలంగాణలో వ్యవసాయ భూమి కలిగిన శాశ్వత నివాస రైతులై ఉండాలి.',
        'తెలంగాణ రెవెన్యూ రికార్డులలో చెల్లుబాటు అయ్యే పట్టాదారు పాస్‌బుక్ ఉండాలి.',
        'ఆధార్ మరియు NPCI లింక్ అయిన బ్యాంకు ఖాతా ఉండాలి.',
      ],
      hi: [
        'तेलंगाना राज्य का स्थायी निवासी और कृषि भूमि धारक किसान होना चाहिए।',
        'तेलंगाना राजस्व रिकॉर्ड में वैध पट्टादार पासबुक होना आवश्यक है।',
        'आधार और एनपीसीआई (NPCI) से जुड़ा बैंक खाता होना चाहिए।',
      ],
    },
    requiredDocuments: {
      en: [
        'Pattadar Passbook / Title Deed',
        'Aadhaar Card',
        'Bank Passbook with IFSC',
        'Ration Card / Residence Proof',
      ],
      te: [
        'పట్టాదారు పాస్‌బుక్ / టైటిల్ డీడ్',
        'ఆధార్ కార్డు',
        'బ్యాంకు పాస్‌బుక్ (IFSC కోడ్‌తో)',
        'రేషన్ కార్డు / నివాస ధృవీకరణ',
      ],
      hi: [
        'पट्टादार पासबुक / भूमि अधिकार पत्र',
        'आधार कार्ड',
        'बैंक पासबुक (IFSC सहित)',
        'राशन कार्ड / निवास प्रमाण पत्र',
      ],
    },
    applicationSteps: {
      en: [
        'Verify your landholding details in the state MeeBhoomi / Dharani portal.',
        'Visit your nearest Rythu Bharosa Kendra (RBK) or Mandal Agriculture Office with passbook & Aadhaar.',
        'Ensure e-Crop (e-Panta) booking is completed during the sowing season.',
        'Track payment status online on the official state agriculture portal.',
      ],
      te: [
        'మీభూమి / ధరణి పోర్టల్‌లో మీ భూమి వివరాలను సరిచూసుకోండి.',
        'సమీప రైతు భరోసా కేంద్రం (RBK) లేదా మండల వ్యవసాయ కార్యాలయంలో ఆధార్, పాస్‌బుక్ చూపించండి.',
        'సాగు సమయంలో ఈ-పంట నమోదు పూర్తయ్యేలా చూసుకోండి.',
        'రాష్ట్ర అధికారిక పోర్టల్‌లో చెల్లింపు స్థితిని తనిఖీ చేయండి.',
      ],
      hi: [
        'राज्य के मीभूमि / धरणी पोर्टल पर अपने भूमि विवरण की पुष्टि करें।',
        'आधार और पासबुक के साथ नजदीकी रायथु भरोसा केंद्र (RBK) या मंडल कृषि कार्यालय जाएं।',
        'बुवाई के समय ई-फसल पंजीकरण सुनिश्चित करें।',
        'आधिकारिक राज्य कृषि पोर्टल पर भुगतान स्थिति देखें।',
      ],
    },
    keywords: [
      'rythu', 'bharosa', 'bandhu', 'telangana', 'andhra', 'farmer', 'investment',
      'రైతు భరోసా', 'రైతు బంధు', 'ఆంధ్ర', 'తెలంగాణ', 'పెట్టుబడి',
      'रायथु भरोसा', 'तेलंगाना', 'आंध्र', 'किसान',
    ],
    rules: {
      categories: ['farmer'],
      minAge: 18,
      incomeBrackets: ['bpl', 'low', 'middle'],
      genders: ['female', 'male', 'other'],
      areas: ['rural'],
      stateFocus: 'ap_ts',
    },
  },

  // =========================================================================
  // 2. STUDENT (3 Schemes)
  // =========================================================================
  {
    id: 'nsp-scholarship',
    category: 'student',
    level: 'central',
    officialPortal: 'https://scholarships.gov.in/',
    name: {
      en: 'National Scholarship Portal (NSP) Post-Matric Aid',
      te: 'నేషనల్ స్కాలర్‌షిప్ పోర్టల్ (NSP) పోస్ట్-మెట్రిక్ స్కాలర్‌షిప్',
      hi: 'राष्ट्रीय छात्रवृत्ति पोर्टल (NSP) पोस्ट-मैट्रिक छात्रवृत्ति',
    },
    tagline: {
      en: 'Tuition reimbursement and maintenance allowance for college & higher secondary students',
      te: 'ఇంటర్మీడియట్ మరియు కాలేజీ విద్యార్థులకు ఫీజు రీయింబర్స్‌మెంట్ మరియు భృతి',
      hi: 'कक्षा 11 से कॉलेज विद्यार्थियों के लिए ट्यूशन शुल्क और रखरखाव भत्ता',
    },
    ministry: {
      en: 'Ministry of Electronics & IT / Ministry of Education',
      te: 'విద్యా మరియు ఎలక్ట్రానిక్స్ మంత్రిత్వ శాఖ',
      hi: 'शिक्षा मंत्रालय एवं इलेक्ट्रॉनिक्स और आईटी मंत्रालय',
    },
    benefitHighlight: {
      en: 'Up to ₹20,000 / year + tuition aid',
      te: 'ఏటా ₹20,000 వరకు + ట్యూషన్ ఫీజు సహాయం',
      hi: '₹20,000 / वर्ष तक + ट्यूशन सहायता',
    },
    benefitsSummary: {
      en: 'Centralized gateway for Pre-Matric, Post-Matric, and Merit-cum-Means scholarships covering tuition fees, exam fees, and monthly maintenance stipends for eligible students from low and middle-income families.',
      te: 'ఆర్థికంగా వెనుకబడిన కుటుంబాల విద్యార్థులకు ట్యూషన్ ఫీజులు, పరీక్షా ఫీజులు మరియు నెలవారీ నిర్వహణ భృతిని అందించే ఏకీకృత స్కాలర్‌షిప్ పోర్టల్.',
      hi: 'कम और मध्यम आय वर्ग के छात्रों को ट्यूशन फीस, परीक्षा शुल्क और मासिक भत्ता प्रदान करने के लिए केंद्र सरकार का एकीकृत छात्रवृत्ति मंच।',
    },
    eligibilityCriteria: {
      en: [
        'Enrolled in Class 11, Class 12, ITI, Diploma, Undergraduate, or Postgraduate course.',
        'Scored at least 50% marks in the previous final examination.',
        'Annual family income generally below ₹2.5 Lakh – ₹4.5 Lakh depending on scheme track.',
      ],
      te: [
        '11వ తరగతి, ఇంటర్, ఐటిఐ, డిప్లొమా, డిగ్రీ లేదా పీజీ కోర్సులో చదువుతూ ఉండాలి.',
        'గత వార్షిక పరీక్షలో కనీసం 50% మార్కులు సాధించి ఉండాలి.',
        'కుటుంబ వార్షిక ఆదాయం ₹2.5 లక్షల నుండి ₹4.5 లక్షల లోపు ఉండాలి.',
      ],
      hi: [
        'कक्षा 11, 12, आईटीआई, डिप्लोमा, स्नातक या स्नातकोत्तर पाठ्यक्रम में नामांकित होना चाहिए।',
        'पिछली अंतिम परीक्षा में कम से कम 50% अंक प्राप्त किए हों।',
        'वार्षिक पारिवारिक आय योजना के अनुसार ₹2.5 लाख से ₹4.5 लाख से कम होनी चाहिए।',
      ],
    },
    requiredDocuments: {
      en: [
        'Aadhaar Card & OTR (One Time Registration) ID',
        'Bonafide Student Certificate from Institution',
        'Previous Year Marksheet',
        'Family Income Certificate & Caste/Category Certificate (if applicable)',
        'Student Bank Passbook',
      ],
      te: [
        'ఆధార్ కార్డు & OTR (వన్ టైమ్ రిజిస్ట్రేషన్) ఐడి',
        'కళాశాల / పాఠశాల బోనాఫైడ్ సర్టిఫికేట్',
        'గత సంవత్సరం మార్కుల జాబితా',
        'ఆదాయ ధృవీకరణ పత్రం & కుల ధృవీకరణ పత్రం',
        'విద్యార్థి బ్యాంకు పాస్‌బుక్',
      ],
      hi: [
        'आधार कार्ड और OTR (वन टाइम रजिस्ट्रेशन) आईडी',
        'संस्थान से बोनाफाइड छात्र प्रमाण पत्र',
        'पिछले वर्ष की अंकतालिका (मार्कशीट)',
        'पारिवारिक आय प्रमाण पत्र और जाति प्रमाण पत्र (यदि लागू हो)',
        'छात्र का बैंक पासबुक',
      ],
    },
    applicationSteps: {
      en: [
        'Complete One-Time Registration (OTR) with Aadhaar face/OTP verification on scholarships.gov.in.',
        'Log in and select the applicable Post-Matric or Merit-cum-Means scholarship.',
        'Upload scanned marksheet, bonafide certificate, and income proof.',
        'Submit application and inform your school/college Nodal Officer for online verification.',
      ],
      te: [
        'scholarships.gov.in లో ఆధార్‌తో One-Time Registration (OTR) పూర్తి చేయండి.',
        'లాగిన్ అయి మీకు వర్తించే స్కాలర్‌షిప్‌ను ఎంచుకోండి.',
        'మార్కుల జాబితా, బోనాఫైడ్ మరియు ఆదాయ పత్రాలను అప్‌లోడ్ చేయండి.',
        'దరఖాస్తు సమర్పించి మీ కళాశాల నోడల్ అధికారి ద్వారా ధృవీకరణ చేయించండి.',
      ],
      hi: [
        'scholarships.gov.in पर आधार के साथ वन-टाइम रजिस्ट्रेशन (OTR) पूरा करें।',
        'लॉगिन करके उपयुक्त पोस्ट-मैट्रिक या मेरिट-कम-मीन्स छात्रवृत्ति चुनें।',
        'अंकतालिका, बोनाफाइड प्रमाण पत्र और आय प्रमाण अपलोड करें।',
        'आवेदन जमा करें और अपने स्कूल/कॉलेज के नोडल अधिकारी से ऑनलाइन सत्यापन कराएं।',
      ],
    },
    keywords: [
      'student', 'scholarship', 'nsp', 'college', 'tuition', 'education', 'fees',
      'విద్యార్థి', 'స్కాలర్‌షిప్', 'చదువు', 'ఫీజు', 'కాలేజీ',
      'छात्र', 'छात्रवृत्ति', 'कॉलेज', 'पढ़ाई', 'फीस',
    ],
    rules: {
      categories: ['student'],
      minAge: 14,
      maxAge: 30,
      incomeBrackets: ['bpl', 'low', 'middle'],
      genders: ['female', 'male', 'other'],
      areas: ['rural', 'urban'],
      stateFocus: 'all',
    },
  },
  {
    id: 'pm-yasasvi',
    category: 'student',
    level: 'central',
    officialPortal: 'https://scholarships.gov.in/',
    name: {
      en: 'PM-YASASVI Top-Class School & College Scholarship',
      te: 'పీఎం-యశస్వి (PM-YASASVI) విద్యార్థి స్కాలర్‌షిప్',
      hi: 'पीएम-यशस्वी (PM-YASASVI) मेधावी छात्रवृत्ति योजना',
    },
    tagline: {
      en: 'Up to ₹1.25 Lakh/year for Class 9–12 OBC, EBC & DNT students in top schools',
      te: '9 నుండి 12వ తరగతి OBC, EBC విద్యార్థులకు ఏటా ₹1.25 లక్షల వరకు సహాయం',
      hi: 'कक्षा 9 से 12 के OBC, EBC छात्रों को सालाना ₹1.25 लाख तक की छात्रवृत्ति',
    },
    ministry: {
      en: 'Ministry of Social Justice & Empowerment',
      te: 'సామాజిక న్యాయం మరియు సాధికారత మంత్రిత్వ శాఖ',
      hi: 'सामाजिक न्याय और अधिकारिता मंत्रालय',
    },
    benefitHighlight: {
      en: '₹75,000 – ₹1,25,000 / year',
      te: 'ఏటా ₹75,000 – ₹1,25,000',
      hi: '₹75,000 – ₹1,25,000 / वर्ष',
    },
    benefitsSummary: {
      en: 'Supports meritorious students from OBC, EBC, and DNT communities studying in notified top-class schools (Class 9–10 up to ₹75,000/yr; Class 11–12 up to ₹1,25,000/yr) covering school tuition and hostel charges.',
      te: 'గుర్తింపు పొందిన ఉత్తమ పాఠశాలల్లో చదివే OBC, EBC విద్యార్థులకు 9–10 తరగతులకు ₹75,000 వరకు, 11–12 తరగతులకు ₹1,25,000 వరకు ట్యూషన్ & హాస్టల్ ఖర్చులు చెల్లిస్తుంది.',
      hi: 'प्रमुख स्कूलों में पढ़ने वाले OBC, EBC और DNT वर्ग के मेधावी छात्रों को कक्षा 9–10 के लिए ₹75,000 और कक्षा 11–12 के लिए ₹1,25,000 वार्षिक ट्यूशन व हॉस्टल सहायता मिलती है।',
    },
    eligibilityCriteria: {
      en: [
        'Indian student belonging to OBC, EBC, or DNT category.',
        'Studying in Class 9 or Class 11 in an identified Top Class School.',
        'Annual parental/family income must not exceed ₹2.5 Lakh.',
      ],
      te: [
        'OBC, EBC లేదా DNT వర్గానికి చెందిన భారతీయ విద్యార్థి అయి ఉండాలి.',
        'ఎంపిక చేసిన టాప్ క్లాస్ స్కూల్‌లో 9వ లేదా 11వ తరగతి చదువుతూ ఉండాలి.',
        'కుటుంబ వార్షిక ఆదాయం ₹2.5 లక్షలకు మించకూడదు.',
      ],
      hi: [
        'OBC, EBC या DNT श्रेणी से संबंधित भारतीय छात्र होना चाहिए।',
        'चिन्हित टॉप क्लास स्कूल में कक्षा 9 या कक्षा 11 में अध्ययनरत होना चाहिए।',
        'वार्षिक पारिवारिक आय ₹2.5 लाख से अधिक नहीं होनी चाहिए।',
      ],
    },
    requiredDocuments: {
      en: [
        'Aadhaar Card',
        'Family Income Certificate (Below ₹2.5L)',
        'OBC / EBC / DNT Category Certificate',
        'Class 8 or Class 10 Marksheet & School Admission Proof',
      ],
      te: [
        'ఆధార్ కార్డు',
        'ఆదాయ ధృవీకరణ పత్రం (₹2.5 లక్షల లోపు)',
        'OBC / EBC / DNT కుల ధృవీకరణ పత్రం',
        '8వ లేదా 10వ తరగతి మార్కుల జాబితా & ప్రవేశ పత్రం',
      ],
      hi: [
        'आधार कार्ड',
        'पारिवारिक आय प्रमाण पत्र (₹2.5 लाख से कम)',
        'OBC / EBC / DNT श्रेणी प्रमाण पत्र',
        'कक्षा 8 या 10 की मार्कशीट और स्कूल प्रवेश प्रमाण',
      ],
    },
    applicationSteps: {
      en: [
        'Check if your school is on the notified Top Class School list on scholarships.gov.in.',
        'Apply via the National Scholarship Portal (NSP) under PM-YASASVI scheme.',
        'Upload category, income, and previous class marksheet documents.',
        'Track merit selection and school verification online.',
      ],
      te: [
        'మీ పాఠశాల టాప్ క్లాస్ స్కూల్స్ జాబితాలో ఉందో లేదో scholarships.gov.in లో చూడండి.',
        'NSP పోర్టల్‌లో PM-YASASVI పథకం కింద దరఖాస్తు చేయండి.',
        'కుల, ఆదాయ మరియు గత తరగతి మార్కుల పత్రాలను అప్‌లోడ్ చేయండి.',
        'పాఠశాల ధృవీకరణ మరియు మెరిట్ ఎంపికను ఆన్‌లైన్‌లో గమనించండి.',
      ],
      hi: [
        'scholarships.gov.in पर जांचें कि आपका स्कूल टॉप क्लास स्कूल सूची में है या नहीं।',
        'नेशनल स्कॉलरशिप पोर्टल (NSP) पर PM-YASASVI योजना के तहत आवेदन करें।',
        'जाति, आय और पिछली कक्षा की मार्कशीट अपलोड करें।',
        'ऑनलाइन स्कूल सत्यापन और मेरिट चयन की स्थिति ट्रैक करें।',
      ],
    },
    keywords: [
      'yasasvi', 'school', 'student', 'obc', 'ebc', 'hostel', 'scholarship',
      'యశస్వి', 'పాఠశాల', 'విద్యార్థి', 'స్కాలర్‌షిప్',
      'यशस्वी', 'स्कूल', 'छात्रवृत्ति', 'हॉस्टल',
    ],
    rules: {
      categories: ['student'],
      minAge: 13,
      maxAge: 20,
      incomeBrackets: ['bpl', 'low'],
      genders: ['female', 'male', 'other'],
      areas: ['rural', 'urban'],
      stateFocus: 'all',
    },
  },
  {
    id: 'aicte-pragati',
    category: 'student',
    level: 'central',
    officialPortal: 'https://www.myscheme.gov.in/schemes/psgs',
    name: {
      en: 'AICTE Pragati Scholarship for Girl Students',
      te: 'AICTE ప్రగతి బాలికల సాంకేతిక విద్య స్కాలర్‌షిప్',
      hi: 'AICTE प्रगति छात्रा तकनीकी शिक्षा छात्रवृत्ति',
    },
    tagline: {
      en: '₹50,000 per year for girls pursuing technical degree or diploma courses',
      te: 'టెక్నికల్ డిగ్రీ లేదా డిప్లొమా చదివే అమ్మాయిలకు ఏటా ₹50,000 స్కాలర్‌షిప్',
      hi: 'तकनीकी डिग्री या डिप्लोमा करने वाली छात्राओं को ₹50,000 प्रति वर्ष सहायता',
    },
    ministry: {
      en: 'All India Council for Technical Education (AICTE)',
      te: 'అఖిల భారత సాంకేతిక విద్యా మండలి (AICTE)',
      hi: 'अखिल भारतीय तकनीकी शिक्षा परिषद (AICTE)',
    },
    benefitHighlight: {
      en: '₹50,000 / year up to 4 years',
      te: 'ఏటా ₹50,000 (4 ఏళ్ల వరకు)',
      hi: '₹50,000 / वर्ष (4 वर्षों तक)',
    },
    benefitsSummary: {
      en: 'Encourages women in engineering and technical education by providing a consolidated ₹50,000 every year for tuition fees, books, laptop, and equipment purchases.',
      te: 'ఇంజనీరింగ్ మరియు పాలిటెక్నిక్ డిప్లొమా చదివే బాలికలకు పుస్తకాలు, ల్యాప్‌టాప్ మరియు ట్యూషన్ ఫీజుల కోసం ఏటా ₹50,000 చొప్పున ఆర్థిక సహాయం అందిస్తుంది.',
      hi: 'इंजीनियरिंग डिग्री और डिप्लोमा में छात्राओं को प्रोत्साहित करने के लिए ट्यूशन, किताबें, लैपटॉप आदि के लिए हर साल ₹50,000 की सहायता प्रदान की जाती है।',
    },
    eligibilityCriteria: {
      en: [
        'Female student admitted to 1st year of AICTE-approved Degree or Diploma course.',
        'Maximum of two girl children per family are eligible.',
        'Annual family income must not exceed ₹8 Lakh.',
      ],
      te: [
        'AICTE గుర్తింపు పొందిన డిగ్రీ లేదా డిప్లొమా మొదటి సంవత్సరంలో చేరిన బాలిక అయి ఉండాలి.',
        'ఒక కుటుంబంలో గరిష్టంగా ఇద్దరు ఆడపిల్లలు అర్హులు.',
        'కుటుంబ వార్షిక ఆదాయం ₹8 లక్షల లోపు ఉండాలి.',
      ],
      hi: [
        'AICTE से मान्यता प्राप्त डिग्री या डिप्लोमा के प्रथम वर्ष में प्रवेशित छात्रा होनी चाहिए।',
        'एक परिवार से अधिकतम दो बेटियां पात्र हैं।',
        'वार्षिक पारिवारिक आय ₹8 लाख से अधिक नहीं होनी चाहिए।',
      ],
    },
    requiredDocuments: {
      en: [
        'Class 10 & 12 / Diploma Marksheets',
        'College Admission Letter & Fee Receipt',
        'Family Income Certificate (Below ₹8L)',
        'Aadhaar Card & Bank Passbook',
      ],
      te: [
        '10వ మరియు 12వ తరగతి మార్కుల జాబితాలు',
        'కళాశాల ప్రవేశ పత్రం & ఫీజు రసీదు',
        'ఆదాయ ధృవీకరణ పత్రం (₹8 లక్షల లోపు)',
        'ఆధార్ కార్డు & బ్యాంకు పాస్‌బుక్',
      ],
      hi: [
        'कक्षा 10 और 12 की मार्कशीट',
        'कॉलेज प्रवेश पत्र और शुल्क रसीद',
        'पारिवारिक आय प्रमाण पत्र (₹8 लाख से कम)',
        'आधार कार्ड और बैंक पासबुक',
      ],
    },
    applicationSteps: {
      en: [
        'Register on the National Scholarship Portal (scholarships.gov.in).',
        'Select AICTE Pragati Scholarship Scheme under Central Schemes.',
        'Fill in institution details, admission rank, and upload required documents.',
        'Get your application verified by your college Principal / Nodal Officer.',
      ],
      te: [
        'నేషనల్ స్కాలర్‌షిప్ పోర్టల్ (scholarships.gov.in)లో నమోదు చేసుకోండి.',
        'సెంట్రల్ స్కీమ్స్ కింద "AICTE Pragati Scholarship" ఎంచుకోండి.',
        'కళాశాల వివరాలు నమోదు చేసి పత్రాలను అప్‌లోడ్ చేయండి.',
        'మీ కళాశాల ప్రిన్సిపాల్ / నోడల్ అధికారి ద్వారా ధృవీకరించండి.',
      ],
      hi: [
        'नेशनल स्कॉलरशिप पोर्टल (scholarships.gov.in) पर पंजीकरण करें।',
        'केंद्रीय योजनाओं के अंतर्गत "AICTE Pragati Scholarship" चुनें।',
        'संस्थान का विवरण भरें और आवश्यक दस्तावेज़ अपलोड करें।',
        'अपने कॉलेज के प्रधानाचार्य / नोडल अधिकारी से सत्यापन कराएं।',
      ],
    },
    keywords: [
      'pragati', 'girl', 'engineering', 'diploma', 'technical', 'aicte', 'student',
      'ప్రగతి', 'బాలికలు', 'ఇంజనీరింగ్', 'డిప్లొమా', 'విద్యార్థిని',
      'प्रगति', 'छात्रा', 'इंजीनियरिंग', 'डिप्लोमा', 'लड़की',
    ],
    rules: {
      categories: ['student', 'women'],
      minAge: 16,
      maxAge: 26,
      incomeBrackets: ['bpl', 'low', 'middle'],
      genders: ['female'],
      areas: ['rural', 'urban'],
      stateFocus: 'all',
    },
  },

  // =========================================================================
  // 3. WOMEN (3 Schemes)
  // =========================================================================
  {
    id: 'pm-ujjwala',
    category: 'women',
    level: 'central',
    officialPortal: 'https://www.pmuy.gov.in/',
    name: {
      en: 'Pradhan Mantri Ujjwala Yojana (PMUY)',
      te: 'ప్రధానమంత్రి ఉజ్వల యోజన (PMUY)',
      hi: 'प्रधानमंत्री उज्ज्वला योजना (PMUY)',
    },
    tagline: {
      en: 'Deposit-free LPG gas connection and subsidy support for women from low-income homes',
      te: 'పేద కుటుంబాల మహిళలకు ఉచిత గ్యాస్ కనెక్షన్ మరియు రీఫిల్ సబ్సిడీ',
      hi: 'गरीब परिवारों की महिलाओं को मुफ्त एलपीजी गैस कनेक्शन और सब्सिडी',
    },
    ministry: {
      en: 'Ministry of Petroleum & Natural Gas',
      te: 'పెట్రోలియం మరియు సహజ వాయువు మంత్రిత్వ శాఖ',
      hi: 'पेट्रोलियम और प्राकृतिक गैस मंत्रालय',
    },
    benefitHighlight: {
      en: 'Free LPG connection + ₹300/cylinder subsidy',
      te: 'ఉచిత LPG కనెక్షన్ + సిలిండర్‌పై ₹300 సబ్సిడీ',
      hi: 'मुफ्त गैस कनेक्शन + ₹300/सिलेंडर सब्सिडी',
    },
    benefitsSummary: {
      en: 'Eliminates indoor smoke hazards by providing adult women from BPL/eligible households with a deposit-free LPG cylinder, regulator, hose, and targeted ₹300 subsidy per refill for up to 12 refills a year.',
      te: 'కట్టెల పొయ్యి పొగ నుండి విముక్తి కల్పిస్తూ అర్హులైన మహిళలకు డిపాజిట్ లేని ఉచిత LPG కనెక్షన్, రెగ్యులేటర్ మరియు ఏటా 12 సిలిండర్ల వరకు ఒక్కో దానికి ₹300 సబ్సిడీ అందిస్తుంది.',
      hi: 'गरीब परिवारों की वयस्क महिलाओं को बिना सुरक्षा जमा के मुफ्त गैस कनेक्शन, रेगुलेटर और प्रति वर्ष 12 रिफिल तक ₹300 प्रति सिलेंडर की सब्सिडी मिलती है।',
    },
    eligibilityCriteria: {
      en: [
        'Adult woman (18+ years) belonging to an eligible BPL / Antyodaya / SC / ST / SECC household.',
        'Household must not already have any existing LPG connection in any member’s name.',
      ],
      te: [
        'దరఖాస్తుదారు 18 ఏళ్లు నిండిన మహిళ అయి ఉండి, BPL / రేషన్ కార్డు కుటుంబం వారై ఉండాలి.',
        'కుటుంబంలో ఎవరి పేరు మీదా ఇప్పటికే LPG గ్యాస్ కనెక్షన్ ఉండకూడదు.',
      ],
      hi: [
        'आवेदक 18 वर्ष से अधिक आयु की महिला हो और पात्र बीपीएल / अंत्योदय परिवार से हो।',
        'परिवार में किसी भी सदस्य के नाम पहले से कोई एलपीजी कनेक्शन नहीं होना चाहिए।',
      ],
    },
    requiredDocuments: {
      en: [
        'Aadhaar Card (Identity & Address Proof)',
        'Ration Card / BPL Certificate',
        'Bank Account Passbook (for subsidy DBT)',
        'Passport-size Photograph',
      ],
      te: [
        'ఆధార్ కార్డు',
        'రేషన్ కార్డు / BPL ధృవీకరణ పత్రం',
        'బ్యాంకు ఖాతా పాస్‌బుక్',
        'పాస్‌పోర్ట్ సైజు ఫోటో',
      ],
      hi: [
        'आधार कार्ड (पहचान और पता प्रमाण)',
        'राशन कार्ड / बीपीएल प्रमाण पत्र',
        'बैंक खाता पासबुक (सब्सिडी के लिए)',
        'पासपोर्ट आकार का फोटो',
      ],
    },
    applicationSteps: {
      en: [
        'Visit pmuy.gov.in and click "Apply for New Ujjwala 2.0 Connection" or visit a nearby LPG distributor.',
        'Choose your gas company (Indane, Bharatgas, or HP Gas) and verify mobile OTP.',
        'Submit KYC form with Ration Card, Aadhaar, and bank details.',
        'Once verified, collect your LPG cylinder and stove installation at home.',
      ],
      te: [
        'pmuy.gov.in లో "Apply for New Ujjwala Connection" నొక్కండి లేదా సమీప గ్యాస్ ఏజెన్సీకి వెళ్లండి.',
        'మీకు నచ్చిన గ్యాస్ కంపెనీ (Indane, Bharatgas, HP Gas) ఎంచుకోండి.',
        'ఆధార్, రేషన్ కార్డు మరియు బ్యాంకు వివరాలతో KYC పూర్తి చేయండి.',
        'ధృవీకరణ తర్వాత ఉచిత గ్యాస్ సిలిండర్ కనెక్షన్ పొందండి.',
      ],
      hi: [
        'pmuy.gov.in पर जाएं और "Apply for New Ujjwala 2.0 Connection" पर क्लिक करें या नजदीकी गैस एजेंसी जाएं।',
        'अपनी गैस कंपनी (इंडेन, भारतगैस या एचपी गैस) चुनें।',
        'आधार, राशन कार्ड और बैंक पासबुक के साथ केवाईसी फॉर्म जमा करें।',
        'सत्यापन के बाद अपने घर पर नया गैस कनेक्शन प्राप्त करें।',
      ],
    },
    keywords: [
      'women', 'ujjwala', 'gas', 'lpg', 'cylinder', 'kitchen', 'bpl',
      'మహిళలు', 'ఉజ్వల', 'గ్యాస్', 'సిలిండర్', 'రేషన్',
      'महिला', 'उज्ज्वला', 'गैस', 'सिलेंडर', 'मुफ्त',
    ],
    rules: {
      categories: ['women'],
      minAge: 18,
      incomeBrackets: ['bpl', 'low'],
      genders: ['female'],
      areas: ['rural', 'urban'],
      stateFocus: 'all',
    },
  },
  {
    id: 'sukanya-samriddhi',
    category: 'women',
    level: 'central',
    officialPortal: 'https://www.nsiindia.gov.in/',
    name: {
      en: 'Sukanya Samriddhi Yojana (SSY)',
      te: 'సుకన్య సమృద్ధి యోజన (SSY)',
      hi: 'सुकन्या समृद्धि योजना (SSY)',
    },
    tagline: {
      en: 'High-interest tax-free savings scheme for a girl child’s higher education & future',
      te: 'ఆడపిల్లల ఉన్నత విద్య మరియు భవిష్యత్తు కోసం అధిక వడ్డీ పొదుపు పథకం',
      hi: 'बेटियों की उच्च शिक्षा और भविष्य के लिए उच्च ब्याज दर वाली कर-मुक्त बचत योजना',
    },
    ministry: {
      en: 'Ministry of Finance',
      te: 'ఆర్థిక మంత్రిత్వ శాఖ',
      hi: 'वित्त मंत्रालय',
    },
    benefitHighlight: {
      en: '8.2% p.a. interest (tax-free)',
      te: '8.2% వార్షిక వడ్డీ (పన్ను మినహాయింపు)',
      hi: '8.2% वार्षिक ब्याज (कर-मुक्त)',
    },
    benefitsSummary: {
      en: 'Parents can open an account for a girl child below age 10 with as little as ₹250/year. Earns 8.2% government-backed interest with EEE tax exemption and allows 50% partial withdrawal at age 18 for higher education.',
      te: '10 ఏళ్ల లోపు ఆడపిల్లల పేరు మీద కేవలం ₹250తో ఖాతా ప్రారంభించవచ్చు. 8.2% వడ్డీ మరియు పూర్తి పన్ను మినహాయింపు లభిస్తుంది. 18 ఏళ్ల వయసులో చదువు కోసం 50% డబ్బు తీసుకోవచ్చు.',
      hi: '10 वर्ष से कम उम्र की बेटी के नाम मात्र ₹250 से खाता खोला जा सकता है। इस पर 8.2% सरकारी ब्याज मिलता है और 18 वर्ष की आयु में उच्च शिक्षा के लिए 50% निकासी की अनुमति है।',
    },
    eligibilityCriteria: {
      en: [
        'Girl child must be a resident Indian below 10 years of age at account opening.',
        'Maximum of two accounts per family (exceptions for twins/triplets).',
        'Minimum deposit ₹250 and maximum ₹1.5 Lakh per financial year.',
      ],
      te: [
        'ఖాతా తెరిచే సమయానికి ఆడపిల్ల వయసు 10 సంవత్సరాల లోపు ఉండాలి.',
        'ఒక కుటుంబంలో గరిష్టంగా ఇద్దరు ఆడపిల్లలకు ఖాతా తెరవవచ్చు.',
        'ఏడాదికి కనీసం ₹250 నుండి గరిష్టంగా ₹1.5 లక్షల వరకు జమ చేయవచ్చు.',
      ],
      hi: [
        'खाता खोलते समय बालिका की आयु 10 वर्ष से कम होनी चाहिए।',
        'एक परिवार में अधिकतम दो बेटियों के लिए खाते खोले जा सकते हैं।',
        'प्रति वित्त वर्ष न्यूनतम ₹250 और अधिकतम ₹1.5 लाख जमा किए जा सकते हैं।',
      ],
    },
    requiredDocuments: {
      en: [
        'Girl Child Birth Certificate',
        'Parent / Guardian Aadhaar Card & PAN Card',
        'Address Proof',
        'Passport-size Photographs of Parent and Child',
      ],
      te: [
        'ఆడపిల్ల జనన ధృవీకరణ పత్రం (Birth Certificate)',
        'తల్లిదండ్రుల ఆధార్ కార్డు & పాన్ కార్డు',
        'నివాస చిరునామా రుజువు',
        'పాస్‌పోర్ట్ సైజు ఫోటోలు',
      ],
      hi: [
        'बालिका का जन्म प्रमाण पत्र',
        'माता-पिता / अभिभावक का आधार कार्ड और पैन कार्ड',
        'पते का प्रमाण पत्र',
        'अभिभावक और बालिका के पासपोर्ट फोटो',
      ],
    },
    applicationSteps: {
      en: [
        'Visit any Post Office or authorized public/private bank branch.',
        'Fill out the Sukanya Samriddhi Account opening form (Form-1).',
        'Attach birth certificate and parent KYC documents.',
        'Deposit initial amount (₹250+) and collect your SSY Passbook.',
      ],
      te: [
        'సమీప పోస్టాఫీసు లేదా అధీకృత బ్యాంకు శాఖను సందర్శించండి.',
        'సుకన్య సమృద్ధి ఖాతా ప్రారంభ ఫారమ్ (Form-1) పూరించండి.',
        'జనన ధృవీకరణ పత్రం మరియు తల్లిదండ్రుల KYC పత్రాలు జత చేయండి.',
        'కనీసం ₹250 జమ చేసి SSY పాస్‌బుక్ పొందండి.',
      ],
      hi: [
        'किसी भी डाकघर या अधिकृत बैंक शाखा में जाएं।',
        'सुकन्या समृद्धि खाता खोलने का फॉर्म (Form-1) भरें।',
        'बेटी का जन्म प्रमाण पत्र और माता-पिता के केवाईसी दस्तावेज़ संलग्न करें।',
        'न्यूनतम ₹250 जमा करें और अपनी एसएसवाई (SSY) पासबुक प्राप्त करें।',
      ],
    },
    keywords: [
      'sukanya', 'girl', 'daughter', 'savings', 'post office', 'women',
      'సుకన్య', 'ఆడపిల్ల', 'పొదుపు', 'పోస్టాఫీస్', 'మహిళలు',
      'सुकन्या', 'बेटी', 'बचत', 'डाकघर', 'बालिका',
    ],
    rules: {
      categories: ['women', 'student'],
      minAge: 0,
      maxAge: 45,
      incomeBrackets: ['bpl', 'low', 'middle', 'high'],
      genders: ['female', 'other'],
      areas: ['rural', 'urban'],
      stateFocus: 'all',
    },
  },
  {
    id: 'lakhpati-didi',
    category: 'women',
    level: 'central',
    officialPortal: 'https://lakhpatididi.gov.in/',
    name: {
      en: 'Lakhpati Didi (DAY-NRLM Self-Help Empowerment)',
      te: 'లఖ్‌పతి దీదీ (మహిళా స్వయం సహాయక సంఘాల ఉపాధి పథకం)',
      hi: 'लखपति दीदी (महिला स्वयं सहायता समूह आजीविका योजना)',
    },
    tagline: {
      en: 'Skill training, SHG funds & credit linkage for women to earn ₹1 Lakh+/year',
      te: 'స్వయం సహాయక మహిళలకు నైపుణ్య శిక్షణ, నిధులు & బ్యాంకు రుణ అనుసంధానం',
      hi: 'स्वयं सहायता समूह की महिलाओं को कौशल प्रशिक्षण और ऋण सहायता से सालाना ₹1 लाख+ आय का अवसर',
    },
    ministry: {
      en: 'Ministry of Rural Development',
      te: 'గ్రామీణాభివృద్ధి మంత్రిత్వ శాఖ',
      hi: 'ग्रामीण विकास मंत्रालय',
    },
    benefitHighlight: {
      en: 'SHG training + Revolving Fund & credit linkage',
      te: 'శిక్షణ + SHG నిధులు & బ్యాంకు రుణ సహాయం',
      hi: 'प्रशिक्षण + SHG निधि और बैंक ऋण सहायता',
    },
    benefitsSummary: {
      en: 'Empowers women Self-Help Group (SHG) members under DAY-NRLM with vocational skill training, Revolving Fund & Community Investment Fund support, market linkages, and SHG bank credit linkage to build sustainable household incomes above ₹1 Lakh per year.',
      te: 'DAY-NRLM కింద స్వయం సహాయక సంఘాల (SHG) మహిళలకు నైపుణ్య శిక్షణ, రివాల్వింగ్ ఫండ్, కమ్యూనిటీ ఇన్వెస్ట్‌మెంట్ ఫండ్ మరియు బ్యాంకు రుణ సహాయం ద్వారా ఏటా ₹1 లక్షకు పైగా ఆదాయం సాధించేందుకు తోడ్పడుతుంది.',
      hi: 'DAY-NRLM के तहत स्वयं सहायता समूह (SHG) की महिलाओं को कौशल प्रशिक्षण, रिवॉल्विंग फंड, सामुदायिक निवेश कोष और बैंक ऋण लिंकेज के माध्यम से सालाना ₹1 लाख से अधिक आय अर्जित करने में मदद मिलती है।',
    },
    eligibilityCriteria: {
      en: [
        'Woman aged 18–55 years who is a member of a registered Self-Help Group (SHG).',
        'Priority for rural households under Deendayal Antyodaya Yojana (DAY-NRLM).',
      ],
      te: [
        '18 నుండి 55 ఏళ్ల వయసు గల నమోదిత స్వయం సహాయక సంఘం (SHG) మహిళ అయి ఉండాలి.',
        'గ్రామీణ పేద మరియు మధ్యతరగతి మహిళలకు ప్రాధాన్యత.',
      ],
      hi: [
        '18 से 55 वर्ष की महिला जो पंजीकृत स्वयं सहायता समूह (SHG) की सदस्य हो।',
        'ग्रामीण परिवारों की महिलाओं को प्राथमिकता दी जाती है।',
      ],
    },
    requiredDocuments: {
      en: [
        'Aadhaar Card',
        'SHG Membership ID / Passbook',
        'Bank Account Passbook',
        'Business / Livelihood Plan Note',
      ],
      te: [
        'ఆధార్ కార్డు',
        'SHG సంఘ సభ్యత్వ పాస్‌బుక్',
        'బ్యాంకు ఖాతా పాస్‌బుక్',
        'వ్యాపార ప్రణాళిక వివరాలు',
      ],
      hi: [
        'आधार कार्ड',
        'स्वयं सहायता समूह (SHG) सदस्यता पासबुक',
        'बैंक खाता पासबुक',
        'व्यवसाय / आजीविका योजना का विवरण',
      ],
    },
    applicationSteps: {
      en: [
        'Join or contact your local Village Organization (VO) / Self-Help Group.',
        'Attend the livelihood skill orientation at your Block Mission Management Unit (BMMU).',
        'Submit your micro-enterprise proposal through your SHG resolution.',
        'Receive Community Investment Fund (CIF) or bank linkage loan directly.',
      ],
      te: [
        'మీ గ్రామంలోని మహిళా స్వయం సహాయక సంఘం (SHG)లో సభ్యురాలిగా చేరండి.',
        'మండల సమాఖ్య / BMMU కార్యాలయంలో నైపుణ్య శిక్షణ కోసం పేరు నమోదు చేయండి.',
        'మీ సంఘం ద్వారా చిన్న వ్యాపార ప్రతిపాదనను సమర్పించండి.',
        'బ్యాంకు లింకేజీ లేదా కమ్యూనిటీ నిధుల నుండి రుణ సహాయం పొందండి.',
      ],
      hi: [
        'अपने गांव के स्थानीय स्वयं सहायता समूह (SHG) या ग्राम संगठन से जुड़ें।',
        'ब्लॉक मिशन मैनेजमेंट यूनिट (BMMU) में कौशल प्रशिक्षण के लिए आवेदन करें।',
        'अपने SHG प्रस्ताव के माध्यम से लघु व्यवसाय योजना जमा करें।',
        'सामुदायिक निवेश कोष या बैंक लिंकेज के माध्यम से ऋण प्राप्त करें।',
      ],
    },
    keywords: [
      'lakhpati', 'didi', 'shg', 'women', 'loan', 'self help', 'dwacra',
      'లఖ్‌పతి దీదీ', 'మహిళలు', 'డ్వాక్రా', 'రుణం', 'స్వయం ఉపాధి',
      'लखपति दीदी', 'महिला', 'समूह', 'ऋण', 'रोजगार',
    ],
    rules: {
      categories: ['women', 'employment'],
      minAge: 18,
      maxAge: 55,
      incomeBrackets: ['bpl', 'low', 'middle'],
      genders: ['female'],
      areas: ['rural', 'urban'],
      stateFocus: 'all',
    },
  },

  // =========================================================================
  // 4. PENSION (3 Schemes)
  // =========================================================================
  {
    id: 'atal-pension',
    category: 'pension',
    level: 'central',
    officialPortal: 'https://www.myscheme.gov.in/schemes/atal-pension-yojana',
    name: {
      en: 'Atal Pension Yojana (APY)',
      te: 'అటల్ పెన్షన్ యోజన (APY)',
      hi: 'अटल पेंशन योजना (APY)',
    },
    tagline: {
      en: 'Guaranteed monthly pension of ₹1,000 to ₹5,000 after age 60',
      te: '60 ఏళ్ల తర్వాత నెలకు ₹1,000 నుండి ₹5,000 వరకు హామీ పెన్షన్',
      hi: '60 वर्ष की आयु के बाद ₹1,000 से ₹5,000 तक गारंटीड मासिक पेंशन',
    },
    ministry: {
      en: 'Ministry of Finance / PFRDA',
      te: 'ఆర్థిక మంత్రిత్వ శాఖ / PFRDA',
      hi: 'वित्त मंत्रालय / पीएफआरडीए (PFRDA)',
    },
    benefitHighlight: {
      en: '₹1,000 – ₹5,000 / month guaranteed',
      te: 'నెలకు ₹1,000 – ₹5,000 హామీ పెన్షన్',
      hi: '₹1,000 – ₹5,000 / माह गारंटीड पेंशन',
    },
    benefitsSummary: {
      en: 'Offers a government-guaranteed lifelong monthly pension (₹1,000, ₹2,000, ₹3,000, ₹4,000, or ₹5,000) from age 60, with 100% pension continuation for the spouse and corpus return to the nominee.',
      te: '60 సంవత్సరాల తర్వాత జీవితాంతం నెలకు ₹1,000 నుండి ₹5,000 వరకు కచ్చితమైన పెన్షన్ లభిస్తుంది. ఖాతాదారుడి తర్వాత జీవిత భాగస్వామికి పెన్షన్ మరియు నామినీకి పూర్తి మొత్తం అందుతుంది.',
      hi: '60 वर्ष के बाद आजीवन ₹1,000 से ₹5,000 मासिक पेंशन की सरकारी गारंटी मिलती है। सदस्य के बाद जीवनसाथी को पेंशन और नॉमिनी को जमा राशि वापस मिलती है।',
    },
    eligibilityCriteria: {
      en: [
        'Indian citizen aged between 18 and 40 years at the time of joining.',
        'Must hold a savings bank account or post office savings account.',
        'Must NOT be an income tax payer (effective Oct 2022 rule).',
      ],
      te: [
        'చేరే సమయానికి వయసు 18 నుండి 40 సంవత్సరాల మధ్య ఉండాలి.',
        'సేవింగ్స్ బ్యాంకు ఖాతా లేదా పోస్టాఫీసు ఖాతా కలిగి ఉండాలి.',
        'ఆదాయపు పన్ను చెల్లింపుదారు అయి ఉండకూడదు.',
      ],
      hi: [
        'जुड़ते समय आयु 18 से 40 वर्ष के बीच होनी चाहिए।',
        'बचत बैंक खाता या डाकघर बचत खाता होना आवश्यक है।',
        'आवेदक आयकर दाता (Income Tax Payer) नहीं होना चाहिए।',
      ],
    },
    requiredDocuments: {
      en: [
        'Aadhaar Card',
        'Active Savings Bank Account',
        'Mobile Number linked to Bank Account',
        'Nominee Details',
      ],
      te: [
        'ఆధార్ కార్డు',
        'యాక్టివ్ బ్యాంకు సేవింగ్స్ ఖాతా',
        'బ్యాంకు ఖాతాకు లింక్ అయిన మొబైల్ నంబర్',
        'నామినీ వివరాలు',
      ],
      hi: [
        'आधार कार्ड',
        'सक्रिय बचत बैंक खाता',
        'बैंक खाते से जुड़ा मोबाइल नंबर',
        'नॉमिनी (नामित व्यक्ति) का विवरण',
      ],
    },
    applicationSteps: {
      en: [
        'Visit your bank branch or open your bank’s NetBanking / Mobile Banking app.',
        'Select "Atal Pension Yojana (APY)" enrollment and pick your pension slab (₹1,000 to ₹5,000).',
        'Enter nominee details and enable auto-debit from your savings account.',
        'Download your PRAN (Permanent Retirement Account Number) acknowledgment.',
      ],
      te: [
        'మీ బ్యాంకు శాఖను సందర్శించండి లేదా బ్యాంకు మొబైల్ యాప్‌లో APY ఎంచుకోండి.',
        'మీకు కావాల్సిన పెన్షన్ స్లాబ్ (₹1,000 – ₹5,000) ఎంచుకోండి.',
        'నామినీ వివరాలు ఇచ్చి ఆటో-డెబిట్‌కు అనుమతి ఇవ్వండి.',
        'మీ PRAN నంబర్ రసీదును భద్రపరుచుకోండి.',
      ],
      hi: [
        'अपनी बैंक शाखा जाएं या अपने बैंक के मोबाइल/नेटबैंकिंग ऐप में APY चुनें।',
        'अपना वांछित पेंशन स्लैब (₹1,000 से ₹5,000) चुनें।',
        'नॉमिनी का विवरण दर्ज करें और ऑटो-डेबिट की अनुमति दें।',
        'अपना PRAN (पेंशन खाता नंबर) रसीद डाउनलोड करें।',
      ],
    },
    keywords: [
      'atal', 'pension', 'apy', 'retirement', 'senior', 'monthly',
      'అటల్ పెన్షన్', 'పెన్షన్', 'పదవీ విరమణ',
      'अटल पेंशन', 'पेंशन', 'बुढ़ापा', 'मासिक',
    ],
    rules: {
      categories: ['pension', 'worker'],
      minAge: 18,
      maxAge: 40,
      incomeBrackets: ['bpl', 'low', 'middle'],
      genders: ['female', 'male', 'other'],
      areas: ['rural', 'urban'],
      stateFocus: 'all',
    },
  },
  {
    id: 'ignoaps',
    category: 'pension',
    level: 'central',
    officialPortal: 'https://nsap.nic.in/',
    name: {
      en: 'Indira Gandhi National Old Age Pension (IGNOAPS)',
      te: 'ఇందిరా గాంధీ జాతీయ వృద్ధాప్య పెన్షన్ (IGNOAPS)',
      hi: 'इंदिरा गांधी राष्ट्रीय वृद्धावस्था पेंशन योजना (IGNOAPS)',
    },
    tagline: {
      en: 'Non-contributory monthly social security pension for senior citizens aged 60+',
      te: '60 ఏళ్లు దాటిన పేద వృద్ధులకు నెలవారీ సామాజిక భద్రతా పెన్షన్',
      hi: '60 वर्ष से अधिक आयु के गरीब वरिष्ठ नागरिकों के लिए बिना योगदान की मासिक पेंशन',
    },
    ministry: {
      en: 'Ministry of Rural Development (NSAP)',
      te: 'గ్రామీణాభివృద్ధి మంత్రిత్వ శాఖ (NSAP)',
      hi: 'ग्रामीण विकास मंत्रालय (NSAP)',
    },
    benefitHighlight: {
      en: '₹200 – ₹500 Central + State top-up',
      te: 'కేంద్ర + రాష్ట్ర ప్రభుత్వ నెలవారీ పెన్షన్',
      hi: 'केंद्र + राज्य सरकार की मासिक पेंशन',
    },
    benefitsSummary: {
      en: 'Provides direct monthly pension support to senior citizens living below the poverty line without requiring any prior contribution. Most states add a substantial state top-up (often reaching ₹1,000 – ₹4,000/month total).',
      te: 'పేదరిక రేఖకు దిగువన ఉన్న 60 ఏళ్లు నిండిన వృద్ధులకు ఎలాంటి చెల్లింపులు లేకుండా నెలవారీ పెన్షన్ అందిస్తుంది. దీనికి రాష్ట్ర ప్రభుత్వాలు అదనపు మొత్తాన్ని జోడించి ఇస్తాయి.',
      hi: 'बीपीएल परिवार के 60 वर्ष या उससे अधिक आयु के वरिष्ठ नागरिकों को बिना किसी प्रीमियम के मासिक पेंशन मिलती है। राज्य सरकारें इसमें अपना अतिरिक्त योगदान भी जोड़ती हैं।',
    },
    eligibilityCriteria: {
      en: [
        'Applicant must be 60 years of age or older.',
        'Must belong to a household living Below Poverty Line (BPL).',
      ],
      te: [
        'దరఖాస్తుదారు వయసు 60 సంవత్సరాలు లేదా అంతకంటే ఎక్కువ ఉండాలి.',
        'పేదరిక రేఖకు దిగువన (BPL / తెల్ల రేషన్ కార్డు) ఉన్న వారై ఉండాలి.',
      ],
      hi: [
        'आवेदक की आयु 60 वर्ष या उससे अधिक होनी चाहिए।',
        'परिवार गरीबी रेखा से नीचे (BPL) श्रेणी में आता हो।',
      ],
    },
    requiredDocuments: {
      en: [
        'Age Proof (Aadhaar / Voter ID / Birth Certificate)',
        'BPL Ration Card or Income Certificate',
        'Bank / Post Office Passbook',
        'Passport-size Photograph',
      ],
      te: [
        'వయసు ధృవీకరణ (ఆధార్ / ఓటర్ కార్డు)',
        'BPL రేషన్ కార్డు లేదా ఆదాయ పత్రం',
        'బ్యాంకు లేదా పోస్టాఫీసు పాస్‌బుక్',
        'పాస్‌పోర్ట్ సైజు ఫోటో',
      ],
      hi: [
        'आयु प्रमाण (आधार कार्ड / मतदाता पहचान पत्र)',
        'बीपीएल राशन कार्ड या आय प्रमाण पत्र',
        'बैंक या डाकघर पासबुक',
        'पासपोर्ट आकार का फोटो',
      ],
    },
    applicationSteps: {
      en: [
        'Collect the NSAP / Old Age Pension form from your Gram Panchayat, Ward Office, or MeeSeva/CSC.',
        'Attach copies of age proof, BPL card, and bank passbook.',
        'Submit to the local Block Development Officer (BDO) or Municipal Social Welfare officer.',
        'Track sanction status on nsap.nic.in or your state social security portal.',
      ],
      te: [
        'మీ గ్రామ పంచాయతీ, వార్డు సచివాలయం లేదా మీసేవ నుండి వృద్ధాప్య పెన్షన్ ఫారమ్ తీసుకోండి.',
        'వయసు రుజువు, BPL కార్డు మరియు బ్యాంకు పాస్‌బుక్ జత చేయండి.',
        'మండల/మున్సిపల్ సంక్షేమ అధికారికి సమర్పించండి.',
        'nsap.nic.in లేదా రాష్ట్ర పెన్షన్ పోర్టల్‌లో స్థితిని తనిఖీ చేయండి.',
      ],
      hi: [
        'अपनी ग्राम पंचायत, नगर पालिका कार्यालय या सीएससी (CSC) केंद्र से वृद्धावस्था पेंशन फॉर्म लें।',
        'आयु प्रमाण, बीपीएल कार्ड और बैंक पासबुक की प्रति संलग्न करें।',
        'स्थानीय ब्लॉक विकास अधिकारी (BDO) या समाज कल्याण अधिकारी के पास जमा करें।',
        'nsap.nic.in या राज्य पोर्टल पर स्वीकृति स्थिति देखें।',
      ],
    },
    keywords: [
      'old age', 'senior', 'elderly', 'pension', 'ignoaps', '60', 'bpl',
      'వృద్ధాప్య పెన్షన్', 'వృద్ధులు', 'పెన్షన్', '60 ఏళ్లు',
      'वृद्धावस्था पेंशन', 'बुजुर्ग', 'वरिष्ठ नागरिक', 'पेंशन',
    ],
    rules: {
      categories: ['pension'],
      minAge: 60,
      incomeBrackets: ['bpl', 'low'],
      genders: ['female', 'male', 'other'],
      areas: ['rural', 'urban'],
      stateFocus: 'all',
    },
  },
  {
    id: 'pm-sym',
    category: 'pension',
    level: 'central',
    officialPortal: 'https://maandhan.in/',
    name: {
      en: 'PM Shram Yogi Maan-Dhan (PM-SYM)',
      te: 'పీఎం శ్రమ యోగి మాన్‌ధన్ (PM-SYM) కార్మిక పెన్షన్',
      hi: 'पीएम श्रम योगी मान-धन (PM-SYM) श्रमिक पेंशन',
    },
    tagline: {
      en: '₹3,000/month assured pension for unorganized workers with matching govt contribution',
      te: 'అసంఘటిత రంగ కార్మికులకు ప్రభుత్వ మ్యాచింగ్ వాటాతో నెలకు ₹3,000 పెన్షన్',
      hi: 'असंगठित क्षेत्र के श्रमिकों को सरकारी अंशदान के साथ ₹3,000/माह पेंशन',
    },
    ministry: {
      en: 'Ministry of Labour & Employment',
      te: 'కార్మిక మరియు ఉపాధి మంత్రిత్వ శాఖ',
      hi: 'श्रम एवं रोजगार मंत्रालय',
    },
    benefitHighlight: {
      en: '₹3,000 / month + 50% Govt match',
      te: 'నెలకు ₹3,000 + 50% ప్రభుత్వ వాటా',
      hi: '₹3,000 / माह + 50% सरकारी योगदान',
    },
    benefitsSummary: {
      en: 'Designed for street vendors, rickshaw pullers, construction workers, domestic helps, and agricultural laborers. Whatever small monthly contribution (₹55–₹200) the worker pays, the Central Government contributes an equal matching amount.',
      te: 'వీధి వ్యాపారులు, భవన నిర్మాణ కార్మికులు, ఆటో డ్రైవర్లు, వ్యవసాయ కూలీల కోసం ఉద్దేశించబడింది. కార్మికుడు చెల్లించే నెలవారీ వాటా (₹55–₹200)కు సమానంగా ప్రభుత్వం కూడా జమ చేసి 60 ఏళ్ల తర్వాత నెలకు ₹3,000 పెన్షన్ ఇస్తుంది.',
      hi: 'रेहड़ी-पटरी वालों, निर्माण मजदूरों, घरेलू कामगारों और खेतिहर मजदूरों के लिए। श्रमिक द्वारा जमा किए गए ₹55–₹200 के बराबर केंद्र सरकार भी योगदान देती है और 60 वर्ष के बाद ₹3,000 मासिक पेंशन मिलती है।',
    },
    eligibilityCriteria: {
      en: [
        'Unorganized worker aged 18 to 40 years.',
        'Monthly income must be ₹15,000 or less.',
        'Should not be covered under EPFO, ESIC, or NPS.',
      ],
      te: [
        '18 నుండి 40 సంవత్సరాల వయసు గల అసంఘటిత రంగ కార్మికుడై ఉండాలి.',
        'నెలవారీ ఆదాయం ₹15,000 లేదా అంతకంటే తక్కువ ఉండాలి.',
        'EPFO, ESIC లేదా NPS పరిధిలో ఉండకూడదు.',
      ],
      hi: [
        '18 से 40 वर्ष की आयु का असंगठित क्षेत्र का श्रमिक होना चाहिए।',
        'मासिक आय ₹15,000 या उससे कम होनी चाहिए।',
        'EPFO, ESIC या NPS का सदस्य नहीं होना चाहिए।',
      ],
    },
    requiredDocuments: {
      en: [
        'Aadhaar Card',
        'Savings Bank Account / Jan Dhan Account Passbook',
        'e-Shram Card (helpful if already registered)',
        'Active Mobile Number',
      ],
      te: [
        'ఆధార్ కార్డు',
        'బ్యాంకు సేవింగ్స్ / జన్ ధన్ ఖాతా పాస్‌బుక్',
        'ఈ-శ్రమ్ కార్డు (ఉంటే)',
        'యాక్టివ్ మొబైల్ నంబర్',
      ],
      hi: [
        'आधार कार्ड',
        'बचत बैंक खाता / जन धन पासबुक',
        'ई-श्रम कार्ड (यदि पंजीकृत हो)',
        'सक्रिय मोबाइल नंबर',
      ],
    },
    applicationSteps: {
      en: [
        'Visit maandhan.in or your nearest Common Service Centre (CSC) with Aadhaar & bank passbook.',
        'Verify Aadhaar and bank IFSC details through biometric/OTP authentication.',
        'Pay the first monthly installment in cash or online and sign auto-debit mandate.',
        'Download your Shram Yogi Pension Card immediately.',
      ],
      te: [
        'ఆధార్ మరియు బ్యాంకు పాస్‌బుక్‌తో maandhan.in లేదా సమీప CSC కేంద్రానికి వెళ్లండి.',
        'OTP లేదా బయోమెట్రిక్ ద్వారా ఆధార్, బ్యాంకు వివరాలను ధృవీకరించండి.',
        'మొదటి నెల వాటా చెల్లించి ఆటో-డెబిట్ సెట్ చేయండి.',
        'వెంటనే మీ శ్రమ యోగి పెన్షన్ కార్డును డౌన్‌లోడ్ చేసుకోండి.',
      ],
      hi: [
        'आधार और बैंक पासबुक के साथ maandhan.in या नजदीकी सीएससी (CSC) केंद्र पर जाएं।',
        'ओटीपी या बायोमेट्रिक के माध्यम से आधार और बैंक खाते का सत्यापन करें।',
        'पहली मासिक किस्त जमा करें और ऑटो-डेबिट मैंडेट पूरा करें।',
        'तुरंत अपना श्रम योगी पेंशन कार्ड डाउनलोड करें।',
      ],
    },
    keywords: [
      'shram', 'yogi', 'maandhan', 'worker', 'labour', 'pension', 'eshram',
      'శ్రమ యోగి', 'కార్మికులు', 'పెన్షన్', 'కూలీ',
      'श्रम योगी', 'मजदूर', 'श्रमिक', 'पेंशन',
    ],
    rules: {
      categories: ['pension', 'worker'],
      minAge: 18,
      maxAge: 40,
      incomeBrackets: ['bpl', 'low'],
      genders: ['female', 'male', 'other'],
      areas: ['rural', 'urban'],
      stateFocus: 'all',
    },
  },

  // =========================================================================
  // 5. EMPLOYMENT (3 Schemes)
  // =========================================================================
  {
    id: 'pm-vishwakarma',
    category: 'employment',
    level: 'central',
    officialPortal: 'https://pmvishwakarma.gov.in/',
    name: {
      en: 'PM Vishwakarma Yojana',
      te: 'పీఎం విశ్వకర్మ యోజన',
      hi: 'पीएम विश्वकर्मा योजना',
    },
    tagline: {
      en: 'Skill training, ₹15,000 toolkit grant & collateral-free loans for traditional artisans',
      te: 'చేతివృత్తిదారులకు శిక్షణ, ₹15,000 టూల్‌కిట్ గ్రాంట్ & హామీ లేని వ్యాపార రుణం',
      hi: 'पारंपरिक कारीगरों और शिल्पकारों को प्रशिक्षण, ₹15,000 टूलकिट अनुदान और सस्ता ऋण',
    },
    ministry: {
      en: 'Ministry of Micro, Small & Medium Enterprises (MSME)',
      te: 'సూక్ష్మ, చిన్న మరియు మధ్య తరహా పరిశ్రమల మంత్రిత్వ శాఖ',
      hi: 'सूक्ष्म, लघु और मध्यम उद्यम मंत्रालय (MSME)',
    },
    benefitHighlight: {
      en: '₹15,000 toolkit + up to ₹3L loan @ 5%',
      te: '₹15,000 టూల్‌కిట్ + ₹3 లక్షల వరకు 5% వడ్డీ రుణం',
      hi: '₹15,000 टूलकिट + ₹3 लाख तक 5% ब्याज ऋण',
    },
    benefitsSummary: {
      en: 'Supports 18 traditional trades (carpenters, blacksmiths, goldsmiths, potters, tailors, barbers, cobblers, masons) with PM Vishwakarma ID, ₹500/day training stipend, ₹15,000 toolkit voucher, and collateral-free loans up to ₹3 Lakh at 5% interest.',
      te: 'వడ్రంగి, కమ్మరి, కుమ్మరి, టైలర్, చర్మకారుడు, తాపీ మేస్త్రీ వంటి 18 చేతివృత్తుల వారికి గుర్తింపు కార్డు, శిక్షణ సమయంలో రోజుకు ₹500 భృతి, ₹15,000 టూల్‌కిట్ మరియు 5% వడ్డీకే ₹3 లక్షల వరకు రుణం లభిస్తుంది.',
      hi: 'बढ़ई, लोहार, सुनार, कुम्हार, दर्जी, नाई, मोची और राजमिस्त्री जैसे 18 पारंपरिक कारीगरों को प्रशिक्षण (₹500/दिन भत्ता), ₹15,000 टूलकिट वाउचर और 5% ब्याज पर ₹3 लाख तक का बिना गारंटी ऋण मिलता है।',
    },
    eligibilityCriteria: {
      en: [
        'Artisan or craftsperson working with hands and tools in one of 18 listed traditional trades.',
        'Minimum age 18 years at the time of registration.',
        'Must not have availed Mudra/PMEGP/SVANidhi loan in the past 5 years.',
      ],
      te: [
        'గుర్తించబడిన 18 సాంప్రదాయ చేతివృత్తులలో ఒకదానిలో స్వయంగా పనిచేస్తున్నవారై ఉండాలి.',
        'కనీస వయసు 18 సంవత్సరాలు నిండి ఉండాలి.',
        'గత 5 ఏళ్లలో ముద్ర లేదా PMEGP రుణం తీసుకొని ఉండకూడదు.',
      ],
      hi: [
        'सूचीबद्ध 18 पारंपरिक व्यवसायों में से किसी एक में हाथ और औजारों से काम करने वाला कारीगर होना चाहिए।',
        'पंजीकरण के समय न्यूनतम आयु 18 वर्ष होनी चाहिए।',
        'पिछले 5 वर्षों में मुद्रा या पीएमईजीपी ऋण न लिया हो।',
      ],
    },
    requiredDocuments: {
      en: [
        'Aadhaar Card (with Aadhaar-linked Mobile)',
        'Ration Card',
        'Bank Account Passbook',
        'Trade / Artisan Declaration',
      ],
      te: [
        'ఆధార్ కార్డు (మొబైల్ లింక్ అయి ఉండాలి)',
        'రేషన్ కార్డు',
        'బ్యాంకు ఖాతా పాస్‌బుక్',
        'చేతివృత్తి వివరాలు',
      ],
      hi: [
        'आधार कार्ड (मोबाइल नंबर से जुड़ा हुआ)',
        'राशन कार्ड',
        'बैंक खाता पासबुक',
        'पारंपरिक व्यवसाय का विवरण',
      ],
    },
    applicationSteps: {
      en: [
        'Visit your nearest Common Service Centre (CSC) for biometric Aadhaar registration.',
        'Select your specific artisan trade on pmvishwakarma.gov.in.',
        'Get 3-stage verification completed by Gram Panchayat / ULB and District Committee.',
        'Attend basic skill training to unlock the ₹15,000 toolkit e-voucher and loan.',
      ],
      te: [
        'సమీప CSC కేంద్రంలో ఆధార్ బయోమెట్రిక్ ద్వారా నమోదు చేసుకోండి.',
        'pmvishwakarma.gov.in లో మీ చేతివృత్తిని ఎంచుకోండి.',
        'గ్రామ పంచాయతీ / మున్సిపాలిటీ మరియు జిల్లా కమిటీ ధృవీకరణ పూర్తి చేయించుకోండి.',
        'నైపుణ్య శిక్షణ పూర్తి చేసి ₹15,000 టూల్‌కిట్ వోచర్ మరియు రుణం పొందండి.',
      ],
      hi: [
        'बायोमेट्रिक आधार पंजीकरण के लिए नजदीकी सीएससी (CSC) केंद्र जाएं।',
        'pmvishwakarma.gov.in पर अपना पारंपरिक व्यवसाय चुनें।',
        'ग्राम पंचायत / नगर निकाय और जिला समिति द्वारा सत्यापन पूरा कराएं।',
        'बुनियादी प्रशिक्षण पूरा कर ₹15,000 टूलकिट ई-वाउचर और ऋण प्राप्त करें।',
      ],
    },
    keywords: [
      'vishwakarma', 'artisan', 'carpenter', 'tailor', 'toolkit', 'loan', 'employment',
      'విశ్వకర్మ', 'చేతివృత్తి', 'టూల్‌కిట్', 'రుణం', 'ఉపాధి',
      'विश्वकर्मा', 'कारीगर', 'टूलकिट', 'रोजगार', 'दर्जी',
    ],
    rules: {
      categories: ['employment'],
      minAge: 18,
      incomeBrackets: ['bpl', 'low', 'middle'],
      genders: ['female', 'male', 'other'],
      areas: ['rural', 'urban'],
      stateFocus: 'all',
    },
  },
  {
    id: 'mgnrega',
    category: 'employment',
    level: 'central',
    officialPortal: 'https://nrega.nic.in/',
    name: {
      en: 'Mahatma Gandhi NREGA (100 Days Rural Wage Guarantee)',
      te: 'మహాత్మా గాంధీ జాతీయ గ్రామీణ ఉపాధి హామీ పథకం (MGNREGA)',
      hi: 'महात्मा गांधी नरेगा (100 दिन ग्रामीण रोजगार गारंटी)',
    },
    tagline: {
      en: 'Legal guarantee of 100 days of paid unskilled manual work per rural household',
      te: 'ప్రతి గ్రామీణ కుటుంబానికి ఏటా 100 రోజుల వేతన ఉపాధి చట్టపరమైన హామీ',
      hi: 'प्रत्येक ग्रामीण परिवार को वर्ष में 100 दिनों के वेतन रोजगार की कानूनी गारंटी',
    },
    ministry: {
      en: 'Ministry of Rural Development',
      te: 'గ్రామీణాభివృద్ధి మంత్రిత్వ శాఖ',
      hi: 'ग्रामीण विकास मंत्रालय',
    },
    benefitHighlight: {
      en: '100 days guaranteed wages / year',
      te: 'ఏటా 100 రోజుల వేతన ఉపాధి',
      hi: '100 दिन गारंटीड मजदूरी / वर्ष',
    },
    benefitsSummary: {
      en: 'Guarantees at least 100 days of wage employment per financial year to every rural household whose adult members volunteer to do unskilled manual work on local water conservation, road, and land development projects.',
      te: 'గ్రామీణ ప్రాంతాల్లో నివసించే ప్రతి కుటుంబానికి ఏటా కనీసం 100 రోజుల పాటు చెరువుల తవ్వకం, రోడ్లు, భూమి అభివృద్ధి పనుల్లో వేతన ఉపాధి కల్పిస్తుంది. 15 రోజుల్లోపు నేరుగా బ్యాంకు ఖాతాలో వేతనం జమ అవుతుంది.',
      hi: 'प्रत्येक ग्रामीण परिवार के वयस्क सदस्यों को जल संरक्षण, सड़क और भूमि विकास कार्यों में वर्ष में कम से कम 100 दिनों का रोजगार और 15 दिनों के भीतर सीधे बैंक खाते में मजदूरी की गारंटी देता है।',
    },
    eligibilityCriteria: {
      en: [
        'Must be a permanent resident of a rural Gram Panchayat area.',
        'Applicant must be 18 years or older and willing to do unskilled manual work.',
        'Household must hold a valid MGNREGA Job Card.',
      ],
      te: [
        'గ్రామ పంచాయతీ పరిధిలోని గ్రామీణ ప్రాంత నివాసి అయి ఉండాలి.',
        '18 ఏళ్లు నిండి ఉండి శారీరక శ్రమ చేయడానికి సిద్ధంగా ఉండాలి.',
        'MGNREGA జాబ్ కార్డు కలిగి ఉండాలి.',
      ],
      hi: [
        'ग्रामीण ग्राम पंचायत क्षेत्र का स्थायी निवासी होना चाहिए।',
        'आवेदक की आयु 18 वर्ष या उससे अधिक हो और अकुशल श्रम करने का इच्छुक हो।',
        'परिवार के पास वैध मनरेगा जॉब कार्ड होना चाहिए।',
      ],
    },
    requiredDocuments: {
      en: [
        'Aadhaar Card',
        'Residence Proof (Ration Card / Voter ID)',
        'Bank or Post Office Passbook (Aadhaar-seeded)',
        'Passport-size Photographs of Adult Household Members',
      ],
      te: [
        'ఆధార్ కార్డు',
        'నివాస రుజువు (రేషన్ కార్డు / ఓటర్ కార్డు)',
        'బ్యాంకు లేదా పోస్టాఫీసు పాస్‌బుక్',
        'కుటుంబ సభ్యుల ఫోటోలు',
      ],
      hi: [
        'आधार कार्ड',
        'निवास प्रमाण पत्र (राशन कार्ड / वोटर आईडी)',
        'बैंक या डाकघर पासबुक (आधार से जुड़ा)',
        'वयस्क परिवार के सदस्यों के पासपोर्ट फोटो',
      ],
    },
    applicationSteps: {
      en: [
        'Apply for a Job Card at your local Gram Panchayat office with household details and photos.',
        'Receive your verified Job Card within 15 days of application.',
        'Submit a written or verbal work demand to the Gram Rozgar Sahayak / Panchayat Secretary.',
        'Get work allocated within 15 days (or receive unemployment allowance if not provided).',
      ],
      te: [
        'మీ గ్రామ పంచాయతీ కార్యాలయంలో కుటుంబ వివరాలతో జాబ్ కార్డు కోసం దరఖాస్తు చేయండి.',
        '15 రోజుల్లోపు మీ ఉపాధి హామీ జాబ్ కార్డును పొందండి.',
        'గ్రామ రోజ్‌గార్ సహాయకుడికి లేదా పంచాయతీ కార్యదర్శికి పని కోసం దరఖాస్తు ఇవ్వండి.',
        '15 రోజుల్లో పని కల్పించబడుతుంది మరియు వేతనం బ్యాంకు ఖాతాలో జమ అవుతుంది.',
      ],
      hi: [
        'अपनी ग्राम पंचायत कार्यालय में परिवार के विवरण और फोटो के साथ जॉब कार्ड के लिए आवेदन करें।',
        'आवेदन के 15 दिनों के भीतर अपना सत्यापित जॉब कार्ड प्राप्त करें।',
        'ग्राम रोजगार सेवक या पंचायत सचिव को काम की मांग प्रस्तुत करें।',
        '15 दिनों के भीतर काम आवंटित किया जाता है और मजदूरी सीधे खाते में आती है।',
      ],
    },
    keywords: [
      'mgnrega', 'nrega', 'job card', 'rural', 'wages', '100 days', 'employment',
      'ఉపాధి హామీ', 'జాబ్ కార్డు', 'కూలీ', 'గ్రామీణ',
      'मनरेगा', 'नरेगा', 'जॉब कार्ड', 'मजदूरी', 'रोजगार',
    ],
    rules: {
      categories: ['employment', 'worker'],
      minAge: 18,
      incomeBrackets: ['bpl', 'low'],
      genders: ['female', 'male', 'other'],
      areas: ['rural'],
      stateFocus: 'all',
    },
  },
  {
    id: 'pm-mudra',
    category: 'employment',
    level: 'central',
    officialPortal: 'https://www.jansamarth.in/',
    name: {
      en: 'Pradhan Mantri Mudra Yojana (PMMY)',
      te: 'ప్రధానమంత్రి ముద్ర యోజన (PMMY)',
      hi: 'प्रधानमंत्री मुद्रा योजना (PMMY)',
    },
    tagline: {
      en: 'Collateral-free micro-business loans up to ₹10 Lakh (Shishu, Kishore, Tarun)',
      te: 'చిన్న వ్యాపారాల కోసం హామీ లేకుండా ₹10 లక్షల వరకు ముద్ర రుణాలు',
      hi: 'छोटे व्यवसायों और दुकानदारों के लिए बिना गारंटी ₹10 लाख तक का मुद्रा ऋण',
    },
    ministry: {
      en: 'Ministry of Finance',
      te: 'ఆర్థిక మంత్రిత్వ శాఖ',
      hi: 'वित्त मंत्रालय',
    },
    benefitHighlight: {
      en: 'Up to ₹10 Lakh collateral-free loan',
      te: 'హామీ లేకుండా ₹10 లక్షల వరకు రుణం',
      hi: 'बिना गारंटी ₹10 लाख तक का ऋण',
    },
    benefitsSummary: {
      en: 'Provides accessible credit to non-corporate small businesses, shopkeepers, street vendors, food processors, and service providers across three tiers: Shishu (up to ₹50,000), Kishore (₹50,000–₹5 Lakh), and Tarun (₹5 Lakh–₹10 Lakh).',
      te: 'కిరాణా దుకాణాలు, టైలరింగ్, ఆహార వ్యాపారాలు, సర్వీస్ సెంటర్లు నిర్వహించే వారికి శిశు (₹50 వేల వరకు), కిశోర్ (₹5 లక్షల వరకు), తరుణ్ (₹10 లక్షల వరకు) విభాగాలలో హామీ లేని రుణాలు ఇస్తుంది.',
      hi: 'दुकानदारों, छोटे निर्माताओं, कारीगरों और सेवा प्रदाताओं को बिना किसी जमानत के तीन श्रेणियों में ऋण मिलता है: शिशु (₹50,000 तक), किशोर (₹5 लाख तक) और तरुण (₹10 लाख तक)।',
    },
    eligibilityCriteria: {
      en: [
        'Any Indian citizen with a viable non-farm small business or income-generating plan.',
        'Must not be a loan defaulter with any bank or financial institution.',
      ],
      te: [
        'లాభదాయకమైన చిన్న వ్యాపారం లేదా స్వయం ఉపాధి ప్రణాళిక ఉన్న భారతీయ పౌరుడై ఉండాలి.',
        'ఏ బ్యాంకులోనూ రుణ ఎగవేతదారు (Defaulter) అయి ఉండకూడదు.',
      ],
      hi: [
        'कोई भी भारतीय नागरिक जिसके पास छोटे व्यवसाय या स्वरोजगार की योजना हो।',
        'किसी भी बैंक या वित्तीय संस्थान का डिफॉल्टर नहीं होना चाहिए।',
      ],
    },
    requiredDocuments: {
      en: [
        'Aadhaar Card & PAN Card',
        'Business Address & Ownership/Rental Proof',
        'Machinery / Equipment Quotation (if applicable)',
        'Last 6 Months Bank Statement',
      ],
      te: [
        'ఆధార్ కార్డు & పాన్ కార్డు',
        'వ్యాపార చిరునామా మరియు అద్దె/యాజమాన్య పత్రం',
        'పరికరాల కొటేషన్ (అవసరమైతే)',
        'గత 6 నెలల బ్యాంకు స్టేట్‌మెంట్',
      ],
      hi: [
        'आधार कार्ड और पैन कार्ड',
        'व्यवसाय का पता और स्वामित्व/किराया प्रमाण',
        'मशीनरी या उपकरण का कोटेशन (यदि लागू हो)',
        'पिछले 6 महीनों का बैंक स्टेटमेंट',
      ],
    },
    applicationSteps: {
      en: [
        'Prepare a brief 1-page business plan and cost estimate.',
        'Apply online through JanSamarth Portal (jansamarth.in) or visit any commercial/RRB bank.',
        'Select Shishu, Kishore, or Tarun category and submit KYC & business documents.',
        'Receive your Mudra Loan sanction and Rupay Mudra Card.',
      ],
      te: [
        'మీ వ్యాపార ప్రణాళిక మరియు ఖర్చు అంచనాను సిద్ధం చేసుకోండి.',
        'JanSamarth పోర్టల్ (jansamarth.in) ద్వారా లేదా సమీప బ్యాంకులో దరఖాస్తు చేయండి.',
        'శిశు, కిశోర్ లేదా తరుణ్ విభాగాన్ని ఎంచుకుని KYC పత్రాలు ఇవ్వండి.',
        'రుణ మంజూరు పొంది రూపే ముద్ర కార్డును అందుకోండి.',
      ],
      hi: [
        'एक संक्षिप्त व्यवसाय योजना और लागत अनुमान तैयार करें।',
        'जनसमर्थ पोर्टल (jansamarth.in) के माध्यम से या किसी भी बैंक शाखा में आवेदन करें।',
        'शिशु, किशोर या तरुण श्रेणी चुनें और केवाईसी व व्यवसाय दस्तावेज़ जमा करें।',
        'ऋण स्वीकृति के बाद रुपे मुद्रा कार्ड प्राप्त करें।',
      ],
    },
    keywords: [
      'mudra', 'business', 'loan', 'shop', 'startup', 'self employed', 'shishu',
      'ముద్ర', 'వ్యాపారం', 'రుణం', 'దుకాణం', 'స్వయం ఉపాధి',
      'मुद्रा', 'व्यवसाय', 'दुकान', 'ऋण', 'स्वरोजगार',
    ],
    rules: {
      categories: ['employment', 'women'],
      minAge: 18,
      maxAge: 65,
      incomeBrackets: ['bpl', 'low', 'middle', 'high'],
      genders: ['female', 'male', 'other'],
      areas: ['rural', 'urban'],
      stateFocus: 'all',
    },
  },

  // =========================================================================
  // 6. HEALTHCARE (3 Schemes)
  // =========================================================================
  {
    id: 'ayushman-bharat',
    category: 'healthcare',
    level: 'central',
    officialPortal: 'https://beneficiary.nha.gov.in/',
    name: {
      en: 'Ayushman Bharat PM-JAY',
      te: 'ఆయుష్మాన్ భారత్ (PM-JAY)',
      hi: 'आयुष्मान भारत प्रधानमंत्री जन आरोग्य योजना (PM-JAY)',
    },
    tagline: {
      en: '₹5 Lakh annual cashless hospital coverage per family + universal cover for 70+ seniors',
      te: 'ప్రతి కుటుంబానికి ఏటా ₹5 లక్షల వరకు ఉచిత నగదు రహిత ఆసుపత్రి వైద్య బీమా',
      hi: 'प्रति परिवार सालाना ₹5 लाख तक का मुफ्त कैशलेस अस्पताल इलाज बीमा',
    },
    ministry: {
      en: 'Ministry of Health & Family Welfare (NHA)',
      te: 'ఆరోగ్య మరియు కుటుంబ సంక్షేమ మంత్రిత్వ శాఖ',
      hi: 'स्वास्थ्य और परिवार कल्याण मंत्रालय (NHA)',
    },
    benefitHighlight: {
      en: '₹5,00,000 / family / year cashless',
      te: 'కుటుంబానికి ఏటా ₹5,00,000 నగదు రహిత చికిత్స',
      hi: '₹5,00,000 / परिवार / वर्ष कैशलेस इलाज',
    },
    benefitsSummary: {
      en: 'World’s largest government-funded health assurance scheme covering over 1,900 secondary and tertiary hospitalization procedures (including heart, cancer, ortho, dialysis) cashlessly at empaneled public and private hospitals. Senior citizens aged 70+ are covered regardless of income.',
      te: 'గుండె, క్యాన్సర్, కిడ్నీ, ఎముకల శస్త్రచికిత్సలతో సహా 1,900కు పైగా వ్యాధులకు గుర్తింపు పొందిన ప్రభుత్వ మరియు ప్రైవేట్ ఆసుపత్రుల్లో ఏటా ₹5 లక్షల వరకు ఉచిత వైద్యం లభిస్తుంది. 70 ఏళ్లు పైబడిన వృద్ధులకు ఆదాయ పరిమితి లేకుండా వర్తిస్తుంది.',
      hi: 'सरकारी और सूचीबद्ध निजी अस्पतालों में हृदय, कैंसर, डायलिसिस सहित 1,900 से अधिक गंभीर बीमारियों के लिए प्रति परिवार ₹5 लाख तक का कैशलेस इलाज मिलता है। 70 वर्ष से अधिक के सभी वरिष्ठ नागरिक आय सीमा के बिना पात्र हैं।',
    },
    eligibilityCriteria: {
      en: [
        'Low-income / SECC-listed families, BPL Ration Card holders, and registered unorganized workers.',
        'ALL senior citizens aged 70 years and above regardless of income bracket.',
        'No restriction on family size or age for eligible households.',
      ],
      te: [
        'SECC జాబితాలో ఉన్న పేద కుటుంబాలు, తెల్ల రేషన్ కార్డుదారులు మరియు కార్మికులు అర్హులు.',
        '70 ఏళ్లు మరియు ఆపైబడిన వృద్ధులందరికీ ఆదాయంతో సంబంధం లేకుండా అర్హత ఉంది.',
        'కుటుంబ సభ్యుల సంఖ్యపై ఎలాంటి పరిమితి లేదు.',
      ],
      hi: [
        'SECC सूची में शामिल परिवार, बीपीएल राशन कार्ड धारक और पंजीकृत श्रमिक पात्र हैं।',
        '70 वर्ष या उससे अधिक आयु के सभी वरिष्ठ नागरिक बिना किसी आय सीमा के पात्र हैं।',
        'परिवार के आकार या उम्र की कोई सीमा नहीं है।',
      ],
    },
    requiredDocuments: {
      en: [
        'Aadhaar Card (for e-KYC)',
        'Ration Card / PMJAY Family Letter',
        'Active Mobile Number',
      ],
      te: [
        'ఆధార్ కార్డు (e-KYC కోసం)',
        'రేషన్ కార్డు / PMJAY కుటుంబ పత్రం',
        'మొబైల్ నంబర్',
      ],
      hi: [
        'आधार कार्ड (ई-केवाईसी के लिए)',
        'राशन कार्ड / पीएमजेएवाई परिवार पत्र',
        'सक्रिय मोबाइल नंबर',
      ],
    },
    applicationSteps: {
      en: [
        'Check eligibility on beneficiary.nha.gov.in using your mobile number and state.',
        'Complete Aadhaar e-KYC online or via the Ayushman App / CSC center.',
        'Download your Ayushman Card immediately after approval.',
        'Show your Ayushman Card at the Ayushman Mitra desk of any empaneled hospital for cashless admission.',
      ],
      te: [
        'beneficiary.nha.gov.in లో మీ మొబైల్ నంబర్ మరియు రాష్ట్రం ఎంచుకుని అర్హత చూడండి.',
        'ఆయుష్మాన్ యాప్ లేదా CSC కేంద్రంలో ఆధార్ e-KYC పూర్తి చేయండి.',
        'ఆమోదం తర్వాత వెంటనే మీ ఆయుష్మాన్ కార్డును డౌన్‌లోడ్ చేసుకోండి.',
        'అనుబంధ ఆసుపత్రిలో ఆయుష్మాన్ మిత్ర డెస్క్ వద్ద కార్డు చూపించి ఉచిత వైద్యం పొందండి.',
      ],
      hi: [
        'beneficiary.nha.gov.in पर अपने मोबाइल नंबर और राज्य के माध्यम से पात्रता जांचें।',
        'आयुष्मान ऐप या सीएससी केंद्र से आधार ई-केवाईसी पूरा करें।',
        'स्वीकृति के तुरंत बाद अपना आयुष्मान कार्ड डाउनलोड करें।',
        'कैशलेस इलाज के लिए किसी भी सूचीबद्ध अस्पताल के आयुष्मान मित्र डेस्क पर कार्ड दिखाएं।',
      ],
    },
    keywords: [
      'ayushman', 'pmjay', 'health', 'hospital', 'insurance', '5 lakh', 'medical', '70',
      'ఆయుష్మాన్', 'ఆరోగ్యం', 'ఆసుపత్రి', 'బీమా', '5 లక్షలు', 'వైద్యం',
      'आयुष्मान', 'स्वास्थ्य', 'अस्पताल', 'बीमा', '5 लाख', 'इलाज',
    ],
    rules: {
      categories: ['healthcare', 'senior', 'worker', 'farmer', 'any'],
      minAge: 0,
      incomeBrackets: ['bpl', 'low'],
      genders: ['female', 'male', 'other'],
      areas: ['rural', 'urban'],
      stateFocus: 'all',
    },
  },
  {
    id: 'janani-suraksha',
    category: 'healthcare',
    level: 'central',
    officialPortal: 'https://nhm.gov.in/',
    name: {
      en: 'Janani Suraksha Yojana (JSY)',
      te: 'జననీ సురక్ష యోజన (JSY)',
      hi: 'जननी सुरक्षा योजना (JSY)',
    },
    tagline: {
      en: 'Safe institutional delivery cash assistance for pregnant women',
      te: 'గర్భిణీ స్త్రీలకు ఆసుపత్రిలో సురక్షిత ప్రసవం కోసం నగదు సహాయం',
      hi: 'गर्भवती महिलाओं को अस्पताल में सुरक्षित प्रसव के लिए नकद आर्थिक सहायता',
    },
    ministry: {
      en: 'Ministry of Health & Family Welfare (NHM)',
      te: 'ఆరోగ్య మరియు కుటుంబ సంక్షేమ మంత్రిత్వ శాఖ (NHM)',
      hi: 'स्वास्थ्य और परिवार कल्याण मंत्रालय (NHM)',
    },
    benefitHighlight: {
      en: '₹600 – ₹1,400 direct cash + free care',
      te: '₹600 – ₹1,400 నగదు + ఉచిత ప్రసవ సేవలు',
      hi: '₹600 – ₹1,400 नकद + मुफ्त प्रसव देखभाल',
    },
    benefitsSummary: {
      en: 'Promotes safe hospital deliveries among pregnant women from low-income families by providing free antenatal checkups, institutional delivery support, and direct bank cash assistance (₹1,400 in rural areas, ₹1,000 in urban areas in high-focus states; ₹700/₹600 elsewhere).',
      te: 'పేద కుటుంబాల గర్భిణీలకు ఉచిత వైద్య పరీక్షలు, ప్రభుత్వ లేదా గుర్తింపు పొందిన ఆసుపత్రులలో సురక్షిత ప్రసవం మరియు గ్రామీణ/పట్టణ ప్రాంతాలను బట్టి నేరుగా నగదు ప్రోత్సాహకం అందిస్తుంది.',
      hi: 'कम आय वर्ग की गर्भवती महिलाओं को मुफ्त प्रसवपूर्व जांच, अस्पताल में सुरक्षित प्रसव और सीधे बैंक खाते में ₹600 से ₹1,400 तक की नकद सहायता प्रदान करती है।',
    },
    eligibilityCriteria: {
      en: [
        'Pregnant women aged 19 years or above belonging to BPL / SC / ST households.',
        'Delivery must take place at a Government Health Centre or accredited private facility.',
      ],
      te: [
        '19 ఏళ్లు నిండిన BPL / SC / ST గర్భిణీ మహిళలు అర్హులు.',
        'ప్రభుత్వ ఆసుపత్రి లేదా గుర్తింపు పొందిన ప్రైవేట్ ఆసుపత్రిలో ప్రసవం జరిగి ఉండాలి.',
      ],
      hi: [
        '19 वर्ष या उससे अधिक आयु की बीपीएल / एससी / एसटी गर्भवती महिलाएं पात्र हैं।',
        'प्रसव सरकारी स्वास्थ्य केंद्र या मान्यता प्राप्त निजी अस्पताल में होना चाहिए।',
      ],
    },
    requiredDocuments: {
      en: [
        'Mother & Child Protection (MCP) Card',
        'Aadhaar Card',
        'BPL / Ration Card',
        'Bank Account Passbook (in mother’s name)',
      ],
      te: [
        'తల్లీబిడ్డ రక్షణ (MCP) కార్డు',
        'ఆధార్ కార్డు',
        'BPL / తెల్ల రేషన్ కార్డు',
        'గర్భిణీ పేరు మీద ఉన్న బ్యాంకు పాస్‌బుక్',
      ],
      hi: [
        'मातृ एवं शिशु सुरक्षा (MCP) कार्ड',
        'आधार कार्ड',
        'बीपीएल / राशन कार्ड',
        'माता के नाम का बैंक खाता पासबुक',
      ],
    },
    applicationSteps: {
      en: [
        'Register pregnancy early with your local ASHA worker or ANM at the Anganwadi / Sub-centre.',
        'Receive your Mother & Child Protection (MCP) card and attend regular checkups.',
        'Opt for delivery at a Government Hospital / PHC / CHC.',
        'Cash assistance is transferred directly to your bank account after delivery.',
      ],
      te: [
        'మీ గ్రామంలోని ఆశా వర్కర్ లేదా ANM వద్ద గర్భధారణ నమోదు చేసుకోండి.',
        'MCP కార్డు పొంది క్రమం తప్పకుండా వైద్య పరీక్షలు చేయించుకోండి.',
        'ప్రభుత్వ ఆసుపత్రి లేదా ప్రాథమిక ఆరోగ్య కేంద్రంలో ప్రసవం చేయించుకోండి.',
        'ప్రసవం తర్వాత నగదు సహాయం నేరుగా బ్యాంకు ఖాతాలో జమ అవుతుంది.',
      ],
      hi: [
        'स्थानीय आशा कार्यकर्ता या एएनएम के पास आंगनवाड़ी/उप-केंद्र में गर्भावस्था पंजीकृत कराएं।',
        'अपना एमसीपी (MCP) कार्ड प्राप्त करें और नियमित जांच कराएं।',
        'सरकारी अस्पताल या प्राथमिक स्वास्थ्य केंद्र में प्रसव कराएं।',
        'प्रसव के बाद नकद सहायता सीधे बैंक खाते में ट्रांसफर हो जाती है।',
      ],
    },
    keywords: [
      'janani', 'maternity', 'pregnant', 'delivery', 'mother', 'health', 'women',
      'జననీ సురక్ష', 'గర్భిణి', 'ప్రసవం', 'ఆరోగ్యం', 'మహిళలు',
      'जननी सुरक्षा', 'गर्भवती', 'प्रसव', 'मातृत्व', 'स्वास्थ्य',
    ],
    rules: {
      categories: ['healthcare', 'women'],
      minAge: 19,
      maxAge: 45,
      incomeBrackets: ['bpl', 'low'],
      genders: ['female'],
      areas: ['rural', 'urban'],
      stateFocus: 'all',
    },
  },
  {
    id: 'pm-janaushadhi',
    category: 'healthcare',
    level: 'central',
    officialPortal: 'https://janaushadhi.gov.in/',
    name: {
      en: 'PM Bhartiya Janaushadhi Pariyojana (PMBJP)',
      te: 'పీఎం భారతీయ జనౌషధి పరియోజన (తక్కువ ధర మందులు)',
      hi: 'पीएम भारतीय जनऔषधि परियोजना (सस्ती दवाइयां)',
    },
    tagline: {
      en: 'Quality generic medicines at 50% – 80% lower prices for every citizen',
      te: 'పౌరులందరికీ 50% నుండి 80% తక్కువ ధరకే నాణ్యమైన జనరిక్ మందులు',
      hi: 'सभी नागरिकों के लिए 50% से 80% कम कीमत पर गुणवत्तापूर्ण जेनेरिक दवाइयां',
    },
    ministry: {
      en: 'Ministry of Chemicals & Fertilizers (Dept. of Pharmaceuticals)',
      te: 'రసాయనాలు మరియు ఎరువుల మంత్రిత్వ శాఖ (ఫార్మా విభాగం)',
      hi: 'रसायन और उर्वरक मंत्रालय (फार्मास्युटिकल्स विभाग)',
    },
    benefitHighlight: {
      en: '50% – 80% savings on medicines',
      te: 'మందులపై 50% – 80% ఆదా',
      hi: 'दवाइयों पर 50% – 80% की बचत',
    },
    benefitsSummary: {
      en: 'Open to every citizen with zero income or paperwork barriers. Over 1,900 WHO-GMP certified generic medicines (diabetes, blood pressure, cardiac, antibiotics) and surgical supplies are sold at 50%–80% cheaper rates across 10,000+ Janaushadhi Kendras.',
      te: 'ఎలాంటి ఆదాయ పరిమితి లేదా దరఖాస్తు లేకుండా ప్రతి పౌరుడు జన్ ఔషధి కేంద్రాలలో షుగర్, బీపీ, గుండె మరియు ఇతర దీర్ఘకాలిక వ్యాధుల మందులను బయటి మార్కెట్ కంటే 50%–80% తక్కువ ధరకే కొనుగోలు చేయవచ్చు.',
      hi: 'बिना किसी आय सीमा या कागजी कार्रवाई के हर नागरिक 10,000+ जनऔषधि केंद्रों से शुगर, बीपी, हृदय रोग और अन्य दवाइयां बाजार से 50%–80% सस्ते दाम पर खरीद सकता है।',
    },
    eligibilityCriteria: {
      en: [
        'Open to ALL Indian citizens regardless of age, income, or occupation.',
        'Valid doctor’s prescription required only for prescription-only medicines.',
      ],
      te: [
        'వయసు, ఆదాయం లేదా వృత్తితో సంబంధం లేకుండా భారతీయ పౌరులందరికీ అందుబాటులో ఉంది.',
        'డాక్టర్ ప్రిస్క్రిప్షన్ అవసరమైన మందులకు మాత్రమే చీటీ అవసరం.',
      ],
      hi: [
        'उम्र, आय या व्यवसाय की किसी भी बाधा के बिना सभी भारतीय नागरिकों के लिए खुला।',
        'केवल प्रिस्क्रिप्शन दवाओं के लिए डॉक्टर की पर्ची आवश्यक है।',
      ],
    },
    requiredDocuments: {
      en: [
        'Doctor’s Prescription (for prescription medicines)',
        'No Ration Card, Income Proof, or Registration Required',
      ],
      te: [
        'డాక్టర్ ప్రిస్క్రిప్షన్ (అవసరమైన మందులకు)',
        'రేషన్ కార్డు లేదా ఆదాయ పత్రాలు అవసరం లేదు',
      ],
      hi: [
        'डॉक्टर का पर्चा (प्रिस्क्रिप्शन दवाओं के लिए)',
        'राशन कार्ड या आय प्रमाण की कोई आवश्यकता नहीं',
      ],
    },
    applicationSteps: {
      en: [
        'Locate your nearest Janaushadhi Kendra on janaushadhi.gov.in or the Jan Aushadhi Sugam app.',
        'Carry your doctor’s prescription or ask the pharmacist for the generic salt equivalent.',
        'Purchase quality-tested medicines at up to 80% discount with an official bill.',
      ],
      te: [
        'janaushadhi.gov.in లేదా Jan Aushadhi Sugam యాప్‌లో సమీప జనౌషధి కేంద్రాన్ని కనుగొనండి.',
        'మీ డాక్టర్ ప్రిస్క్రిప్షన్ తీసుకెళ్లి దానికి సమానమైన జనరిక్ మందులు అడగండి.',
        '80% వరకు తక్కువ ధరతో బిల్లుతో సహా మందులు కొనుగోలు చేయండి.',
      ],
      hi: [
        'janaushadhi.gov.in या जनऔषधि सुगम ऐप पर अपना नजदीकी जनऔषधि केंद्र खोजें।',
        'डॉक्टर की पर्ची लेकर जाएं और फार्मासिस्ट से जेनेरिक दवा के बारे में पूछें।',
        'आधिकारिक बिल के साथ 80% तक कम कीमत पर गुणवत्तापूर्ण दवाइयां खरीदें।',
      ],
    },
    keywords: [
      'medicine', 'janaushadhi', 'generic', 'pharmacy', 'diabetes', 'bp', 'health',
      'జనౌషధి', 'మందులు', 'ఆరోగ్యం', 'తక్కువ ధర',
      'जनऔषधि', 'दवाई', 'दवा', 'सस्ती', 'स्वास्थ्य',
    ],
    rules: {
      categories: ['healthcare', 'senior', 'any'],
      minAge: 0,
      incomeBrackets: ['bpl', 'low', 'middle', 'high'],
      genders: ['female', 'male', 'other'],
      areas: ['rural', 'urban'],
      stateFocus: 'all',
    },
  },
];
