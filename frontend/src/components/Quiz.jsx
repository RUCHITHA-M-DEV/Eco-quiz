import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import './quiz.css';

const Quiz = () => {
    const { category } = useParams();
    const [questions, setQuestions] = useState([]);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [score, setScore] = useState(0);
    const [showResult, setShowResult] = useState(false);
    const [correctAnswers, setCorrectAnswers] = useState(0);
    const [wrongAnswers, setWrongAnswers] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchQuestions = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/questions/${category}`);
                setQuestions(res.data);
            } catch (error) {
                console.error('Error fetching questions:', error);
            }
        };
        fetchQuestions();
    }, [category]);

    const handleAnswerOptionClick = (option) => {
        const isCorrect = option === questions[currentQuestion].answer;

        if (isCorrect) {
            setScore(prev => prev + 1);
            setCorrectAnswers(prev => prev + 1);
        } else {
            setWrongAnswers(prev => prev + 1);
        }

        const nextQuestion = currentQuestion + 1;
        if (nextQuestion < questions.length) {
            setCurrentQuestion(nextQuestion);
        } else {
            setShowResult(true);
            saveProgress(
                isCorrect ? correctAnswers + 1 : correctAnswers,
                !isCorrect ? wrongAnswers + 1 : wrongAnswers
            );
        }
    };

    const saveProgress = async (correct, wrong) => {
        const token = localStorage.getItem('token');
        try {
            await axios.post(
                'http://localhost:5000/save-progress',
                {
                    category,
                    correctAnswers: correct,
                    wrongAnswers: wrong,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
        } catch (error) {
            console.error('Failed to save progress:', error);
        }
    };

    const restartQuiz = () => {
        setCurrentQuestion(0);
        setScore(0);
        setCorrectAnswers(0);
        setWrongAnswers(0);
        setShowResult(false);
        navigate('/dashboard');
    };

    return (
        <div className="quiz-container">
            {showResult ? (
                <div className="result-section fade-in">
                    <h1>Your Score: {score}/{questions.length}</h1>
                    <button onClick={restartQuiz}>Restart Quiz</button>
                </div>
            ) : (
                <div className="question-section fade-in">
                    {questions.length > 0 && (
                        <>
                            <h2>Question {currentQuestion + 1} of {questions.length}</h2>
                            <h3>{questions[currentQuestion].question}</h3>
                            <div className="options-section">
                                {questions[currentQuestion].options.map((option, index) => (
                                    <button key={index} onClick={() => handleAnswerOptionClick(option)}>
                                        {option}
                                    </button>
                                ))}
                            </div>
                        </>
                    )}
                </div>
            )}
        </div>
    );
};

export default Quiz;
