
import type { CommunityRequest } from './types'

export const starterRequests: CommunityRequest[] = [
  {
    id: 'demo-1',
    title: 'Weekend tutoring for middle-school students',
    description:
      'Looking for volunteers who can help students strengthen maths and science fundamentals.',
    category: 'Education',
    location: 'Kulgam, Jammu and Kashmir',
    skillsNeeded: 'Maths, science, mentoring',
    contactName: 'A community coordinator',
    status: 'Open',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'demo-2',
    title: 'Collect winter essentials for families',
    description:
      'A local drive needs help sorting warm clothing, blankets, and essential supplies.',
    category: 'Basic needs',
    location: 'Anantnag, Jammu and Kashmir',
    skillsNeeded: 'Volunteer coordination, logistics',
    contactName: 'Community volunteers',
    status: 'Open',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'demo-3',
    title: 'Create a digital skills workshop',
    description:
      'Help young people learn practical computer skills and how to use online services safely.',
    category: 'Digital inclusion',
    location: 'Srinagar, Jammu and Kashmir',
    skillsNeeded: 'Computers, teaching, facilitation',
    contactName: 'Youth learning group',
    status: 'In progress',
    createdAt: new Date().toISOString(),
  },
]
