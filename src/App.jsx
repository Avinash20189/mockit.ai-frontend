import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import ProfileDropdown from './components/ProfileDropdown.jsx';
import ProfilePanel from './components/ProfilePanel.jsx';
import Auth from './components/Auth.jsx';
import Studio from './components/Studio.jsx';
import Quiz from './components/Quiz.jsx';
import Dashboard from './components/Dashboard.jsx';
import Flashcards from './components/Flashcards.jsx';
import Toast from './components/Toast.jsx';

// ─── Preset Question Banks ──────────────────────────────────────────────────
const SAMPLES = {
  cs: {
    title: 'CS Data Structures & Algorithms',
    subject: 'Computer Science',
    questions: [
      {
        q: 'What is the average-case time complexity of searching in a Hash Table?',
        opts: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
        correct: 0,
        exp: 'Hash Tables compute array indices directly using a hash function, yielding O(1) constant average time for lookups.'
      },
      {
        q: 'Which data structure is primarily used to implement Breadth-First Search (BFS)?',
        opts: ['Stack', 'Queue', 'Priority Queue', 'Linked List'],
        correct: 1,
        exp: 'BFS explores graph nodes level-by-level using a FIFO Queue to order upcoming node visits.'
      },
      {
        q: 'In a Binary Search Tree (BST), where are elements smaller than the root stored?',
        opts: ['Left Subtree', 'Right Subtree', 'Root Node', 'Randomly'],
        correct: 0,
        exp: 'By BST definition, all node values in the left subtree are strictly smaller than the parent node.'
      },
      {
        q: 'What is the worst-case time complexity of Quick Sort?',
        opts: ['O(n log n)', 'O(n)', 'O(n²)', 'O(log n)'],
        correct: 2,
        exp: 'Quick Sort degrades to O(n²) when the chosen pivot is consistently the smallest or largest element.'
      },
      {
        q: 'Which algorithm guarantees O(n log n) worst-case with O(1) extra space?',
        opts: ['Merge Sort', 'Heap Sort', 'Quick Sort', 'Bubble Sort'],
        correct: 1,
        exp: 'Heap Sort utilizes a binary max-heap to sort elements in-place with guaranteed O(n log n) time.'
      }
    ]
  },
  bio: {
    title: 'Molecular Biology & Genetics',
    subject: 'Biology',
    questions: [
      {
        q: 'Which enzyme unwinds the DNA double helix during replication?',
        opts: ['DNA Polymerase', 'Helicase', 'RNA Ligase', 'Amylase'],
        correct: 1,
        exp: 'Helicase breaks hydrogen bonds between base pairs, separating the double helix into template strands.'
      },
      {
        q: 'In eukaryotic cells, where does RNA transcription take place?',
        opts: ['Cytoplasm', 'Ribosome', 'Nucleus', 'Golgi Apparatus'],
        correct: 2,
        exp: 'Transcription occurs in the nucleus where chromosomal DNA template strands are housed.'
      },
      {
        q: 'What molecule carries amino acids to the ribosome during translation?',
        opts: ['mRNA', 'tRNA', 'rRNA', 'cDNA'],
        correct: 1,
        exp: 'tRNA features an anticodon loop matching mRNA codons to deliver specific amino acids to the ribosome.'
      },
      {
        q: 'Which organelle produces most ATP in a eukaryotic cell?',
        opts: ['Nucleus', 'Ribosome', 'Mitochondria', 'Golgi Apparatus'],
        correct: 2,
        exp: 'Mitochondria generate ATP via oxidative phosphorylation during cellular respiration.'
      }
    ]
  },
  history: {
    title: 'World War II History',
    subject: 'History',
    questions: [
      {
        q: 'Which event triggered the official start of World War II in Europe?',
        opts: ['Attack on Pearl Harbor', 'Invasion of Poland', 'Battle of Stalingrad', 'Fall of Paris'],
        correct: 1,
        exp: "Germany's invasion of Poland on Sept 1, 1939 prompted Britain and France to declare war."
      },
      {
        q: 'What was the date of the D-Day Normandy landings?',
        opts: ['May 8, 1945', 'June 6, 1944', 'December 7, 1941', 'August 15, 1945'],
        correct: 1,
        exp: 'Operation Overlord commenced June 6, 1944 across Normandy beaches in France.'
      },
      {
        q: 'Which countries made up the main Axis Powers in WWII?',
        opts: ['USA, UK, USSR', 'Germany, Japan, Italy', 'France, China, Canada', 'Spain, Portugal, Turkey'],
        correct: 1,
        exp: 'The principal Axis Powers were Nazi Germany, Imperial Japan, and Fascist Italy.'
      }
    ]
  }
};

