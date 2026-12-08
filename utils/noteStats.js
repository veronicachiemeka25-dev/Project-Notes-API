function calculateStats(title = "", content = "") {
  const text = `${title} ${content}`.trim();
  const wordCount = text ? text.split(/\s+/).filter(Boolean).length : 0;
  const readingTime = Math.max(1, Math.ceil(wordCount / 200));
  return { wordCount, readingTime };
}
module.exports = { calculateStats };
