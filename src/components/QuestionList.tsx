import type { ReactNode } from "react";
import { questions } from "../store/useQuestuinStore";

// type Answer = {
//   id: string;
//   title: string;
// };

// type QuestionItem = {
//   id: string;
//   title: string;
//   answers: Answer[];
// };

const listJSX: ReactNode = questions.map((question) => {
  return (
    <div className="question-item" key={question.title}>
      {question.title}
    </div>
  );
});

export function QuestinList(): ReactNode {
  return (
    <>
      <div>Qestion list</div>
      {listJSX}
    </>
  );
}
