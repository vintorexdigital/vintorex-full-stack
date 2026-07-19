import { SCORE_WEIGHTS, LEAD_SOURCES } from '../config/constants.js';

// Pure, deterministic scoring function. Range 0-100.
export function calculateLeadScore(input) {
  let score = SCORE_WEIGHTS.base;

  if (input.phone) score += SCORE_WEIGHTS.hasPhone;
  if (input.company) score += SCORE_WEIGHTS.hasCompany;

  if (input.budgetRange === 'high') score += SCORE_WEIGHTS.budgetHigh;
  else if (input.budgetRange === 'medium') score += SCORE_WEIGHTS.budgetMedium;

  const src = LEAD_SOURCES.includes(input.source) ? input.source : 'website';
  score += SCORE_WEIGHTS.sourceQuality[src] ?? 10;

  // bonus for rich message / notes
  if (input.message && input.message.length > 40) score += 5;

  return Math.min(100, Math.round(score));
}

// Round-robin assignment among active sales reps.
// `reps` is an ordered list of user ids; `lastAssignedIndex` is the index used last.
export function pickAssignee(reps, lastAssignedIndex = -1) {
  if (!reps || reps.length === 0) return null;
  const next = (lastAssignedIndex + 1) % reps.length;
  return { assignee: reps[next], nextIndex: next };
}
