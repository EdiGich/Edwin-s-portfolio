"use client";

const questions = [
  "What has Edwin built?",
  "What are his strongest skills?",
  "How can I contact him?",
];

export default function SuggestedQuestions({ onSelect }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <p className="text-sm text-white/70 mb-2">What would you like to know?</p>
      {questions.map((question) => (
        <button
          key={question}
          onClick={() => onSelect(question)}
          className="text-xs bg-white/5 hover:bg-white/10 hover:text-accent border border-white/[0.06] hover:border-accent/40 text-white/60 px-3 py-1.5 rounded-full transition-all duration-300"
        >
          {question}
        </button>
      ))}
    </div>
  );
}
