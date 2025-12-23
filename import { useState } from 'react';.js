import { useState } from 'react';
import { Skull, Zap } from 'lucide-react';

const thisOrThatQuestions = [
  {
    id: 1,
    optionA: "Freddy Fazbear",
    optionB: "Bonnie the Bunny",
    category: "Original Animatronics"
  },
  {
    id: 2,
    optionA: "Night Shift",
    optionB: "Day Shift",
    category: "Work Preference"
  },
  {
    id: 3,
    optionA: "FNAF 1",
    optionB: "FNAF 3",
    category: "Game Version"
  },
  {
    id: 4,
    optionA: "Foxy",
    optionB: "Chica",
    category: "Animatronics"
  },
  {
    id: 5,
    optionA: "Springtrap",
    optionB: "Golden Freddy",
    category: "Scariest Character"
  },
  {
    id: 6,
    optionA: "Security Office",
    optionB: "Parts & Service",
    category: "Location"
  },
  {
    id: 7,
    optionA: "Flashlight",
    optionB: "Security Doors",
    category: "Defense Tool"
  },
  {
    id: 8,
    optionA: "Toy Animatronics",
    optionB: "Nightmare Animatronics",
    category: "Animatronic Type"
  },
  {
    id: 9,
    optionA: "Purple Guy",
    optionB: "Phone Guy",
    category: "Character"
  },
  {
    id: 10,
    optionA: "Pizza",
    optionB: "Cupcakes",
    category: "Freddy's Food"
  }
];

export default function FNAFThisOrThat() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [votes, setVotes] = useState({});

  const getRandomQuestion = () => {
    const randomIndex = Math.floor(Math.random() * thisOrThatQuestions.length);
    setCurrentQuestion(randomIndex);
  };

  const handleVote = (option) => {
    const questionId = thisOrThatQuestions[currentQuestion].id;
    setVotes(prev => ({
      ...prev,
      [questionId]: {
        ...prev[questionId],
        [option]: (prev[questionId]?.[option] || 0) + 1
      }
    }));
  };

  const question = thisOrThatQuestions[currentQuestion];
  const questionVotes = votes[question.id] || {};
  const totalVotes = (questionVotes.A || 0) + (questionVotes.B || 0);
  const percentA = totalVotes > 0 ? Math.round((questionVotes.A || 0) / totalVotes * 100) : 0;
  const percentB = totalVotes > 0 ? Math.round((questionVotes.B || 0) / totalVotes * 100) : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-red-900 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Skull className="w-10 h-10 text-red-500" />
            <h1 className="text-4xl font-bold text-white">FNAF This or That</h1>
            <Zap className="w-10 h-10 text-purple-500" />
          </div>
          <p className="text-gray-300">Choose your preference from the Five Nights at Freddy's universe</p>
        </div>

        <div className="bg-gray-900 rounded-lg shadow-2xl p-8 border-2 border-purple-700">
          <div className="mb-6">
            <span className="text-purple-400 text-sm font-semibold uppercase tracking-wide">
              {question.category}
            </span>
            <h2 className="text-2xl font-bold text-white mt-2">Which do you prefer?</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <button
              onClick={() => handleVote('A')}
              className="bg-purple-800 hover:bg-purple-700 text-white font-bold py-8 px-6 rounded-lg transition-all transform hover:scale-105 border-2 border-purple-600 shadow-lg"
            >
              <div className="text-2xl mb-2">{question.optionA}</div>
              {totalVotes > 0 && (
                <div className="text-sm text-purple-200">
                  {percentA}% ({questionVotes.A || 0} votes)
                </div>
              )}
            </button>

            <button
              onClick={() => handleVote('B')}
              className="bg-red-800 hover:bg-red-700 text-white font-bold py-8 px-6 rounded-lg transition-all transform hover:scale-105 border-2 border-red-600 shadow-lg"
            >
              <div className="text-2xl mb-2">{question.optionB}</div>
              {totalVotes > 0 && (
                <div className="text-sm text-red-200">
                  {percentB}% ({questionVotes.B || 0} votes)
                </div>
              )}
            </button>
          </div>

          {totalVotes > 0 && (
            <div className="mb-4">
              <div className="w-full bg-gray-700 rounded-full h-4 overflow-hidden">
                <div className="h-full flex">
                  <div
                    className="bg-purple-600 transition-all duration-500"
                    style={{ width: `${percentA}%` }}
                  />
                  <div
                    className="bg-red-600 transition-all duration-500"
                    style={{ width: `${percentB}%` }}
                  />
                </div>
              </div>
              <p className="text-center text-gray-400 text-sm mt-2">
                Total votes: {totalVotes}
              </p>
            </div>
          )}

          <button
            onClick={getRandomQuestion}
            className="w-full bg-gradient-to-r from-purple-600 to-red-600 hover:from-purple-700 hover:to-red-700 text-white font-bold py-3 px-6 rounded-lg transition-all shadow-lg"
          >
            Next Question
          </button>
        </div>

        <div className="mt-6 text-center">
          <p className="text-gray-400 text-sm">
            Question {currentQuestion + 1} of {thisOrThatQuestions.length}
          </p>
        </div>
      </div>
    </div>
  );
}