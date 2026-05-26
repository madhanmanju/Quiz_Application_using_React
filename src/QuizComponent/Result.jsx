import React, { useContext } from "react";
import { MyContext } from "../Context";
import "../style/Result.css";

function Result() {

  let [data] = useContext(MyContext);

  // Score Calculation
  let score = data.filter((e) => {
    return e.correctAnswer === e.yourAnswer;
  }).length;

  return (
    <div className="result-container">

      {/* Score Card */}
      <div className="score-card">

        <h1>Quiz Result</h1>

        <h2>
          Your Score : {score} / {data.length}
        </h2>

      </div>

      {/* Result Display */}
      {
        data.map((e, i) => {

          let isCorrect =
            e.correctAnswer === e.yourAnswer;

          return (

            <div
              className={
                isCorrect
                  ? "result-card correct"
                  : "result-card wrong"
              }

              key={i}
            >

              <h3>
                Question {i + 1}
              </h3>

              <p className="question">
                {e.question}
              </p>

              {/* Options */}
              <div className="options">

                {
                  e.option.map((opt, index) => {

                    return (

                      <p
                        key={index}

                        className={
                          opt === e.correctAnswer
                            ? "correct-option"

                            : opt === e.yourAnswer
                              ? "wrong-option"

                              : ""
                        }
                      >

                        {opt}

                      </p>
                    );
                  })
                }

              </div>

              <h4>
                Correct Answer :
                {e.correctAnswer}
              </h4>

              <h4>
                Your Answer :
                {e.yourAnswer || "Not Answered"}
              </h4>

            </div>
          );
        })
      }

    </div>
  );
}

export default Result;