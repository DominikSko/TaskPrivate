import { useState, useMemo, useEffect } from "react";
import { application } from "../data/application";

const isUnanswered = (val: any) => {
  if (val === null || val === undefined) return true;
  if (Array.isArray(val)) return val.length === 0;
  if (typeof val === "string") return val.trim() === "";
  return false;
};

export function useWizard() {
  // 🔑 load from localStorage if exists
  const [values, setValues] = useState(() => {
    const saved = localStorage.getItem("wizard-values");
    return saved ? JSON.parse(saved) : application.values;
  });

  const [currentIndex, setCurrentIndex] = useState(0);

  // all visible questions
  const allQuestions = useMemo(
    () =>
      application.forms.flatMap(f =>
        f.sections.flatMap(s => s.questions.filter(q => !q.hide))
      ),
    []
  );

  const currentQuestion = allQuestions[currentIndex];

  const updateAnswer = (id: string, value: string) => {
    setValues(prev => {
      const next = { ...prev, [id]: value };
      localStorage.setItem("wizard-values", JSON.stringify(next));
      return next;
    });
  };

  const findNext = (from: number) => {
    for (let i = from + 1; i < allQuestions.length; i++) {
      if (!allQuestions[i].hide) return i;
    }
    return -1;
  };

  const findPrev = (from: number) => {
    for (let i = from - 1; i >= 0; i--) {
      if (!allQuestions[i].hide) return i;
    }
    return -1;
  };

  const next = () => {
    const idx = findNext(currentIndex);
    if (idx !== -1) setCurrentIndex(idx);
  };

  const prev = () => {
    const idx = findPrev(currentIndex);
    if (idx !== -1) setCurrentIndex(idx);
  };

  const skip = () => next(); // just move forward without answering

  const hasNext = findNext(currentIndex) !== -1;
  const hasPrev = findPrev(currentIndex) !== -1;

  const allAnswered = allQuestions.every(q => !isUnanswered(values[q.id]));

  // On mount: go to first unanswered
  useEffect(() => {
    const firstUnanswered = allQuestions.findIndex(q => isUnanswered(values[q.id]));
    if (firstUnanswered !== -1) setCurrentIndex(firstUnanswered);
  }, []);

  return {
    currentQuestion: allAnswered ? null : currentQuestion,
    values,
    updateAnswer,
    next,
    prev,
    skip,
    hasPrev,
    hasNext,
    allQuestions,
    isUnanswered,
  };
}

