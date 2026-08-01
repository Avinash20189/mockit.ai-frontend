import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  Timer,
  CheckCircle2,
  XCircle,
  HelpCircle,
  ArrowRight,
  RotateCcw,
  Trophy,
  Award,
  Clock,
  Sparkles,
  Layers,
  ArrowLeft
} from 'lucide-react';

export default function Quiz({ quizData, onCompleteQuiz, onReturnStudio, onViewFlashcards, showToast }) {
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [userAnswers, setUserAnswers] = useState([]);
  const [isAnswered, setIsAnswered] = useState(false);
  const [timerSec, setTimerSec] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const questions = quizData?.questions || [];
  const currentQ = questions[currentQIndex];

  // Timer interval
  useEffect(() => {
    if (isFinished) return;
    const interval = setInterval(() => {
      setTimerSec((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isFinished]);

  const formatTimer = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSelectOption = (optIndex) => {
    if (isAnswered) return;
    setSelectedOption(optIndex);
    setIsAnswered(true);

    const isCorrect = optIndex === currentQ.correct;
    const updatedAnswers = [...userAnswers];
    updatedAnswers[currentQIndex] = {
      qIndex: currentQIndex,
      selected: optIndex,
      correct: currentQ.correct,
      isCorrect
    };
    setUserAnswers(updatedAnswers);
  };

  const handleNextQuestion = () => {
    if (currentQIndex < questions.length - 1) {
      setCurrentQIndex((prev) => prev + 1);
      setSelectedOption(
        userAnswers[currentQIndex + 1] !== undefined
          ? userAnswers[currentQIndex + 1].selected
          : null
      );
      setIsAnswered(userAnswers[currentQIndex + 1] !== undefined);
    } else {
      // Quiz Finished!
      setIsFinished(true);
      const scoreCount = userAnswers.filter((a) => a && a.isCorrect).length;
      const scorePct = Math.round((scoreCount / questions.length) * 100);

      if (scorePct >= 70) {
        try {
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
          });
        } catch (e) {
          // ignore confetti fallback
        }
      }

      onCompleteQuiz({
        subject: quizData?.subject || 'General Study',
        title: quizData?.title || 'Generated Quiz',
        score: scorePct,
        time: formatTimer(timerSec),
        questions: questions.length,
        difficulty: quizData?.difficulty || 'Medium'
      });
    }
  };

  if (isFinished) {
    const scoreCount = userAnswers.filter((a) => a && a.isCorrect).length;
    const scorePct = Math.round((scoreCount / questions.length) * 100);

    return (
      <div className="modal-backdrop">
        <div className="modal-card">
          <div className="results-trophy">
            <Trophy className="w-9 h-9 text-emerald-400" />
          </div>
          <h2 className="results-title">Quiz Completed! 🎉</h2>
          <p className="results-sub">
            {scorePct >= 80
              ? 'Outstanding performance! You mastered this material.'
              : scorePct >= 60
              ? 'Great effort! Review explanations to boost accuracy.'
              : 'Keep practicing! Review flashcards for tough concepts.'}
          </p>

          <div className="results-stats">
            <div className="res-stat">
              <div className="res-val">{scorePct}%</div>
              <div className="res-key">Accuracy</div>
            </div>
            <div className="res-stat">
              <div className="res-val">
                {scoreCount}/{questions.length}
              </div>
              <div className="res-key">Correct</div>
            </div>
            <div className="res-stat">
              <div className="res-val">{formatTimer(timerSec)}</div>
              <div className="res-key">Time Spent</div>
            </div>
          </div>

          <div className="results-actions">
            <button className="btn btn-ghost" onClick={onReturnStudio}>
              <RotateCcw className="w-4 h-4" /> New Quiz
            </button>
            <button className="btn btn-primary" onClick={onViewFlashcards}>
              <Layers className="w-4 h-4" /> Review Flashcards
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!currentQ) {
    return (
      <div className="quiz-main page">
        <div className="q-card" style={{ textAlign: 'center' }}>
          <h2>No quiz questions available.</h2>
          <button className="btn btn-primary" onClick={onReturnStudio} style={{ marginTop: '20px' }}>
            Return to Studio
          </button>
        </div>
      </div>
    );
  }

  const progressPct = Math.round(((currentQIndex + 1) / questions.length) * 100);

  return (
    <div className="page" style={{ paddingTop: '80px' }}>
      {/* Sticky Bar */}
      <div className="quiz-nav">
        <div className="quiz-nav-inner container">
          <div className="quiz-nav-meta">
            <button className="btn btn-ghost btn-sm" onClick={onReturnStudio}>
              <ArrowLeft className="w-4 h-4" /> Exit
            </button>
            <span className="quiz-topic-tag">{quizData?.subject || 'AI Quiz'}</span>
          </div>

          <div className="quiz-timer">
            <Clock className="w-4 h-4 text-indigo-400" />
            <span>{formatTimer(timerSec)}</span>
          </div>
        </div>
      </div>

      <div className="quiz-main">
        {/* Progress bar */}
        <div className="q-progress-wrap">
          <div className="q-progress-bar">
            <div className="q-progress-fill" style={{ width: `${progressPct}%` }}></div>
          </div>
          <div className="q-progress-label">
            Question {currentQIndex + 1} of {questions.length} ({progressPct}% complete)
          </div>
        </div>

        {/* Question Card */}
        <div className="q-card">
          <h2 className="q-text">{currentQ.q}</h2>

          <div className="q-options">
            {currentQ.opts.map((optText, idx) => {
              const letter = String.fromCharCode(65 + idx);
              let optClass = 'q-opt';

              if (isAnswered) {
                if (idx === currentQ.correct) optClass += ' correct';
                else if (idx === selectedOption) optClass += ' wrong';
              }

              return (
                <button
                  key={idx}
                  className={optClass}
                  disabled={isAnswered}
                  onClick={() => handleSelectOption(idx)}
                >
                  <div className="opt-letter">{letter}</div>
                  <span>{optText}</span>
                </button>
              );
            })}
          </div>

          {/* Explanation Box */}
          {isAnswered && (
            <div className="q-explanation">
              <div className="q-exp-header">
                <HelpCircle className="w-4 h-4" /> Explanation &amp; Key Insight
              </div>
              <div className="q-exp-text">{currentQ.exp}</div>
            </div>
          )}
        </div>

        {/* Action button */}
        <div className="q-nav-btns">
          <div></div>
          <button
            className="btn btn-primary"
            disabled={!isAnswered}
            onClick={handleNextQuestion}
            style={{ opacity: !isAnswered ? 0.6 : 1 }}
          >
            <span>{currentQIndex === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
