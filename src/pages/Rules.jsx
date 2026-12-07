import { ArrowLeft, BookOpen, CheckCircle2 } from 'lucide-react';
import { CHARACTERS, CHARACTER_ORDER } from '../utils/characterDistribution.js';
import CharacterCard from '../components/CharacterCard.jsx';

const GAME_RULES = [
  'Play with 2 or more friends (2 friends add 2 Computer players; 3 friends add 1 Computer player to form 4 players), or play solo vs Computer.',
  '4-player games include Raja, Manthri, Police, and Kallan; 5-player games add Rani; 6+ player games add Badan for all extra players.',
  'Characters are randomly shuffled and distributed at the start of every round.',
  'Players privately view their own character card one by one without showing anyone else.',
  'Once everyone has viewed their card, the Police reveals themselves and must identify the Kallan.',
  'All characters are revealed immediately after the Police confirms their suspect guess.',
  'If the Police guesses correctly, Police earns 100 points and Kallan gets 0. If the Police guesses wrong, the Police’s 100 points go to the Kallan!',
  'Players can keep playing for unlimited rounds and end the game whenever they are ready.',
];

export default function Rules({ onBack }) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-amber-300">
            <BookOpen className="w-3.5 h-3.5" />
            Official Guide
          </span>
          <h1 className="mt-1 font-display text-2xl sm:text-4xl font-extrabold text-amber-50">
            Game Rules &amp; Scoring
          </h1>
          <p className="font-malayalam text-sm text-amber-200/80">
            കള്ളനും പോലീസും — നിയമങ്ങൾ
          </p>
        </div>

        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/90 px-4 py-2.5 text-sm font-bold text-slate-100 hover:border-amber-400/50 hover:bg-slate-800 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>
      </div>

      {/* Six Characters Showcase */}
      <section>
        <h2 className="mb-4 font-display text-xl font-bold text-amber-200">
          The Six Characters &amp; Fixed Points
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CHARACTER_ORDER.map((charId) => (
            <CharacterCard
              key={charId}
              characterId={charId}
              badgeText={
                charId === 'BADAN'
                  ? '6+ Players'
                  : charId === 'RANI'
                  ? '5+ Players'
                  : '1 Per Round'
              }
            />
          ))}
        </div>
      </section>

      {/* Step-by-step Rules */}
      <section className="mt-10 rounded-3xl border border-amber-500/25 bg-slate-900/80 p-6 sm:p-8 shadow-2xl">
        <h2 className="font-display text-xl sm:text-2xl font-bold text-amber-200 mb-5">
          How to Play
        </h2>

        <ol className="space-y-3.5">
          {GAME_RULES.map((rule, index) => (
            <li
              key={index}
              className="flex items-start gap-3.5 rounded-2xl border border-slate-800 bg-slate-950/60 p-3.5 sm:p-4"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-400/15 border border-amber-400/35 font-display text-xs font-black text-amber-300">
                {index + 1}
              </span>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                {rule}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-emerald-500/30 bg-emerald-950/30 p-4 text-xs sm:text-sm text-emerald-200">
          <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-400 mt-0.5" />
          <p>
            <strong>Scoring Note:</strong> Every round awards Raja {CHARACTERS.RAJA.points}, Rani {CHARACTERS.RANI.points}, Manthri {CHARACTERS.MANTHRI.points}, and Badan {CHARACTERS.BADAN.points} points. If the Police catches the Kallan, Police earns {CHARACTERS.POLICE.points} and Kallan gets {CHARACTERS.KALLAN.points}; if the Police guesses wrong, the Police&apos;s {CHARACTERS.POLICE.points} points go to the Kallan!
          </p>
        </div>
      </section>
    </div>
  );
}