const DEFAULT_FLASHCARDS = [
  { id: 'fc1', topic: 'Hash Tables', front: 'What is a Hash Table and its average search complexity?', back: 'A Hash Table stores key-value pairs using a hash function. Average search: O(1).', mastered: true, bookmarked: false },
  { id: 'fc2', topic: 'Binary Search Tree', front: 'What is the defining property of a BST?', back: 'Left subtree values are smaller than the node, right subtree values are larger.', mastered: false, bookmarked: true },
  { id: 'fc3', topic: 'BFS vs DFS', front: 'What data structures do BFS and DFS use?', back: 'BFS uses a Queue (FIFO). DFS uses a Stack (LIFO) or call recursion.', mastered: true, bookmarked: false },
  { id: 'fc4', topic: 'DNA Replication', front: 'What is the role of Helicase in DNA replication?', back: 'Unwinds the double helix by breaking hydrogen bonds between base pairs.', mastered: false, bookmarked: false },
  { id: 'fc5', topic: 'Transcription', front: 'Where does RNA transcription occur in eukaryotes?', back: 'In the nucleus, using RNA Polymerase to synthesize mRNA.', mastered: true, bookmarked: false },
  { id: 'fc6', topic: 'D-Day', front: 'What was Operation Overlord and when did it occur?', back: 'The Allied seaborne invasion of Normandy, France on June 6, 1944.', mastered: false, bookmarked: true }
];

