import "./App.css";
import { QuestinList } from "./components/QuestionList.tsx";

function App() {
  return (
    <>
      <section id="center">
        <div className="hero"></div>
        <QuestinList />
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
        </div>
      </section>
    </>
  );
}

export default App;
