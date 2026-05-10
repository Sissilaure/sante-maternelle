// import { NextRequest, NextResponse } from 'next/server';
// import { openRouterChat } from '../../lib/openrouter';

// export async function POST(req: NextRequest) {
//   try {
//     const body = await req.json();
//     const { history, journal, carnetData } = body;

//     const apiKey = process.env.OPENROUTER_API_KEY;
//     if (!apiKey) {
//       return NextResponse.json({ error: "OPENROUTER_API_KEY missing" }, { status: 500 });
//     }

//     const systemPrompt = `Tu es un expert en santé publique et maternité. Ton rôle est de synthétiser les données d'une patiente pour créer un Bilan de Santé clair, structuré et professionnel. Identifie les points positifs, les points d'attention et les prochaines étapes.`;

//     const userContent = `Analyse les données suivantes et génère un bilan structuré en Markdown :\n- Historique de chat : ${JSON.stringify(history)}\n- Journal des symptômes : ${JSON.stringify(journal)}\n- Données du carnet : ${JSON.stringify(carnetData)}\n\nLe bilan doit contenir :\n1. Résumé de l'état actuel.\n2. Indicateurs de risque (Vert/Orange/Rouge).\n3. Recommandations personnalisées (Nutrition, Examens, Repos).\n4. Questions à poser au médecin lors de la prochaine visite.`;

//     const report = await openRouterChat([
//       { role: 'system', content: systemPrompt },
//       { role: 'user', content: userContent },
//     ], 'gpt-4o-mini');

//     return NextResponse.json({ report });
//   } catch (error: unknown) {
//     console.error(error);
//     const errorMessage = error instanceof Error ? error.message : 'Analysis failed';
//     return NextResponse.json({ error: errorMessage }, { status: 500 });
//   }
// }




import { NextRequest, NextResponse } from 'next/server';
import { openRouterChat, MODELS } from '../../lib/openrouter';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { history, journal, carnetData } = body;

    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "OPENROUTER_API_KEY missing" }, { status: 500 });
    }

    const systemPrompt = `Tu es un expert en santé publique et maternité. Ton rôle est de synthétiser les données d'une patiente pour créer un Bilan de Santé clair, structuré et professionnel. Identifie les points positifs, les points d'attention et les prochaines étapes.`;

    const userContent = `Analyse les données suivantes et génère un bilan structuré en Markdown :\n- Historique de chat : ${JSON.stringify(history)}\n- Journal des symptômes : ${JSON.stringify(journal)}\n- Données du carnet : ${JSON.stringify(carnetData)}\n\nLe bilan doit contenir :\n1. Résumé de l'état actuel.\n2. Indicateurs de risque (Vert/Orange/Rouge).\n3. Recommandations personnalisées (Nutrition, Examens, Repos).\n4. Questions à poser au médecin lors de la prochaine visite.`;

    const report = await openRouterChat([
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userContent },
    ], MODELS.ANALYSIS);

    return NextResponse.json({ report });
  } catch (error: unknown) {
    console.error(error);
    const errorMessage = error instanceof Error ? error.message : 'Analysis failed';
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}