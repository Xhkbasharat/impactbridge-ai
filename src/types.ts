
export type CommunityRequest = {
  id: string
  title: string
  description: string
  category: string
  location: string
  skillsNeeded: string
  contactName: string
  status: string
  createdAt: string
}

export type RequestStatus = 'Open' | 'In progress' | 'Completed'

export type RequestCategory =
  | 'Education'
  | 'Basic needs'
  | 'Digital inclusion'
  | 'Environment'
  | 'Healthcare'
  | 'Community support'
