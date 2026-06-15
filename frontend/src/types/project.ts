export type Developer    = 'Gaur' | 'Bhutani' | 'Nirala' | 'M3M'
export type PropertyType = 'residential' | 'commercial'
export type ProjectStatus = 'New Launch' | 'Ongoing' | 'Ready to Move' | 'Completed'

export interface Project {
  id:          string
  slug:        string
  name:        string
  developer:   Developer
  type:        PropertyType
  subTypes:    string[]
  location:    string
  area:        string
  city:        string
  price: {
    min:      number
    max?:     number
    currency: 'INR'
    label:    string
  }
  status:       ProjectStatus
  rera:         string
  possession:   string
  totalUnits?:  number
  landArea?:    string
  coverImage:   string
  gallery:      string[]
  highlights:   string[]
  amenities:    string[]
  description:  string
  metaTitle:    string
  metaDescription: string
  featured:  boolean
  isHot:     boolean
  isNew:     boolean
  createdAt: string
  updatedAt: string
}
