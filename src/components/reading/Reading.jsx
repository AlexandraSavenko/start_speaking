import css from "./Reading.module.css";
import { useParams } from "react-router-dom";
import { lessons } from "../../lessons";
import SpeakButton from "../speakButton/SpeakButton";
import ToggleBtn from "../toggleBtn/ToggleBtn";
import { useEffect, useState } from "react";
import CheckBtn from "../checkBtn/CheckBtn";
import { speakText } from "../../utils/voiceFunction";

const Reading = () => {
  const { lessonId } = useParams();
  const [falseAnswers, setFalseAnswers] = useState([]);
  const [result, setResult] = useState(null);
  const handleFalseAnswer = (index) => {
    setFalseAnswers((prev) => prev.includes(index) ? prev.filter(id => id !== index) : [...prev, index]);
  };

  
  const lesson = lessons.find((l) => l.id === lessonId);
const checkAnswers = (pageId) => { 
  const correctAnswers = lesson.pages.find(p=>p.id === pageId).result;
  const isCorrect = correctAnswers.length === falseAnswers.length && correctAnswers.every(id => falseAnswers.includes(id))
  if(isCorrect){
    setResult(isCorrect)
    speakText("Yes, that is correct!")
  }else{
    speakText("Try again!")
  }

  }
  useEffect(() => {console.log(falseAnswers)}, [falseAnswers])
  if (!lesson) return <p>Story not found.</p>;
  return (
    <ul className={css.readingBox}>
      {lesson.pages.map((page) => (
        <li className={css.readingContent} key={page.id}>
          <div className={css.imageWrap}>
          {page.altText && (
            <img
              src={`/story_images/${lesson.id}/${page.id}.png`}
              alt={page.altText}
              style={{ maxWidth: "100%" }}
            />
          )}
          {result && <div className={css.result}>
            <svg className={css.icon}>
                      <use href="/icons.svg#icon-check"></use>
                    </svg>
          </div> }</div>
          {page.text && (
            <ul className={css.textBlock}>
              {page.text.map((el, id) => (
                <li key={id}>
                  <SpeakButton text={el} type={"sound"} />
                  <p>{el}</p>
                  {page.type === "toggle" && (
                    <ToggleBtn value={!falseAnswers.includes(id)} onClick={() => handleFalseAnswer(id)} />
                  )}
                </li>
              ))}
            </ul>
          )}
          {page.type === "toggle" && <CheckBtn value={"check"} onClick={() => checkAnswers(page.id)}/> }
        </li>
      ))}
    </ul>
  );
};

export default Reading;
