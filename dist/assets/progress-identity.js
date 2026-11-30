// Content replacements must not inherit an answer to a different exercise.
// Old entries remain stored under their original key; only the current version
// contributes to current progress. Unversioned questions retain their old keys.
export function progressKey(question) {
  return question.contentVersion ? `${question.id}@${question.contentVersion}` : question.id;
}
export function progressRecord(progress, question) {
  return progress[progressKey(question)];
}
