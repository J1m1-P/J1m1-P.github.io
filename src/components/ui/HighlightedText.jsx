// Keep copy as plain text; only explicitly selected phrases receive emphasis.
const HighlightedText = ({ text, phrases = [] }) => {
  if (!phrases.length) return text;

  const escapedPhrases = phrases.map((phrase) =>
    phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
  );
  const parts = text.split(new RegExp(`(${escapedPhrases.join("|")})`, "g"));

  return parts.map((part, index) => phrases.includes(part)
    ? <strong className="text-highlight" key={index}>{part}</strong>
    : part,
  );
};

export default HighlightedText;
