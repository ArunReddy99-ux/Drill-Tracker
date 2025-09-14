import React from "react";
import QuizProvider from "../../The-React-Quiz/src/Contexts/QuizContext";
import AppQuiz from "../../The-React-Quiz/src/components/Appv-1";

export default function QuizWrapper() {
  return (
    <QuizProvider>
      <AppQuiz />
    </QuizProvider>
  );
}
