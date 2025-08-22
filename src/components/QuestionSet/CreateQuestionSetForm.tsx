import axios from "axios";
import {
  FormProvider,
  useFieldArray,
  useForm,
  useFormContext,
} from "react-hook-form";

export interface QuestionSetForm {
  title: string;
  questions: {
    questionText: string;
    choices: { text: string; label: string; correctAnswer: boolean }[];
  }[];
}

function CreateQuestionSetForm() {
  const defaultValues: QuestionSetForm = {
    title: "",
    questions: [
      {
        questionText: "",
        choices: [],
      },
    ],
  };

  const methods = useForm({ defaultValues });
  const { watch, register, handleSubmit } = methods;
  console.log("form values => ", watch());

  const onSubmitHandler = (data: QuestionSetForm) => {
    const accessToken = localStorage.getItem("accessToken");
    axios
      .post("http://localhost:3000/api/admin/questionset/create", data, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      })
      .then((res) => {
        alert("Question Set Created Successfully");
      })
      .catch((err) => {});
  };

  return (
    <div className="create-question-form">
      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmitHandler)}>
          <div className="form-group">
            <label htmlFor="title">Title</label>
            <input
              id="title"
              {...register("title")}
              placeholder="Enter Title"
              className="input-field"
            />
          </div>
          <div className="questions-section">
            <CreateQuestions />
          </div>
          <button type="submit" className="submit-button">
            Create Question Set
          </button>
        </form>
      </FormProvider>
    </div>
  );
}

function CreateQuestions() {
  const { register, control } = useFormContext<QuestionSetForm>();

  const { fields, append, remove } = useFieldArray({
    control,
    name: "questions",
  });

  const AddQuestionHandler = () => {
    append({
      choices: [],
      questionText: "",
    });
  };

  return (
    <div>
      <h2 className="section-title">Questions</h2>
      {fields?.map((field, index) => {
        const RemoveQuestionHandler = () => {
          remove(index);
        };
        return (
          <div className="question-item" key={index}>
            <div className="form-group">
              <input
                id={`question-${index}`}
                {...register(`questions.${index}.questionText`)}
                placeholder="Enter Question"
                className="input-field"
              />
            </div>
            <button
              type="button"
              onClick={RemoveQuestionHandler}
              className="remove-button"
            >
              Remove
            </button>
            <div className="choices-section">
              <CreateChoices questionIndex={index} />
            </div>
          </div>
        );
      })}
      <button type="button" onClick={AddQuestionHandler} className="add-button">
        Add Question
      </button>
    </div>
  );
}

function CreateChoices({ questionIndex }: { questionIndex: number }) {
  const { register, control } = useFormContext<QuestionSetForm>();

  const { fields, append, remove } = useFieldArray({
    control,
    name: `questions.${questionIndex}.choices`,
  });

  const AddChoicesHandler = () => {
    append({
      label: fields?.length.toString(),
      text: "",
      correctAnswer: false,
    });
  };

  return (
    <div>
      {fields?.map((field, index) => {
        const RemoveChoiceHandler = () => {
          remove(index);
        };
        return (
          <div className="choice-item" key={index}>
            <input
              type="checkbox"
              id={`choice-correct-${questionIndex}-${index}`}
              {...register(
                `questions.${questionIndex}.choices.${index}.correctAnswer`
              )}
              className="checkbox-field"
            />
            <input
              id={`choice-text-${questionIndex}-${index}`}
              {...register(`questions.${questionIndex}.choices.${index}.text`)}
              placeholder="Enter Choice"
              className="input-field"
            />
            <button
              type="button"
              onClick={RemoveChoiceHandler}
              className="remove-button"
            >
              Remove
            </button>
          </div>
        );
      })}
      <button type="button" onClick={AddChoicesHandler} className="add-button">
        Add Choice
      </button>
    </div>
  );
}

export default CreateQuestionSetForm;
