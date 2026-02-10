import React from 'react';
import "./Quiz.css";
import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import * as api from "../../api/api"; // API importunu bu şekilde güncellemiştik

// --- BU SATIRLARI EKLE ---
import QuestionCard from '../../compenents/questionCard/QuestionCard'; 
import Modal from '../../compenents/modal/Modal';

const Quiz = () => {
  const {difficulty,amount} = useParams();
  const [questionsData, setQuestionsData] = useState([]);
  const [score, setScore] = useState(0);
  const [count, setCount] = useState(0);
  const [modal , setModal] = useState(false);

  useEffect(() => {
    const getData = async () => {
      const data = await api.fetchQuiz(difficulty, amount);
      setQuestionsData(data);
    }
    getData();
  }, [  difficulty, amount]);

  console.log(questionsData,"questionsData");


  return (
    <div className="quiz">
      {
        modal ? <Modal score={score}/> :
         <QuestionCard
          questionsData={questionsData}
          count={count}
          setCount={setCount}
          score={score}
          setScore={setScore}
          modal={modal}
          setModal={setModal}
      />
      }
    </div>
  )
}

export default Quiz