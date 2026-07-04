import { normalizeGoal, totalForDate } from "./water";
import { todayString, previousDayString, isValidDateString } from "./date";

// Streak = consecutive calendar days where totalMl >= dailyGoalMl.
//
// Current streak walks backward from today:
//  - If today has already reached the goal, it is counted and we keep going back.
//  - If today has NOT reached the goal yet, today is treated as "in progress"
//    (not a miss): we start counting from yesterday instead. This avoids
//    incorrectly increasing the streak when no water is logged today.
//  - Any earlier day that did not reach the goal breaks (resets) the streak.
export function computeCurrentStreak(entries, goalMl) {
  const goal = normalizeGoal(goalMl);
  const today = todayString();

  const reached = (date) => totalForDate(entries, date) >= goal;

  let cursor = today;
  let streak = 0;

  // Handle today specially: if not yet reached, step back without breaking.
  if (reached(today)) {
    streak += 1;
    cursor = previousDayString(today);
  } else {
    cursor = previousDayString(today);
  }

  // Walk backward through past days.
  let guard = 0;
  while (guard < 3650) {
    guard += 1;
    if (!isValidDateString(cursor)) break;
    if (reached(cursor)) {
      streak += 1;
      cursor = previousDayString(cursor);
    } else {
      break;
    }
  }

  return streak;
}

// Best streak = longest run of consecutive calendar days that reached the goal,
// across all recorded days.
export function computeBestStreak(entries, goalMl) {
  const goal = normalizeGoal(goalMl);
  const list = Array.isArray(entries) ? entries : [];

  // Collect the set of dates that reached the goal.
  const totals = {};
  list.forEach((item) => {
    if (isValidDateString(item?.date)) {
      totals[item.date] = (totals[item.date] ?? 0) + Math.max(0, Number(item?.amountMl ?? 0));
    }
  });

  const reachedDates = Object.keys(totals)
    .filter((date) => totals[date] >= goal)
    .sort();

  if (reachedDates.length === 0) return 0;

  let best = 1;
  let run = 1;
  for (let i = 1; i < reachedDates.length; i += 1) {
    const expectedPrev = previousDayString(reachedDates[i]);
    if (expectedPrev === reachedDates[i - 1]) {
      run += 1;
    } else {
      run = 1;
    }
    if (run > best) best = run;
  }
  return best;
}

// Convenience: compute both, keeping the historical "best" from cache if larger.
export function computeStreak(entries, goalMl, cachedBest) {
  const current = computeCurrentStreak(entries, goalMl);
  const bestFromData = computeBestStreak(entries, goalMl);
  const cached = Math.max(0, Number(cachedBest ?? 0) || 0);
  const best = Math.max(bestFromData, current, cached);
  return { current, best };
}
