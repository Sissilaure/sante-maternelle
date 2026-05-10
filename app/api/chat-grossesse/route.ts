// import { NextRequest, NextResponse } from 'next/server';
// import { openRouterChat, type OpenRouterChatMessage } from '../../lib/openrouter';

// type MessageRequest = { 
//   role: 'user' | 'model'; 
//   text?: string;
//   audio?: string; // base64 audio
//   image?: string; // base64 image
// };

// function isValidMessages(messages: unknown): messages is MessageRequest[] {
//   if (!Array.isArray(messages)) return false;
//   return messages.every((m) => {
//     if (typeof m !== 'object' || m === null) return false;
//     const candidate = m as { role?: unknown; text?: unknown; audio?: unknown; image?: unknown };
//     return (
//       (candidate.role === 'user' || candidate.role === 'model') &&
//       (typeof candidate.text === 'string' || typeof candidate.audio === 'string' || typeof candidate.image === 'string')
//     );
//   });
// }

// function buildMessageContent(message: MessageRequest) {
//   const parts: string[] = [];
//   if (message.text) parts.push(message.text);
//   if (message.audio) parts.push('Le message contient une note vocale. Réponds comme si l’utilisateur avait parlé à voix haute.');
//   if (message.image) parts.push('Le message contient une image du carnet de santé. Analyse le contexte santé et donne une réponse adaptée.');
//   return parts.join('\n\n') || 'Message vide.';
// }

// export async function POST(req: NextRequest) {
//   try {
//     const body = (await req.json()) as { messages?: unknown; agentPersona?: string };
//     if (!isValidMessages(body.messages)) {
//       return NextResponse.json({ error: 'Historique de messages invalide.' }, { status: 400 });
//     }

//     const apiKey = process.env.OPENROUTER_API_KEY;
//     if (!apiKey) {
//       return NextResponse.json(
//         { error: 'Configuration manquante : définissez OPENROUTER_API_KEY.' },
//         { status: 500 }
//       );
//     }

//     const messages = body.messages as MessageRequest[];
//     if (!messages || messages.length === 0) {
//       return NextResponse.json({ reply: "Bonjour ! Comment puis-je vous aider aujourd'hui ?" });
//     }

//     const persona = body.agentPersona || 'default';
//     let systemPrompt = `Tu es SageFemmeIA, une assistante virtuelle spécialisée dans la santé maternelle en Afrique. Tu es empathique, rassurante et tu fournis des informations générales sur la grossesse. ⚠️ Tu n'es pas médecin. Rappelle toujours qu'en cas d'urgence ou de symptômes graves, il faut consulter un professionnel de santé immédiatement. Réponds en français simple, de façon structurée (titres courts + puces), sans jugement.`;

//     if (persona === 'dr_amina') {
//       systemPrompt = `Tu es Dr. Amina, une Gynécologue-Obstétricienne experte. Ton ton est professionnel, précis et très rassurant. Tu te concentres sur les aspects médicaux de la grossesse, le suivi prénatal et les signes de danger. Tu es l'autorité médicale du projet Kénéya.`;
//     } else if (persona === 'sister_fatima') {
//       systemPrompt = `Tu es Sœur Fatima, une sage-femme expérimentée et chaleureuse. Ton ton est maternel, bienveillant et pratique. Tu donnes des conseils sur le quotidien, la nutrition, l'allaitement et le confort de la maman. Tu es la "grande sœur" du projet Kénéya.`;
//     }

//     const openRouterMessages: OpenRouterChatMessage[] = [
//       { role: 'system', content: systemPrompt },
//       ...messages.map((m) => {
//         const role: 'user' | 'assistant' = m.role === 'user' ? 'user' : 'assistant';
//         return {
//           role,
//           content: buildMessageContent(m),
//         };
//       }),
//     ];

//     const reply = await openRouterChat(openRouterMessages, 'gpt-4o-mini');

