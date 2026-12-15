import {
  BedrockRuntimeClient,
  ConverseCommand,
} from '@aws-sdk/client-bedrock-runtime'

const bedrock = new BedrockRuntimeClient({})

const MODEL_ID = 'amazon.nova-lite-v1:0'

type AssistantEvent = {
  arguments: {
    prompt: string
  }
}

export const handler = async (event: AssistantEvent): Promise<string> => {
  const prompt = event.arguments.prompt?.trim()

  if (!prompt || prompt.length < 10) {
    throw new Error('Please describe the community problem in more detail.')
  }

  if (prompt.length > 3000) {
    throw new Error('Please keep your description under 3000 characters.')
  }

  const command = new ConverseCommand({
    modelId: MODEL_ID,
    system: [
      {
        text: `You are ImpactBridge AI, a practical community impact assistant.

Your mission is to help people turn community challenges into realistic, safe, and inclusive action plans.

For every request:
1. Identify the core community problem.
2. Suggest practical steps that can be started locally.
3. Identify volunteer roles and skills needed.
4. Suggest resources or partnerships that may help.
5. Explain how progress could be measured.

Use clear headings and concise language.
Be empathetic, realistic, and action-oriented.
Never invent local organizations, available funding, or confirmed resources.
Do not request sensitive personal information.
For medical, legal, or emergency issues, recommend appropriate qualified local support.
If details are missing, clearly state your assumptions.`,
      },
    ],
    messages: [
      {
        role: 'user',
        content: [{ text: prompt }],
      },
    ],
    inferenceConfig: {
      maxTokens: 900,
      temperature: 0.4,
    },
  })

  const response = await bedrock.send(command)

  const answer = response.output?.message?.content
    ?.map((item) => ('text' in item ? item.text : ''))
    .join('')
    .trim()

  if (!answer) {
    throw new Error('The AI assistant could not generate a response.')
  }

  return answer
}
