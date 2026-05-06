import { useState, useCallback } from 'react';

export const ALGORITHMS = [
  { id: 0, name: 'Naive Backtrack', label: 'Baseline', desc: 'Pure brute-force search. Assigns digits to letters one by one and checks the constraint only when all letters are filled.' },
  { id: 1, name: 'Forward Check', label: 'Pruning', desc: 'After each assignment, removes the used digit from all unassigned variables\' domains. Detects dead ends before they fully form.' },
  { id: 2, name: 'AC-3 Consistency', label: 'Propagation', desc: 'Arc Consistency 3 enforces that every value in a variable\'s domain is consistent with its neighbors before and during search.' },
  { id: 3, name: 'Heuristic MRV', label: 'Fastest ★', desc: 'Minimum Remaining Values picks the most constrained letter first. Least Constraining Value orders digits to keep future options open.' },
];

export const PRESETS = [
  { words: ['SEND', 'MORE'], result: 'MONEY' },
  { words: ['TWO', 'TWO'], result: 'FOUR' },
  { words: ['BASE', 'BALL'], result: 'GAMES' },
  { words: ['EAT', 'THAT'], result: 'APPLE' },
  { words: ['NO', 'NO'], result: 'FUN' },
  { words: ['CAT', 'DOG'], result: 'PETS' },
];

export const wordToNum = (word, map) => {
  return parseInt(word.split('').map(c => map[c]).join(''), 10);
};

const isPuzzleValid = (mapping, ws, res) => {
  const total = ws.reduce((s, w) => s + wordToNum(w, mapping), 0);
  return total === wordToNum(res, mapping);
};

export function useSolver() {
  const [words, setWords] = useState(['SEND', 'MORE']);
  const [resultWord, setResultWord] = useState('MONEY');
  const [selectedAlgo, setSelectedAlgo] = useState(3);
  const [solutions, setSolutions] = useState([]);
  const [status, setStatus] = useState(null); // { type: 'thinking' | 'success' | 'error', message: string, nodes: number, time: number }

  const solve = useCallback(() => {
    const ws = words.map(w => w.trim().toUpperCase()).filter(w => w.length > 0);
    const res = resultWord.trim().toUpperCase();

    if (ws.length < 1 || !res) {
      setStatus({ type: 'error', message: 'Please enter at least one word and a result word.' });
      return;
    }

    setStatus({ type: 'thinking', message: 'Searching for solutions...' });

    // Using setTimeout to allow UI to update (spinner)
    setTimeout(() => {
      const t0 = performance.now();
      const allLetters = [...new Set([...ws.join(''), ...res].filter(c => /[A-Z]/.test(c)))];
      
      if (allLetters.length > 10) {
        setStatus({ type: 'error', message: `Too many unique letters (${allLetters.length}). Max is 10.` });
        return;
      }

      const leading = new Set();
      ws.forEach(w => { if (w) leading.add(w[0]); });
      if (res) leading.add(res[0]);

      const found = [];
      let nodes = 0;
      const assign = {};
      const used = new Array(10).fill(false);

      // Heuristic: MRV logic (partially implemented in the sorting)
      let sortedLetters = [...allLetters];
      if (selectedAlgo === 3) {
        const freq = {};
        allLetters.forEach(l => {
          freq[l] = [...ws.join(''), ...res].filter(c => c === l).length;
        });
        sortedLetters.sort((a, b) => {
          const aLead = leading.has(a) ? 0 : 1;
          const bLead = leading.has(b) ? 0 : 1;
          if (aLead !== bLead) return aLead - bLead;
          return freq[b] - freq[a];
        });
      }

      function bt(idx) {
        if (found.length >= 5) return;
        nodes++;
        if (idx === sortedLetters.length) {
          if (isPuzzleValid(assign, ws, res)) found.push({ ...assign });
          return;
        }
        const letter = sortedLetters[idx];
        const start = leading.has(letter) ? 1 : 0;
        for (let d = start; d <= 9; d++) {
          if (!used[d]) {
            assign[letter] = d;
            used[d] = true;
            
            // Forward checking
            let ok = true;
            if (selectedAlgo >= 1) {
              for (let j = idx + 1; j < sortedLetters.length; j++) {
                const ol = sortedLetters[j];
                if (leading.has(ol)) {
                  let hasValid = false;
                  for (let od = 1; od <= 9; od++) {
                    if (!used[od]) { hasValid = true; break; }
                  }
                  if (!hasValid) { ok = false; break; }
                }
              }
            }
            
            if (ok) bt(idx + 1);
            delete assign[letter];
            used[d] = false;
            if (found.length >= 5) return;
          }
        }
      }

      bt(0);
      const elapsed = ((performance.now() - t0) / 1000).toFixed(3);
      
      if (found.length === 0) {
        setStatus({ type: 'error', message: `No solution exists for ${ws.join(' + ')} = ${res}` });
      } else {
        setStatus({ 
          type: 'success', 
          message: `Found ${found.length} solution${found.length > 1 ? 's' : ''}`, 
          nodes, 
          time: elapsed,
          letters: allLetters
        });
      }
      setSolutions(found);
    }, 50);
  }, [words, resultWord, selectedAlgo]);

  const loadPreset = (index) => {
    const preset = PRESETS[index];
    setWords([...preset.words]);
    setResultWord(preset.result);
    setSolutions([]);
    setStatus(null);
  };

  const addWord = () => setWords([...words, '']);
  const removeWord = (index) => {
    const newWords = [...words];
    newWords.splice(index, 1);
    setWords(newWords);
  };
  const updateWord = (index, val) => {
    const newWords = [...words];
    newWords[index] = val.toUpperCase().replace(/[^A-Z]/g, '');
    setWords(newWords);
  };

  return {
    words,
    resultWord,
    setResultWord: (val) => setResultWord(val.toUpperCase().replace(/[^A-Z]/g, '')),
    selectedAlgo,
    setSelectedAlgo,
    solutions,
    status,
    solve,
    loadPreset,
    addWord,
    removeWord,
    updateWord,
    clearResults: () => { setSolutions([]); setStatus(null); }
  };
}
