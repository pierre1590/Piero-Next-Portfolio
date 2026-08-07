/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  createUIMessageStream,
  createUIMessageStreamResponse,
} from 'ai';

import { projects } from '@/data/projects';
import { hardSkills, softSkills } from '@/data/skills';

export const maxDuration = 30;

function getLastUserText(messages: any[]) {
  const lastUserMessage = [...messages].reverse().find((m) => m?.role === 'user');

  if (!lastUserMessage?.parts || !Array.isArray(lastUserMessage.parts)) {
    return '';
  }

  return lastUserMessage.parts
    .filter((part: any) => part?.type === 'text')
    .map((part: any) => part.text)
    .join(' ')
    .trim();
}

function buildLocalReply(userText: string) {
  const text = userText.toLowerCase();

  if (text.includes('chi è piero') || text.includes('presentati')) {
    return `Piero Sabino è uno sviluppatore web e mobile con esperienza in React.js, Next.js, Node.js e React Native. Nel suo portfolio presenta progetti orientati sia al frontend sia ad applicazioni full-stack e mobile.`;
  }

  if (text.includes('progetti') || text.includes('project')) {
    const topProjects = projects
      .slice(0, 5)
      .map((project) => `- ${project.title}: ${project.description}`)
      .join('\n');

    return `Ecco alcuni progetti principali di Piero Sabino:\n\n${topProjects}\n\nSe vuoi, puoi anche chiedermi un progetto specifico come OroRosso, E-commerce oppure Office Planner.`;
  }

  if (
    text.includes('oro rosso') ||
    text.includes('ororosso') ||
    text.includes('cilieg')
  ) {
    const project = projects.find((p) => p.title.toLowerCase() === 'ororosso');

    if (!project) {
      return `Non trovo il progetto OroRosso nei dati locali del portfolio.`;
    }

    return `${project.title} è un progetto pensato per trasformare la raccolta delle ciliegie in un’attività più organizzata e profittevole, tracciando aziende, località, clienti e guadagni. È sviluppato con React Native.`;
  }

  if (
    text.includes('tecnologie') ||
    text.includes('stack') ||
    text.includes('skill') ||
    text.includes('competenze')
  ) {
    const hard = hardSkills.map((skill) => skill.name).join(', ');
    const soft = softSkills.join(', ');

    return `Le principali hard skills di Piero Sabino sono: ${hard}.\n\nTra le soft skills presenti nel portfolio ci sono: ${soft}.`;
  }

  if (
    text.includes('contatti') ||
    text.includes('contattarlo') ||
    text.includes('contact') ||
    text.includes('email')
  ) {
    return `Puoi contattare Piero Sabino al numero +39 339 59 97 631 oppure via email a piero.sa@icloud.com.`;
  }

  if (
    text.includes('mobile') ||
    text.includes('react native') ||
    text.includes('app')
  ) {
    const mobileProjects = projects
      .filter((project) =>
        project.description.toLowerCase().includes('react native')
      )
      .map((project) => `- ${project.title}`)
      .join('\n');

    return `Nel portfolio ci sono diversi progetti mobile sviluppati con React Native:\n\n${mobileProjects}`;
  }

  return `Ciao! Sono Pierobot. Posso aiutarti a scoprire i progetti, le tecnologie e le competenze di Piero Sabino usando i dati locali del portfolio. Prova a chiedermi, ad esempio: "Mostrami i progetti principali", "Quali tecnologie usa?" oppure "Parlami di OroRosso".`;
}

export async function POST(req: Request) {
  const body = await req.json();
  const messages = Array.isArray(body?.messages) ? body.messages : [];
  const userText = getLastUserText(messages);
  const reply = buildLocalReply(userText);

  const stream = createUIMessageStream({
    execute: async ({ writer }) => {
      writer.write({
        type: 'text-start',
        id: 'local-reply',
      });

      writer.write({
        type: 'text-delta',
        id: 'local-reply',
        delta: reply,
      });

      writer.write({
        type: 'text-end',
        id: 'local-reply',
      });
    },
  });

  return createUIMessageStreamResponse({ stream });
}