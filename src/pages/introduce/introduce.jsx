import React, { useState } from "react";
import "./stil.css"; // Dosya isminle aynı olduğundan emin ol
import Dropdown from "../../compenents/dropdown/Dropdown"; 
import logo from "./logo.jpg";
import {useNavigate } from "react-router-dom";

const Introduce = () => { // BÜYÜK HARFLE BAŞLATTIK
    const difficulty = ["easy", "medium", "hard"];
    const [difficultyChange, setDifficultyChange] = useState("");
    const navigate = useNavigate();
    const TOTAL_QUESTION = 10;


    console.log(difficultyChange,"difficultyChange");
    
    const startQuiz = () => {
      if (difficultyChange) {
        navigate(`/quiz/${difficultyChange}/${TOTAL_QUESTION}`);
      }
    }

  return (
    <div className="introduce">
      <div className="introduce-container">
        <img src={logo} alt="logo" />      
        <Dropdown data={difficulty} setDifficultyChange={setDifficultyChange} /> 
        <div onClick={startQuiz} className="introduce-btn">Start Quiz</div>
      </div>
    </div>
  );
};

export default Introduce; // BÜYÜK HARFLE EXPORT ETTİK