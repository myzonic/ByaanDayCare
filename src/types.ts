export interface EnquiryFormData {
  parentName: string;
  email: string;
  phone: string;
  childAge: string;
  preferredStartDate: string;
  fundingRequirement: string;
  message: string;
}

export interface ChildcareProgram {
  id: string;
  ageRange: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  fundingOptions: string;
  iconName: string;
  color: string;
  accentBg: string;
}

export interface FeatureItem {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  bgLight: string;
  iconColor: string;
  image?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Learning' | 'Playing' | 'Exploring' | 'Growing';
  imageUrl: string;
  aspect: string;
  caption: string;
}

export interface TimelineEvent {
  time: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  color: string;
}

export interface FAQItem {
  id: string;
  question: string;
  category: string;
  answer: string;
}