export default function App() {
  const [theme, setTheme] = useState('dark');
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('mockit_user');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });
  const [activePage, setActivePage] = useState(() => {
    try {
      const saved = localStorage.getItem('mockit_user');
      return saved ? 'studio' : 'auth';
    } catch (e) {
      return 'auth';
    }
  });

  const handleUpdateUser = (updater) => {
    setUser((prev) => {
      const updated = typeof updater === 'function' ? updater(prev) : updater;
      try {
        if (updated) {
          localStorage.setItem('mockit_user', JSON.stringify(updated));
        } else {
          localStorage.removeItem('mockit_user');
        }
      } catch (e) {}
      return updated;
    });
  };

  const handleLogin = (userData) => {
    handleUpdateUser(userData);
    setActivePage('studio');
  };

  const verifyUserSession = async () => {
  try {
    const savedUser = localStorage.getItem('mockit_user');

    if (!savedUser) {
      setActivePage('auth');
      return;
    }

    const parsedUser = JSON.parse(savedUser);

    if (!parsedUser.access_token) {
      handleUpdateUser(null);
      setActivePage('auth');
      return;
    }

    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/api/auth/me`,
      {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${parsedUser.access_token}`,
        },
      }
    );

    if (!response.ok) {
      handleUpdateUser(null);
      setActivePage('auth');
      return;
    }

    const data = await response.json();

    const updatedUser = {
      ...parsedUser,
      id: data.id,
      email: data.email,
      name: data.full_name,
      username: data.username,
      initials: (data.full_name || 'User')
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2),
    };

    handleUpdateUser(updatedUser);
    setActivePage('studio');

  } catch (error) {
    console.error('Session verification failed:', error);
    handleUpdateUser(null);
    setActivePage('auth');
  }
};

  const handleSignOut = () => {
    setIsDropdownOpen(false);
    handleUpdateUser(null);
    setActivePage('auth');
    showToast('Signed out successfully.', 'info');
  };
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isProfilePanelOpen, setIsProfilePanelOpen] = useState(false);
  const [profileSection, setProfileSection] = useState('account');
  const [toasts, setToasts] = useState([]);

  // Quiz & Study state
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [genStep, setGenStep] = useState(1);
  const [flashcards, setFlashcards] = useState(DEFAULT_FLASHCARDS);
  const [sessions, setSessions] = useState([
    { id: 's1', subject: 'Computer Science', title: 'CS Data Structures & Algorithms', date: '2 hours ago', questions: 10, difficulty: 'Medium', score: 90, time: '02:14' },
    { id: 's2', subject: 'Chemistry', title: 'Organic Chemistry: Reaction Mechanisms', date: 'Yesterday', questions: 10, difficulty: 'Hard', score: 85, time: '04:30' },
    { id: 's3', subject: 'History', title: 'World History: WW2 Overview', date: '3 days ago', questions: 5, difficulty: 'Easy', score: 90, time: '01:45' }
  ]);
  useEffect(() => {
    verifyUserSession();
  }, []);
  // Sync dark theme class on document element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Close dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = () => setIsDropdownOpen(false);
    window.addEventListener('click', handleOutsideClick);
    return () => window.removeEventListener('click', handleOutsideClick);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const showToast = (message, type = 'info') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const openProfileSection = (section) => {
    setIsDropdownOpen(false);
    setProfileSection(section);
    setIsProfilePanelOpen(true);
  };

