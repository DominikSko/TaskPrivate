import { useWizard } from "../hooks/useWizard";
import { Question } from "./Question";


export function Wizard() {
  const {
    currentQuestion,
    values,
    updateAnswer,
    next,
    prev,
    skip,
    hasPrev,
    hasNext,
    allQuestions,
    isUnanswered
  } = useWizard();

  //const isRequired = true; // can extend schema later
    //const isCurrentUnanswered = isUnanswered(values[currentQuestion.id]);


  if (!currentQuestion) {
    return <p>🎉 All questions completed!</p>;
  }

  return (
    <div style={{ display: "flex", gap: 24 }}>
      {/* Sidebar */}
      <aside style={{ minWidth: 200, borderRight: "1px solid gray", paddingRight: 16 }}>
        <h3>Questions</h3>
        <ul>
          {allQuestions.map((q, i) => (
            <li
              key={q.id}
              style={{
                fontWeight: i === allQuestions.indexOf(currentQuestion) ? "bold" : "normal",
                color: isUnanswered(values[q.id]) ? "red" : "green",
                cursor: "pointer"
              }}
              onClick={() => {
                // allow jump to any question
                // even if answered
              }}
            >
              {q.id} – {isUnanswered(values[q.id]) ? "Unanswered" : "Answered"}
            </li>
          ))}
        </ul>
      </aside>

      {/* Main content */}
      <div>
        <Question
          questionId={currentQuestion.id}
          value={values[currentQuestion.id]}
          onChange={(val) => updateAnswer(currentQuestion.id, val)}
        />

        <div style={{ marginTop: 16 }}>
          <button onClick={prev} disabled={!hasPrev}>
            Previous
          </button>
          <button onClick={skip} style={{ marginLeft: 8 }}>
            Skip
          </button>
          <button onClick={next} disabled={!hasNext} style={{ marginLeft: 8 }}>
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
