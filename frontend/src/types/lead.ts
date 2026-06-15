export interface LeadFormData {
  name:         string;
  phone:        string;
  email?:       string;
  interestedIn: 'residential' | 'commercial' | 'both';
  developer?:   'Gaur' | 'Bhutani' | 'Nirala' | 'M3M' | 'any';
  budget?:      '<50L' | '50L-1Cr' | '1Cr-2Cr' | '2Cr+' | 'flexible';
  message?:     string;
  source:       'homepage' | 'project-detail' | 'contact' | 'modal' | 'blog';
  projectSlug?: string;
  utmSource?:   string;
  utmMedium?:   string;
  utmCampaign?: string;
}

export interface Lead extends LeadFormData {
  id: string;
  status: 'new' | 'contacted' | 'spam';
  createdAt: string;
  updatedAt: string;
}
