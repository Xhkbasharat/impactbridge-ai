
export type CommunityRequest = {
  id: string
  title: string
  description: string
  category: string
  location: string
  skillsNeeded?: string | null
  contactName: string
  status: string
  createdAt?: string
}

export type NewRequest = Omit<
  CommunityRequest,
  'id' | 'createdAt'
>
