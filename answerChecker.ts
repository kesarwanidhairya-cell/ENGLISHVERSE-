export interface AnswerCheckRequest {
  studentAnswer: string;
  questionPrompt: string;
  expectedKeywords: string[];
  modelAnswer: string;
  mode: 'short-3m' | 'long-6m' | 'formal-letter' | 'analytical-paragraph';
  requiredFormatElements?: string[];
}

export interface AnswerCheckResult {
  unofficialScore: number;
  maxScore: number;
  wordCount: number;
  targetRangeLabel: string;
  matchedKeywords: string[];
  missingKeywords: string[];
  contentFeedback: string;
  grammarFeedback: string[];
  relevanceFeedback: string;
  structureFeedback: string;
  modelAnswer: string;
}

export function evaluateStudentAnswer(req: AnswerCheckRequest): AnswerCheckResult {
  const raw = req.studentAnswer.trim();
  const words = raw ? raw.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;
  const lower = raw.toLowerCase();

  const maxScore =
    req.mode === 'short-3m' ? 3 : req.mode === 'long-6m' ? 6 : 5;

  const targetRange =
    req.mode === 'short-3m'
      ? { min: 35, max: 60, label: '40–50 words (3 Marks)' }
      : { min: 90, max: 135, label: '100–120 words (' + maxScore + ' Marks)' };

  // 1. Keyword / Content Coverage
  const matchedKeywords = req.expectedKeywords.filter((kw) =>
    lower.includes(kw.toLowerCase())
  );
  const missingKeywords = req.expectedKeywords.filter(
    (kw) => !lower.includes(kw.toLowerCase())
  );
  const keywordRatio =
    req.expectedKeywords.length > 0
      ? matchedKeywords.length / req.expectedKeywords.length
      : wordCount >= targetRange.min
        ? 0.8
        : 0.4;

  // 2. Grammar & Mechanics Heuristic Checks
  const grammarFeedback: string[] = [];
  if (raw.length > 0 && raw[0] !== raw[0].toUpperCase()) {
    grammarFeedback.push('Begin your response with a capital letter.');
  }
  if (raw.length > 0 && !/[.!?]$/.test(raw)) {
    grammarFeedback.push('End your final sentence with proper punctuation (period or closing sign-off).');
  }
  if (/\bi\b/.test(raw)) {
    grammarFeedback.push('Capitalize the personal pronoun "I" wherever used.');
  }
  if (/respected\s+(sir|madam)/i.test(raw)) {
    grammarFeedback.push('In modern CBSE formal letters, prefer "Sir/Madam" instead of "Respected Sir/Madam".');
  }
  if (/\bdid\s+\w+ed\b/i.test(raw)) {
    grammarFeedback.push('Check verb tense after "did"—always use base verb V1 (e.g., "did not go", not "did not went").');
  }
  if (/\s{2,}/.test(raw)) {
    grammarFeedback.push('Remove extra double spaces between words for neat presentation.');
  }
  if (grammarFeedback.length === 0) {
    grammarFeedback.push('Sentence mechanics, capitalization, and basic punctuation look clean and readable.');
  }

  // 3. Structure & Format Feedback
  let structureScoreRatio = 1;
  let structureFeedback = '';

  if (req.mode === 'formal-letter') {
    const required = req.requiredFormatElements || ['subject', 'sir', 'yours'];
    const foundParts = required.filter((item) => lower.includes(item.toLowerCase()));
    structureScoreRatio = required.length ? foundParts.length / required.length : 1;
    const missingParts = required.filter((item) => !lower.includes(item.toLowerCase()));
    if (missingParts.length === 0) {
      structureFeedback =
        'All essential CBSE letter elements (addresses, subject, salutation, body, and sign-off) appear present. Keep paragraphs crisp (Intro, Cause/Impact, Solution).';
    } else {
      structureFeedback = `Missing or unclear formal letter cues: ${missingParts.join(', ')}. Ensure Sender Address, Date, Receiver Address, Subject, Sir/Madam, and Yours sincerely appear in left-aligned order.`;
    }
  } else if (req.mode === 'analytical-paragraph') {
    const lineBreaks = raw.split(/\n\s*\n/).filter(Boolean).length;
    if (lineBreaks > 1) {
      structureScoreRatio = 0.7;
      structureFeedback =
        'An Analytical Paragraph must be written as ONE single cohesive paragraph—merge separate blocks with linking transitions ("In contrast", "Overall").';
    } else {
      structureScoreRatio = 1;
      structureFeedback =
        'Single-paragraph structure maintained well. Ensure an opening overview sentence, data comparisons in the middle, and a 1-line concluding trend.';
    }
  } else {
    const sentences = raw.split(/[.!?]+/).filter((s) => s.trim().length > 4);
    if (sentences.length < 2) {
      structureScoreRatio = 0.65;
      structureFeedback =
        'Develop at least 2–3 distinct sentences: direct answer first, textual proof second, and a brief concluding takeaway.';
    } else {
      structureScoreRatio = 1;
      structureFeedback =
        'Clear multi-sentence progression. For maximum CBSE marks, state the direct answer in Line 1 and support it with character/incident names.';
    }
  }

  // 4. Word Limit & Relevance
  let lengthScoreRatio = 1;
  let lengthNote = '';
  if (wordCount < targetRange.min) {
    lengthScoreRatio = Math.max(0.3, wordCount / targetRange.min);
    lengthNote = `Your response is brief (${wordCount} words vs target ${targetRange.label}). Add specific textual evidence or examples.`;
  } else if (wordCount > targetRange.max) {
    lengthScoreRatio = 0.85;
    lengthNote = `Your response is slightly long (${wordCount} words vs target ${targetRange.label}). Trim repetition to stay crisp in the board exam.`;
  } else {
    lengthNote = `Ideal word length (${wordCount} words, right within ${targetRange.label}).`;
  }

  const promptWords = req.questionPrompt
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .split(/\s+/)
    .filter((w) => w.length > 4);
  const relevantHits = promptWords.filter((pw) => lower.includes(pw));
  const relevanceRatio =
    promptWords.length > 0 ? Math.min(1, relevantHits.length / Math.min(4, promptWords.length) + 0.35) : 0.7;

  const relevanceFeedback =
    relevantHits.length >= 2
      ? `Directly addresses the core prompt terms (${relevantHits.slice(0, 4).join(', ')}).`
      : 'Connect your opening sentence more explicitly to the exact key terms asked in the question.';

  const contentFeedback =
    matchedKeywords.length === req.expectedKeywords.length && req.expectedKeywords.length > 0
      ? `Strong conceptual coverage! You included all key CBSE marking points (${matchedKeywords.join(', ')}). ${lengthNote}`
      : `Covered ${matchedKeywords.length} of ${req.expectedKeywords.length} core rubric points${
          matchedKeywords.length ? ` (${matchedKeywords.join(', ')})` : ''
        }. ${
          missingKeywords.length
            ? `Try weaving in: ${missingKeywords.slice(0, 5).join(', ')}. `
            : ''
        }${lengthNote}`;

  // Calculate Unofficial Practice Score
  const weighted =
    keywordRatio * 0.45 +
    structureScoreRatio * 0.25 +
    lengthScoreRatio * 0.15 +
    relevanceRatio * 0.15;

  const rawScore = wordCount < 8 ? 0 : Math.min(maxScore, Math.max(1, Math.round(weighted * maxScore * 2) / 2));

  return {
    unofficialScore: rawScore,
    maxScore,
    wordCount,
    targetRangeLabel: targetRange.label,
    matchedKeywords,
    missingKeywords,
    contentFeedback,
    grammarFeedback,
    relevanceFeedback,
    structureFeedback,
    modelAnswer: req.modelAnswer
  };
}
