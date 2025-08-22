import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export interface IListQuestionSet {
  _id: string;
  title: string;
  questionCount: number;
}

function ListQuestionSet() {
  const [questionSets, setQuestionSet] = useState<IListQuestionSet[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const Navigate = useNavigate();

  useEffect(() => {
    const accessToken = localStorage.getItem("accessToken");
    if (!accessToken) {
      setIsLoading(false);
      return;
    }

    async function fetchData() {
      axios
        .get("http://localhost:3000/api/questions/set/list", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        })
        .then((response) => {
          setQuestionSet(response?.data?.questionSet);
          setIsLoading(false);
        })
        .catch((error) => {
          setIsLoading(false);
        });
    }

    fetchData();
  }, []);

  if (isLoading) {
    return <p className="loading-text">Loading...</p>;
  }

  if (questionSets.length === 0) {
    return <p className="empty-text">No question sets found.</p>;
  }

  return (
    <div>
      <h2 className="question-sets-main-title">My Question Sets</h2>
      <div>
        {questionSets.map((question) => {
          const TakeQuizHandler = () => {
            Navigate(`/questionset/${question._id}/attempt`);
          };
          return (
            <div key={question._id} className="question-set-row">
              <div className="question-details">
                <div className="question-title">{question.title}</div>
                <div className="question-count-text">
                  {question.questionCount} questions
                </div>
              </div>
              <button onClick={TakeQuizHandler} className="take-quiz-btn">
                Take Quiz
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ListQuestionSet;
