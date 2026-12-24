import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { RotateCcw, Save, Star, X } from 'lucide-react';
import { useVocab } from '../context/VocabContext';
import { VocabWord } from '../types';

interface WordFormModalProps {
  isOpen: boolean;
  editingWord?: VocabWord | null;
  defaultGroup?: number;
  onClose: () => void;
}

export const WordFormModal: React.FC<WordFormModalProps> = ({
  isOpen,
  editingWord,
  defaultGroup = 1,
  onClose,
}) => {
  const { addWord, updateWord, restoreWordOriginal, showNotice } = useVocab();

  const [w, setW] = useState('');
  const [p, setP] = useState('Noun');
  const [s, setS] = useState('');
  const [m, setM] = useState('');
  const [x, setX] = useState('');
  const [sy, setSy] = useState('');
  const [an, setAn] = useState('');
  const [r, setR] = useState('');
  const [d, setD] = useState(defaultGroup);
  const [k, setK] = useState<number>(1);
  const [phonetic, setPhonetic] = useState('');
  const [confusableNote, setConfusableNote] = useState('');
  const [examSource, setExamSource] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    if (editingWord) {
      setW(editingWord.w);
      setP(editingWord.p);
      setS(editingWord.s);
      setM(editingWord.m);
      setX(editingWord.x);
      setSy(editingWord.sy.join(', '));
      setAn(editingWord.an.join(', '));
      setR(editingWord.r);
      setD(editingWord.d);
      setK(editingWord.k ?? 0);
      setPhonetic(editingWord.phonetic || '');
      setConfusableNote(editingWord.confusableNote || '');
      setExamSource(editingWord.examSource || '');
    } else {
      setW('');
      setP('Adjective');
      setS('');
      setM('');
      setX('');
      setSy('');
      setAn('');
      setR('');
      setD(defaultGroup);
      setK(1);
      setPhonetic('');
      setConfusableNote('');
      setExamSource('');
    }
  }, [isOpen, editingWord, defaultGroup]);

  if (!isOpen || typeof document === 'undefined') return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanWord = w.trim();
    const cleanDef = m.trim();
    if (!cleanWord || !cleanDef) {
      await showNotice('Missing Fields', 'Please enter both the English word and its definition.');
      return;
    }

    const parsedSy = sy
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
    const parsedAn = an
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
    const cleanShort = s.trim() || cleanDef.split(/[.;/]/)[0].trim();

    if (editingWord) {
      updateWord(editingWord.id, {
        w: cleanWord,
        p: p.trim() || 'Noun',
        s: cleanShort,
        m: cleanDef,
        x: x.trim() || `Example sentence using ${cleanWord}.`,
        sy: parsedSy,
        an: parsedAn,
        r: r.trim(),
        k,
        d: Math.max(1, Number(d) || 1),
        phonetic: phonetic.trim() || undefined,
        confusableNote: confusableNote.trim() || undefined,
        examSource: examSource.trim() || editingWord.examSource,
      });
    } else {
      addWord({
        w: cleanWord,
        p: p.trim() || 'Noun',
        s: cleanShort,
        m: cleanDef,
        x: x.trim() || `Example sentence using ${cleanWord}.`,
        sy: parsedSy,
        an: parsedAn,
        r: r.trim(),
        k,
        d: Math.max(1, Number(d) || 1),
        phonetic: phonetic.trim() || undefined,
        confusableNote: confusableNote.trim() || undefined,
        examSource: examSource.trim() || 'Personal Addition',
      });
    }
    onClose();
  };

  return createPortal(
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4 overflow-y-auto overscroll-contain">
      <div className="w-full max-w-xl rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl my-6 overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              {editingWord ? `Edit Word: ${editingWord.w}` : 'Add Vocabulary Word'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              English-only entry · Original entries are preserved and restorable
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4 max-h-[75vh] overflow-y-auto">
          {editingWord?.originalSnapshot && (
            <div className="flex items-center justify-between gap-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 px-3.5 py-2.5 text-xs text-amber-800 dark:text-amber-300">
              <span>Original record preserved (#{editingWord.originalSnapshot.n}).</span>
              <button
                type="button"
                onClick={() => {
                  restoreWordOriginal(editingWord.id);
                  onClose();
                }}
                className="inline-flex items-center gap-1 font-semibold underline hover:no-underline whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Restore Original</span>
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                English Word *
              </label>
              <input
                type="text"
                required
                value={w}
                onChange={(e) => setW(e.target.value)}
                placeholder="e.g., perspicacious"
                className="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Group #
              </label>
              <input
                type="number"
                min={1}
                max={999}
                value={d}
                onChange={(e) => setD(Number(e.target.value))}
                className="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Part of Speech
              </label>
              <input
                type="text"
                value={p}
                onChange={(e) => setP(e.target.value)}
                placeholder="Noun / Verb / Adjective"
                className="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Phonetic Pronunciation (Optional)
              </label>
              <input
                type="text"
                value={phonetic}
                onChange={(e) => setPhonetic(e.target.value)}
                placeholder="e.g., /ˌpɜːspɪˈkeɪʃəs/"
                className="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm font-mono text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              English Definition *
            </label>
            <textarea
              required
              rows={2}
              value={m}
              onChange={(e) => setM(e.target.value)}
              placeholder="Clear English dictionary definition..."
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Short Summary Meaning
            </label>
            <input
              type="text"
              value={s}
              onChange={(e) => setS(e.target.value)}
              placeholder="Brief 3–6 word summary (auto-filled if blank)"
              className="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Example Sentence
            </label>
            <textarea
              rows={2}
              value={x}
              onChange={(e) => setX(e.target.value)}
              placeholder="Write a clear English sentence showing usage..."
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Synonyms (comma-separated)
              </label>
              <input
                type="text"
                value={sy}
                onChange={(e) => setSy(e.target.value)}
                placeholder="astute, discerning, keen"
                className="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Antonyms (comma-separated)
              </label>
              <input
                type="text"
                value={an}
                onChange={(e) => setAn(e.target.value)}
                placeholder="obtuse, unobservant"
                className="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Root / Etymology (Optional)
              </label>
              <input
                type="text"
                value={r}
                onChange={(e) => setR(e.target.value)}
                placeholder="Latin perspicere = to look through"
                className="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Do Not Confuse Note (Optional)
              </label>
              <input
                type="text"
                value={confusableNote}
                onChange={(e) => setConfusableNote(e.target.value)}
                placeholder="Compare with a similar-looking word"
                className="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Exam / Book Source (Optional)
            </label>
            <input
              type="text"
              value={examSource}
              onChange={(e) => setExamSource(e.target.value)}
              placeholder="e.g., Aimers list, GRE 333, Word Smart, Job Vocab 1 & 2, BCS 38th"
              className="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <label className="flex items-center gap-2.5 cursor-pointer select-none rounded-xl border border-amber-200/80 dark:border-amber-900/70 bg-amber-50/50 dark:bg-amber-950/30 px-3.5 py-2.5">
            <input
              type="checkbox"
              checked={k === 1}
              onChange={(e) => setK(e.target.checked ? 1 : 0)}
              className="h-4 w-4 accent-amber-500 rounded"
            />
            <Star className={`w-4 h-4 ${k === 1 ? 'fill-amber-400 text-amber-500' : 'text-slate-400'}`} />
            <span className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200">
              Mark as Key Word (High-priority exam word)
            </span>
          </label>

          <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="min-h-[44px] inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-sm font-semibold text-white transition"
            >
              <Save className="w-4 h-4" />
              <span>{editingWord ? 'Save Changes' : 'Add Word'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
};
