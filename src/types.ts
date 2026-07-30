export interface EnquiryForm {
  name: string;
  company: string;
  email: string;
  phone: string;
  country: string;
  application: string;
  appliances: string;
  backupHours: string;
  solarAvailable: string;
  budget: string;
  purchaseTimeline: string;
  recommendedProduct: string;
  alternativeProduct: string;
  notes: string;
}

export type CategoryType = 'Portable Series' | 'Residential & Commercial';

export interface Product {
  id: string;
  name: string;
  category: CategoryType;
  tagline: string;
  description: string;
  capabilities: string[];
  bestFor: string;
  idealApplications: string[];
  imagePlaceholderColor?: string;
  specsSummary?: string;
}

export interface RecommendationItem {
  productName: string;
  bestFor: string;
  whyRecommended: string;
  isPrimary: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'advisor' | 'system';
  text: string;
  timestamp: string;
  recommendations?: RecommendationItem[];
  updatedFormSnapshot?: Partial<EnquiryForm>;
  isVoiceInput?: boolean;
}

export type ConversationStage = 
  | 'GREETING'
  | 'DISCOVERY'
  | 'SUMMARY_CONFIRMATION'
  | 'RECOMMENDATION'
  | 'LEAD_COLLECTION'
  | 'COMPLETED';

export interface ChatApiResponse {
  replyMessage: string;
  speechText?: string;
  updatedForm: Partial<EnquiryForm>;
  stage: ConversationStage;
  recommendations?: RecommendationItem[];
  error?: string;
}
