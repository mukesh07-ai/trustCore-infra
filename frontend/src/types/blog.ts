export type BlogCategory = 'buying-guide' | 'market-update' | 'trends';

export interface BlogPost {
  id:              string;
  slug:            string;
  title:           string;
  content:         string;
  coverImage:      string;
  excerpt:         string;
  category:        BlogCategory;
  readTime:        string;
  author:          string;
  date:            string;
  metaTitle?:      string;
  metaDescription?: string;
  createdAt:       string;
  updatedAt:       string;
}
