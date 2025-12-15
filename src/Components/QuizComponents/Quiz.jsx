 import React, { useRef, useState } from 'react'
import './Quiz.css'
import { data } from '../../Assets/data';

const Quiz = () => {
  const [index, setIndex] = useState(0);
  const current = data[index];
  let [lock, setLock] = useState(false);
  let [score, setScore] = useState(0);
  let [result, setResult] = useState(false);

  let option1 = useRef(null);
  let option2 = useRef(null);
  let option3 = useRef(null);
  let option4 = useRef(null);
  let option_array = [option1, option2, option3, option4];

  const checkAns = (e, selectedAns) => {
    if (lock === false) {
      if (current.ans === selectedAns) {
        e.target.classList.add("correct");
        setLock(true);
        setScore(prev => prev + 1);
      } else {
        e.target.classList.add("wrong");
        setLock(true);
        option_array[current.ans - 1].current.classList.add("correct");
      }
    }
  };

  const handleNext = () => {
    if (lock === true) {
      if (index === data.length - 1) {
        setResult(true);
        return;
      }
      setIndex(index + 1);
      setLock(false);
      option_array.forEach((option) => {
        option.current.classList.remove("wrong");
        option.current.classList.remove("correct");
      });
    }
  };

  const reset = () => {
    setIndex(0);
    setScore(0);
    setResult(false);
    setLock(false);
  };

  return (
    <div className='container'>
      <h1>Quiz App</h1>
      <hr />
      {result ? (
        <>
          <h2>You scored {score} out of {data.length}</h2>
          <button onClick={reset}>Reset</button>
        </>
      ) : (
        <>
          <h2>{index + 1}. {current.question}</h2>
          <ul>
            <li ref={option1} onClick={(e) => checkAns(e, 1)}>{current.option1}</li>
            <li ref={option2} onClick={(e) => checkAns(e, 2)}>{current.option2}</li>
            <li ref={option3} onClick={(e) => checkAns(e, 3)}>{current.option3}</li>
            <li ref={option4} onClick={(e) => checkAns(e, 4)}>{current.option4}</li>
          </ul>
          <button onClick={handleNext} disabled={lock === false}>Next</button>
          <div className="index">{index + 1} of {data.length} questions</div>
        </>
      )}
    </div>
  );
};

export default Quiz;