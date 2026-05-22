import React from 'react';

const slides = [
  {
    eyebrow: 'Opening',
    title: 'React Reconciliation with AI',
    subtitle:
      'How React decides what changed, why keys matter, and how AI-generated UI can stay predictable.',
    bullets: [
      'Reconciliation is React’s diffing process between render outputs.',
      'The goal is to update the DOM with the smallest practical set of changes.',
      'AI can help explain, review, and generate UI, but it must respect React’s rendering model.'
    ],
    prompt: 'Ask AI: “Explain this component’s render tree and where it may re-render unexpectedly.”'
  },
  {
    eyebrow: 'Mental model',
    title: 'Render creates a new UI description',
    subtitle:
      'Each render returns React elements: lightweight descriptions of what the UI should look like now.',
    bullets: [
      'React compares the previous element tree with the next element tree.',
      'Elements are immutable snapshots; React does not mutate the old tree.',
      'The reconciler decides which component instances can be reused.'
    ],
    prompt: 'AI use case: Convert component code into a tree diagram before optimizing it.'
  },
  {
    eyebrow: 'Core heuristic',
    title: 'Different type, different subtree',
    subtitle:
      'React uses practical assumptions so the diff is fast enough for real applications.',
    bullets: [
      'If an element type changes, React tears down the old subtree.',
      'If the type stays the same, React updates props and reconciles children.',
      'Component state is preserved only when React matches the same component at the same position.'
    ],
    prompt: 'AI review: “Will this change preserve state or remount the component?”'
  },
  {
    eyebrow: 'Lists',
    title: 'Keys tell React what stayed the same',
    subtitle:
      'Keys give React stable identity when siblings are inserted, removed, or reordered.',
    bullets: [
      'Use stable IDs from data whenever possible.',
      'Avoid array indexes for lists that can reorder, filter, insert, or delete items.',
      'Bad keys cause state to appear on the wrong item and can trigger extra DOM work.'
    ],
    prompt: 'AI guardrail: Ask for a key strategy whenever it generates a mapped list.'
  },
  {
    eyebrow: 'Performance',
    title: 'Reconciliation is not the same as rendering',
    subtitle:
      'A component may render without causing large DOM changes; the expensive part depends on what changed.',
    bullets: [
      'Render phase computes the next tree.',
      'Commit phase applies the chosen changes to the host environment.',
      'Memoization helps only when repeated renders are measurable and inputs are stable.'
    ],
    prompt: 'AI workflow: Pair profiler evidence with an AI summary before changing code.'
  },
  {
    eyebrow: 'AI generated UI',
    title: 'Prompt for identity, not just markup',
    subtitle:
      'AI can generate visually correct components that still reconcile poorly if identity is vague.',
    bullets: [
      'Ask for stable keys, explicit component boundaries, and predictable state placement.',
      'Prefer data-driven rendering over copied conditional markup.',
      'Have AI explain how state moves when items are sorted, filtered, or edited.'
    ],
    prompt:
      'Prompt pattern: “Generate this React list using stable IDs and explain how reconciliation behaves on reorder.”'
  },
  {
    eyebrow: 'Checklist',
    title: 'Reconciliation-ready React',
    subtitle:
      'Use this checklist when reviewing human-written or AI-generated components.',
    bullets: [
      'Are keys stable, unique among siblings, and derived from durable data?',
      'Is state stored at the component level that owns the interaction?',
      'Do conditional branches accidentally swap component types or positions?',
      'Did profiler data identify the real bottleneck?'
    ],
    prompt: 'Close: AI is a reviewer and explainer; React’s identity rules are still the source of truth.'
  }
];

const agendaItems = [
  'React’s reconciliation job',
  'Tree diffing heuristics',
  'Keys and state preservation',
  'Performance tradeoffs',
  'AI-assisted review patterns'
];

const ReactReconciliationPresentation = () => (
  <main className="presentation-shell">
    <section className="hero-slide" aria-labelledby="presentation-title">
      <p className="deck-kicker">Frontend systems mini-deck</p>
      <h1 id="presentation-title">React Reconciliation with AI</h1>
      <p className="hero-copy">
        A practical presentation for understanding how React updates UI and how AI can support
        safer component design, debugging, and review.
      </p>
      <div className="hero-grid" aria-label="Presentation agenda">
        {agendaItems.map((item, index) => (
          <span className="agenda-pill" key={item}>
            {index + 1}. {item}
          </span>
        ))}
      </div>
    </section>

    <section className="slide-track" aria-label="Presentation slides">
      {slides.map((slide, index) => (
        <article className="slide-card" key={slide.title}>
          <div className="slide-number" aria-label={`Slide ${index + 1}`}>
            {String(index + 1).padStart(2, '0')}
          </div>
          <p className="slide-eyebrow">{slide.eyebrow}</p>
          <h2>{slide.title}</h2>
          <p className="slide-subtitle">{slide.subtitle}</p>
          <ul>
            {slide.bullets.map(bullet => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
          <aside className="ai-prompt">
            <strong>AI angle:</strong> {slide.prompt}
          </aside>
        </article>
      ))}
    </section>
  </main>
);

export default ReactReconciliationPresentation;
