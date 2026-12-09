// Flagship platforms (Founder Directives 005/006). Status must stay honest:
// nothing here is presented as finished until it runs, is tested and is public.
export type Platform = {
  slug: string; n: string; name: string; track: string; status: 'In development' | 'Planned';
  summary: string; why: string;
  components: { name: string; state: string; text: string; href?: string }[];
  related: { label: string; href: string }[];
};

export const platforms: Platform[] = [
  {
    slug: 'engineering-intelligence-ai', n: 'P-01', name: 'Engineering Intelligence AI',
    track: 'Engineering intelligence and AEC technology', status: 'In development',
    summary: 'Software that checks reinforcement and BIM data the way a senior detailer would, and tests how well AI models read engineering documents.',
    why: 'Ten years of rebar detailing and BIM coordination taught me where drawing and model errors hide. This platform turns those checks into repeatable software.',
    components: [
      { name: 'RebarIQ', state: 'Working prototype · internal milestone, not public', text: 'AI-assisted QA prototype for reinforcement data in IFC models and bar schedules, with a human review step. Tested on synthetic data only; no real-world accuracy is claimed. A case study will be published after review.' },
      { name: 'Bar bending schedule validator', state: 'Working prototype · public, tested', text: 'Rule-based validation of bar bending schedules, part of the human data management lab.', href: '/work/human-data-lab/' },
      { name: 'Unit-aware numeric answer checker', state: 'Working prototype · public, tested', text: 'Compares a reported engineering quantity against a reference after unit conversion.', href: '/work/ai-evaluation-toolkit/' },
    ],
    related: [
      { label: 'Eurocode 2 rebar detailing', href: '/work/german-rebar-detailing/' },
      { label: 'Semiconductor fab BIM coordination', href: '/work/semiconductor-fab-bim/' },
    ],
  },
  {
    slug: 'human-data-command-center', n: 'P-02', name: 'Human Data Command Center',
    track: 'AI evaluation and human data operations', status: 'Planned',
    summary: 'One place to run evaluation data work: annotator agreement, response scoring, review queues and regression gates, with quality reported the way an operations lead needs it.',
    why: 'My daily work as an AI Trainer is authoring and checking evaluation data. The platform joins the small tools I have already built into one workflow.',
    components: [
      { name: 'AI evaluation toolkit', state: 'Working prototype · public, tested', text: 'Twelve small tools: evidence spans, annotation agreement, pairwise preferences, review queue, regression gate.', href: '/work/ai-evaluation-toolkit/' },
      { name: 'Human data management lab', state: 'Working prototype · public, tested', text: 'Annotation quality control, LLM response scoring and multi-annotator agreement.', href: '/work/human-data-lab/' },
      { name: 'Integrated platform', state: 'Planned · not started', text: 'Shared data model, dashboard and reporting across the tools above.' },
    ],
    related: [{ label: 'EU AI Act fairness audit', href: '/work/fairness-audit/' }],
  },
  {
    slug: 'technical-program-command-center', n: 'P-03', name: 'Technical Program Command Center',
    track: 'Technical operations and programme management', status: 'Planned',
    summary: 'Planning and tracking for technical delivery: work packages, dependencies, quality gates and status reporting across distributed teams.',
    why: 'I planned and tracked drawing packages on a semiconductor fab and ran a CAD team of 8–10 across deadlines and client checks. This platform is where that practice becomes a tool.',
    components: [
      { name: 'Platform', state: 'Planned · not started', text: 'No code yet. Scope and first milestone will be published here when work begins.' },
    ],
    related: [
      { label: 'Team lead and client pilot', href: '/work/soficad-pilot/' },
      { label: 'Semiconductor fab BIM coordination', href: '/work/semiconductor-fab-bim/' },
    ],
  },
];
