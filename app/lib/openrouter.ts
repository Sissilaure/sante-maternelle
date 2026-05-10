// export type OpenRouterChatContent =
//   | string
//   | Array<
//       | { type: 'input_text'; text: string }
//       | { type: 'input_image'; image_url: string }
//     >;

// export interface OpenRouterChatMessage {
//   role: 'system' | 'user' | 'assistant';
//   content: OpenRouterChatContent;
// }

// export async function openRouterChat(
//   messages: OpenRouterChatMessage[],
//   model = 'gpt-4o-mini'
// ) {
//   const apiKey = process.env.OPENROUTER_API_KEY;
//   if (!apiKey) {
//     throw new Error('OPENROUTER_API_KEY manquante');
//   }

//   const response = await fetch('https://api.openrouter.ai/v1/chat/completions', {
//     method: 'POST',
//     headers: {
//       'Content-Type': 'application/json',
//       Authorization: `Bearer ${apiKey}`,
//     },
//     body: JSON.stringify({
//       model,
//       messages,
//       temperature: 0.2,
//       max_tokens: 1200,
//     }),
//   });

//   const text = await response.text();
//   let body;
//   try {
//     body = JSON.parse(text);
//   } catch {
//     body = null;
//   }

//   if (!response.ok) {
//     const errorMessage = body?.error?.message || text || 'Erreur OpenRouter inconnue';
//     throw new Error(errorMessage);
//   }

//   const choice = body.choices?.[0];
//   if (!choice || !choice.message) {
//     throw new Error('OpenRouter : aucune réponse disponible');
//   }

//   const content = choice.message.content;
//   if (typeof content === 'string') {
//     return content;
//   }

//   if (content?.text) {
//     return content.text;
//   }

//   return JSON.stringify(content);
// }



export type OpenRouterChatContent =
  | string
  | Array<
      | { type: 'text'; text: string }
      | { type: 'image_url'; image_url: { url: string } }
    >;

export interface OpenRouterChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: OpenRouterChatContent;
}

// ✅ MODÈLES GRATUITS OpenRouter (suffixe :free = 0€)
// Limite : ~200 requêtes/jour — parfait pour tests et démo
export const MODELS = {
  // Chat en français (grossesse, bébé)
  CHAT: 'meta-llama/llama-3.3-70b-instruct:free',
  // Analyse d'image (carnet de vaccination)
  VISION: 'meta-llama/llama-3.2-11b-vision-instruct:free',
  // Bilan de santé (raisonnement)
  ANALYSIS: 'deepseek/deepseek-r1:free',
  // Fallback automatique (OpenRouter choisit le meilleur gratuit dispo)
  AUTO_FREE: 'openrouter/free',
} as const;

export async function openRouterChat(
  messages: OpenRouterChatMessage[],
  model: string = MODELS.CHAT
) {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    throw new Error('OPENROUTER_API_KEY manquante — créez .env.local avec votre clé OpenRouter');
  }

  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
      'HTTP-Referer': process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
      'X-Title': 'Kénéya - Santé Maternelle',
    },
    body: JSON.stringify({
      model,
      messages,
      temperature: 0.2,
      max_tokens: 1200,
    }),
  });

  const text = await response.text();
  let body: {
    error?: { message?: string };
    choices?: Array<{ message?: { content?: string | { text?: string } } }>;
  } | null;
  try {
    body = JSON.parse(text);
  } catch {
    body = null;
  }

  if (!response.ok) {
    const errorMessage = body?.error?.message || text || 'Erreur OpenRouter inconnue';
    throw new Error(errorMessage);
  }

  const choice = body?.choices?.[0];
  if (!choice || !choice.message) {
    throw new Error('OpenRouter : aucune réponse disponible');
  }

  const content = choice.message.content;
  if (typeof content === 'string') {
    return content;
  }

  if (content && typeof content === 'object' && 'text' in content && content.text) {
    return content.text;
  }

  return JSON.stringify(content);
}