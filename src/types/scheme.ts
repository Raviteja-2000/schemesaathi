export type LanguageCode = 'en' | 'te' | 'hi';

export type SpeechLocale = 'en-IN' | 'te-IN' | 'hi-IN';

export type SchemeCategory =
  | 'farmer'
  | 'student'
  | 'women'
  | 'pension'
  | 'employment'
  | 'healthcare';

export type GovernmentLevel = 'central' | 'state';

export type LocalizedText = Record<LanguageCode, string>;
export type LocalizedList = Record<LanguageCode, string[]>;

export interface EligibilityRules {
  categories: Array<
    | 'farmer'
    | 'student'
    | 'women'
    | 'senior'
    | 'worker'
    | 'pension'
    | 'employment'
    | 'healthcare'
    | 'any'
  >;
  minAge?: number;
  maxAge?: number;
  incomeBrackets: Array<'bpl' | 'low' | 'middle' | 'high'>;
  genders: Array<'female' | 'male' | 'other'>;
  areas: Array<'rural' | 'urban'>;
  stateFocus?: 'all' | 'ap_ts';
}

export interface Scheme {
  id: string;
  category: SchemeCategory;
  level: GovernmentLevel;
  stateLabel?: LocalizedText;
  officialPortal: string;
  name: LocalizedText;
  tagline: LocalizedText;
  ministry: LocalizedText;
  benefitHighlight: LocalizedText;
  benefitsSummary: LocalizedText;
  eligibilityCriteria: LocalizedList;
  requiredDocuments: LocalizedList;
  applicationSteps: LocalizedList;
  keywords: string[];
  rules: EligibilityRules;
}

export type OccupationOption =
  | 'farmer'
  | 'student'
  | 'women'
  | 'senior'
  | 'worker'
  | 'general';

export type AgeBracket = 'under18' | '18to25' | '26to40' | '41to59' | '60plus';

export type IncomeBracket = 'bpl' | 'low' | 'middle' | 'high';

export type GenderOption = 'female' | 'male' | 'other';

export type AreaOption = 'rural' | 'urban';

export type RegionOption = 'all' | 'ap_ts';

export interface EligibilityAnswers {
  occupation: OccupationOption | '';
  age: AgeBracket | '';
  income: IncomeBracket | '';
  gender: GenderOption | '';
  area: AreaOption | '';
  region: RegionOption;
}

export interface EligibilityMatch {
  scheme: Scheme;
  score: number;
  reasons: string[];
}

export interface VoiceTranscriptEntry {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  locale: SpeechLocale;
  timestamp: string;
  recommendedSchemeIds?: string[];
}

export type ActiveTab = 'discover' | 'voice' | 'eligibility' | 'saved';

export type DocChecklistMap = Record<string, Record<number, boolean>>;
