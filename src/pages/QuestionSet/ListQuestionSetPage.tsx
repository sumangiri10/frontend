import ListQuestionSet from "../../components/QuestionSet/ListQuestionSet";
import "../../quiz-styles.css"; 

function ListQuestionSetPage() {
  return (
    <div className="question-list-container">
      <div className="question-sets-wrapper">
        <ListQuestionSet />
      </div>
    </div>
  );
}

export default ListQuestionSetPage;
