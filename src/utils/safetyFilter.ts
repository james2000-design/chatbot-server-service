const BLOCKED_KEYWORDS = [
  "diabetes",
  "heart disease",
  "injury",
  "fracture",
  "medication",
  "supplement",
];

export function isUnsafeMessage(message: string): boolean {
  return BLOCKED_KEYWORDS.some((keyword) =>
    message.toLowerCase().includes(keyword)
  );
}