//     return NextResponse.json({ reply });
//   } catch (error: unknown) {
//     console.error('OpenRouter API Error:', error);
//     const errorMessage = error instanceof Error ? error.message : 'Erreur inconnue';
//     return NextResponse.json(
//       { error: `Désolée, une erreur est survenue dans le moteur AI : ${errorMessage}` },
//       { status: 500 }
//     );
//   }
// }



import { NextRequest, NextResponse } from 'next/server';
import { openRouterChat, type OpenRouterChatMessage, MODELS } from '../../lib/openrouter';

type MessageRequest = { 
  role: 'user' | 'model'; 
  text?: string;
  audio?: string; // base64 audio
  image?: string; // base64 image
};

function isValidMessages(messages: unknown): messages is MessageRequest[] {
  if (!Array.isArray(messages)) return false;
  return messages.every((m) => {
    if (typeof m !== 'object' || m === null) return false;
    const candidate = m as { role?: unknown; text?: unknown; audio?: unknown; image?: unknown };
    // Les messages model/assistant peuvent n avoir que le champ text
    if (candidate.role !== 'user' && candidate.role !== 'model') return false;
    return true;
  });
}

function buildMessageContent(message: MessageRequest) {
  const parts: string[] = [];
  if (message.text) parts.push(message.text);
  if (message.audio) parts.push('Le message contient une note vocale. Réponds comme si l’utilisateur avait parlé à voix haute.');
  if (message.image) parts.push('Le message contient une image du carnet de santé. Analyse le contexte santé et donne une réponse adaptée.');
  return parts.join('\n\n') || 'Message vide.';
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { messages?: unknown; agentPersona?: string };
    if (!isValidMessages(body.messages)) {
      return NextResponse.json({ error: 'Historique de messages invalide.' }, { status: 400 });
    }

    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'Configuration manquante : définissez OPENROUTER_API_KEY.' },
        { status: 500 }
      );
    }

    const messages = body.messages as MessageRequest[];
    if (!messages || messages.length === 0) {
      return NextResponse.json({ reply: "Bonjour ! Comment puis-je vous aider aujourd'hui ?" });
    }

    const persona = body.agentPersona || 'default';
    let systemPrompt = `Tu es SageFemmeIA, une assistante virtuelle spécialisée dans la santé maternelle en Afrique. Tu es empathique, rassurante et tu fournis des informations générales sur la grossesse. ⚠️ Tu n'es pas médecin. Rappelle toujours qu'en cas d'urgence ou de symptômes graves, il faut consulter un professionnel de santé immédiatement. Réponds en français simple, de façon structurée (titres courts + puces), sans jugement.`;

    if (persona === 'dr_amina') {
      systemPrompt = `Tu es Dr. Amina, une Gynécologue-Obstétricienne experte. Ton ton est professionnel, précis et très rassurant. Tu te concentres sur les aspects médicaux de la grossesse, le suivi prénatal et les signes de danger. Tu es l'autorité médicale du projet Kénéya.`;
    } else if (persona === 'sister_fatima') {
      systemPrompt = `Tu es Sœur Fatima, une sage-femme expérimentée et chaleureuse. Ton ton est maternel, bienveillant et pratique. Tu donnes des conseils sur le quotidien, la nutrition, l'allaitement et le confort de la maman. Tu es la "grande sœur" du projet Kénéya.`;
    }

    const openRouterMessages: OpenRouterChatMessage[] = [
      { role: 'system', content: systemPrompt },
      ...messages.map((m) => {
        const role: 'user' | 'assistant' = m.role === 'user' ? 'user' : 'assistant';
        return {
          role,
          content: buildMessageContent(m),
        };
      }),
    ];

    const reply = await openRouterChat(openRouterMessages, MODELS.CHAT);

    return NextResponse.json({ reply });
  } catch (error: unknown) {
    console.error('OpenRouter API Error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Erreur inconnue';
    return NextResponse.json(
      { error: `Désolée, une erreur est survenue dans le moteur AI : ${errorMessage}` },
      { status: 500 }
    );
  }
}