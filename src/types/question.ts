export type QuestionItem = {
  id: string;
  title: string;
  answers: Answer[];
};

export type Answer = {
  id: string;
  title: string;
};
