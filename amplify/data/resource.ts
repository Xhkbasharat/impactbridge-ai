
import { a, defineData, type ClientSchema } from '@aws-amplify/backend'

const schema = a.schema({
  CommunityRequest: a
    .model({
      title: a.string().required(),
      description: a.string().required(),
      category: a.string().required(),
      location: a.string().required(),
      skillsNeeded: a.string(),
      contactName: a.string().required(),
      status: a.string().required(),
    })
    .authorization((allow) => [allow.publicApiKey()]),
})

export type Schema = ClientSchema<typeof schema>

export const data = defineData({
  schema,
  authorizationModes: {
    defaultAuthorizationMode: 'apiKey',
    apiKeyAuthorizationMode: {
      expiresInDays: 30,
    },
  },
})
