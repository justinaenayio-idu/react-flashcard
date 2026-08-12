import { useState } from 'react';
import './App.css';

function App () {
  return (
    <div>
      <FlashCards />
    </div>
  )
}

const questions = [
  {
    id: 3457,
    question: "What langauge is React based on?",
    answer: "JavaScript"
  },
  {
    id: 73336,
    question: "What are the building blocks of React apps?",
    answer: "Component"
  },
  {
    id: 8832,
    question: "What's the name of the syntax we use to describe a UI in React?",
    answer: "JSX"
  },
  {
    id: 1297,
    question: "How to pass data from parent to child component?",
    answer: "Props"
  },
  {
    id: 9103,
    question: "How to give component memory",
    answer: "useState hook"
  },
  {
    id: 2002,
    question: "What do we call input element that is completely synchronised with React",
    answer: "Controlled element"
  }
]

function FlashCards () {
  const [selectedId, setSelectedId] = useState(null);

function handleClick (id) {
  setSelectedId(id !== selectedId ? id : null);
}

  return (
    <>
    <div className="flashcards">
      {questions.map((question) => (
        <div key ={question.id}
        onClick ={() => handleClick(question.id)}
        className={question.id === selectedId ? "selected" : ""}>
          <p>{question.id === selectedId ? question.answer : question.question}</p>
          </div>
          ))}
    </div>
    
    </>
  )
}


export default App;