const handleStartQuiz = async ({ topicKey, difficulty, questionCount, customText }) => {
  setIsGenerating(true);
  setGenStep(1);

  // Loading animation
  setTimeout(() => setGenStep(2), 600);
  setTimeout(() => setGenStep(3), 1200);

  try {
    // Call FastAPI Backend
    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/api/quiz/generate`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: customText || "",
          difficulty: difficulty,
          question_count: questionCount,
        }),
      }
    );

    if (!response.ok) {
      throw new Error("Failed to generate quiz");
    }

    const data = await response.json();

    // Stop loading
    setIsGenerating(false);

    // Load quiz returned by backend
    setActiveQuiz({
      subject: data.quiz.subject,
      title: data.quiz.title,
      difficulty: data.quiz.difficulty,
      questions: data.quiz.questions,
    });

    setActivePage("quiz");
    showToast("AI Quiz generated successfully!", "success");
  } catch (error) {
    console.error("Backend Error:", error);

    // If backend fails, use demo questions
    setIsGenerating(false);

    const sample = SAMPLES[topicKey] || SAMPLES["cs"];

    let quizQuestions = sample.questions;

    if (questionCount > quizQuestions.length) {
      quizQuestions = [...quizQuestions, ...quizQuestions].slice(
        0,
        questionCount
      );
    } else {
      quizQuestions = quizQuestions.slice(0, questionCount);
    }

    setActiveQuiz({
      subject: sample.subject,
      title: sample.title,
      difficulty: difficulty,
      questions: quizQuestions,
    });

    setActivePage("quiz");

    showToast(
      "Backend unavailable. Showing demo quiz instead.",
      "warning"
    );
  }
};

  const handleCompleteQuiz = (summary) => {
    const newSession = {
      id: 's_' + Date.now(),
      subject: summary.subject,
      title: summary.title,
      date: 'Just now',
      questions: summary.questions,
      difficulty: summary.difficulty,
      score: summary.score,
      time: summary.time
    };
    setSessions((prev) => [newSession, ...prev]);
  };

  const handleDeleteSession = (id) => {
    setSessions((prev) => prev.filter((s) => s.id !== id));
    showToast('Session deleted.', 'info');
  };

  return (
    <div className="app-root">
      {/* Background Orbs */}
      <div className="ambient-bg" aria-hidden="true">
        <div className="ambient-orb orb-1"></div>
        <div className="ambient-orb orb-2"></div>
        <div className="ambient-orb orb-3"></div>
      </div>

      {/* Floating Header Navbar */}
      {activePage !== 'auth' && (
        <Navbar
          activePage={activePage}
          setActivePage={setActivePage}
          theme={theme}
          toggleTheme={toggleTheme}
          toggleProfileDropdown={() => setIsDropdownOpen(!isDropdownOpen)}
          user={user}
        />
      )}

      {/* Profile Dropdown */}
      <ProfileDropdown
        isOpen={isDropdownOpen}
        openProfileSection={openProfileSection}
        onSignOut={handleSignOut}
        user={user}
      />

      {/* Profile Panel Drawer */}
      <ProfilePanel
        isOpen={isProfilePanelOpen}
        activeSection={profileSection}
        closePanel={() => setIsProfilePanelOpen(false)}
        theme={theme}
        toggleTheme={toggleTheme}
        user={user}
        setUser={handleUpdateUser}
        showToast={showToast}
      />

      {/* Loading Overlay when generating AI quiz */}
      {isGenerating && (
        <div className="loading-overlay">
          <div className="loading-card">
            <div className="loading-orb">
              <span className="text-2xl font-bold">AI</span>
            </div>
            <div className="loading-title">Generating Mastery Quiz</div>
            <div className="loading-sub">Analyzing concepts and structuring questions...</div>

            <div className="loading-steps">
              <div className={`lstep ${genStep >= 1 ? (genStep > 1 ? 'done' : 'active') : ''}`}>
                <div className="lstep-dot"></div>
                <span>Parsing note tokens and extracting key concepts</span>
              </div>
              <div className={`lstep ${genStep >= 2 ? (genStep > 2 ? 'done' : 'active') : ''}`}>
                <div className="lstep-dot"></div>
                <span>Synthesizing multiple-choice questions &amp; distractor options</span>
              </div>
              <div className={`lstep ${genStep >= 3 ? 'active' : ''}`}>
                <div className="lstep-dot"></div>
                <span>Building 3D flashcard study deck</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main View Router */}
      {activePage === 'auth' && (
        <Auth
          onLogin={handleLogin}
          showToast={showToast}
        />
      )}

      {activePage === 'studio' && (
        <Studio
          onStartQuiz={handleStartQuiz}
          showToast={showToast}
          SAMPLES={SAMPLES}
        />
      )}

      {activePage === 'quiz' && (
        <Quiz
          quizData={activeQuiz}
          onCompleteQuiz={handleCompleteQuiz}
          onReturnStudio={() => setActivePage('studio')}
          onViewFlashcards={() => setActivePage('flashcards')}
          showToast={showToast}
        />
      )}

      {activePage === 'dashboard' && (
        <Dashboard
          sessions={sessions}
          onStartNewQuiz={() => setActivePage('studio')}
          onRetakeSession={(session) => {
            handleStartQuiz({
              topicKey: 'cs',
              difficulty: session.difficulty,
              questionCount: session.questions,
              customText: session.title
            });
          }}
          onDeleteSession={handleDeleteSession}
          onViewFlashcards={() => setActivePage('flashcards')}
          stats={{
            totalQuizzesCompleted: sessions.length,
            avgAccuracy: Math.round(
              sessions.reduce((acc, s) => acc + s.score, 0) / (sessions.length || 1)
            ),
            cardsMastered: flashcards.filter((c) => c.mastered).length
          }}
        />
      )}

      {activePage === 'flashcards' && (
        <Flashcards
          flashcards={flashcards}
          setFlashcards={setFlashcards}
          showToast={showToast}
        />
      )}

      {/* Toast Notifications */}
      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  );
}
