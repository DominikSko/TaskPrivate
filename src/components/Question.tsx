// src/components/Question.tsx
type Props = {
  questionId: string;
  value: any;
  onChange: (v: string) => void;
};

export function Question({ questionId, value, onChange }: Props) {
  return (
    <div>
      <h2>Question {questionId}</h2>
      <input
        type="text"
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
