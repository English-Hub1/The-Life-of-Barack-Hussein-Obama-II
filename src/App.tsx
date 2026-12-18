/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BookOpen, Headphones, Layers, FileText } from 'lucide-react';

const AUDIOBOOK_PARTS = [
  {
    part: 1,
    title: 'The Life of Barack Hussein Obama II Audiobook-part 1',
    words: '12,950',
    chapters: 'Prologue, Part I (Chapters 1–3), Part II (Chapter 4)',
    image: '/src/assets/images/audiobook_part_1_1797524695302.jpg',
  },
  {
    part: 2,
    title: 'The Life of Barack Hussein Obama II Audiobook-part 2',
    words: '13,990',
    chapters: 'Chapters 5–6, Part III (Chapters 7–9)',
    image: '/src/assets/images/audiobook_part_2_1797524694692.jpg',
  },
  {
    part: 3,
    title: 'The Life of Barack Hussein Obama II Audiobook-part 3',
    words: '13,078',
    chapters: 'Part IV (Chapters 10–12), Part V (Chapters 13–14)',
    image: '/src/assets/images/audiobook_part_3_1797524695943.jpg',
  },
  {
    part: 4,
    title: 'The Life of Barack Hussein Obama II Audiobook-part 4',
    words: '12,284',
    chapters: 'Chapter 15, Part VI (Chapters 16–20), Part VII (Chapters 21–23), Epilogue',
    image: '/src/assets/images/audiobook_part_4_1797524695513.jpg',
  },
];

const PARTS_INDEX = [
  { part: 'Prologue', title: 'A Bridge Across Continents', chapters: 'Opening Essay' },
  { part: 'Part I', title: 'Origins Across Three Worlds', chapters: 'Chapters 1–3' },
  { part: 'Part II', title: 'The Ascent to History', chapters: 'Chapters 4–6' },
  { part: 'Part III', title: 'Family, Formation, and the Post-Presidency', chapters: 'Chapters 7–9' },
  { part: 'Part IV', title: 'Voice, Health Care, and the World', chapters: 'Chapters 10–12' },
  { part: 'Part V', title: 'Roots, Strategy, and Spirit', chapters: 'Chapters 13–15' },
  { part: 'Part VI', title: 'Pillars of a Presidency', chapters: 'Chapters 16–20' },
  { part: 'Part VII', title: 'The Global Mirror & Living History', chapters: 'Chapters 21–23 & Epilogue' },
];

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <main className="mx-auto max-w-6xl px-6 py-12">
        <section className="grid gap-10 lg:grid-cols-[340px_1fr] lg:items-center">
          <div className="overflow-hidden rounded-xl border border-amber-500/30 bg-slate-900 shadow-2xl">
            <img
              src="/src/assets/images/marketing_cover_1797524692226.jpg"
              alt="Marketing cover for The Life of Barack Hussein Obama II by Walusimbi Leon"
              referrerPolicy="no-referrer"
              className="h-auto w-full object-cover"
            />
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-400">
                Expanded Edition · Biography
              </p>
              <h1 className="font-serif text-4xl font-bold tracking-tight text-white sm:text-5xl">
                The Life of Barack Hussein Obama II
              </h1>
              <p className="text-lg text-slate-300">By Walusimbi Leon</p>
            </div>

            <p className="max-w-2xl leading-relaxed text-slate-300">
              A sweeping, accessible biography tracing the forty-fourth President of the United
              States from Kenya, Kansas, Hawaii, and Indonesia to Chicago, the Oval Office, and
              beyond—expanded to seven parts, twenty-three chapters, prologue, and epilogue.
            </p>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-4">
                <BookOpen className="mb-2 h-5 w-5 text-amber-400" />
                <div className="text-2xl font-bold text-white">53,035</div>
                <div className="text-xs text-slate-400">Manuscript Words</div>
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-4">
                <Layers className="mb-2 h-5 w-5 text-amber-400" />
                <div className="text-2xl font-bold text-white">7 Parts</div>
                <div className="text-xs text-slate-400">23 Chapters + Epilogue</div>
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-4">
                <Headphones className="mb-2 h-5 w-5 text-amber-400" />
                <div className="text-2xl font-bold text-white">af_nicole</div>
                <div className="text-xs text-slate-400">Kokoro Voice · 0.85x</div>
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-4">
                <FileText className="mb-2 h-5 w-5 text-amber-400" />
                <div className="text-2xl font-bold text-white">4 Parts</div>
                <div className="text-xs text-slate-400">128k MP3 + Captions</div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-16 space-y-6">
          <h2 className="font-serif text-2xl font-semibold text-white">
            Book Structure &amp; Expanded Parts
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PARTS_INDEX.map((item) => (
              <div
                key={item.part}
                className="rounded-lg border border-slate-800 bg-slate-900/60 p-4"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                  {item.part}
                </div>
                <div className="mt-1 font-medium text-white">{item.title}</div>
                <div className="mt-1 text-xs text-slate-400">{item.chapters}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 space-y-6">
          <h2 className="font-serif text-2xl font-semibold text-white">
            YouTube Audiobook Covers &amp; Scripts
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {AUDIOBOOK_PARTS.map((item) => (
              <article
                key={item.part}
                className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900/70"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="aspect-video w-full object-cover"
                />
                <div className="space-y-1 p-5">
                  <div className="flex items-center justify-between text-xs text-amber-400">
                    <span>Part {item.part}</span>
                    <span>{item.words} spoken words</span>
                  </div>
                  <h3 className="font-semibold text-white">{item.title}</h3>
                  <p className="text-sm text-slate-400">{item.chapters}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
