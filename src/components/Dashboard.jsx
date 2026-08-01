import React, { useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import {
  Trophy,
  Target,
  Flame,
  Layers,
  Search,
  MoreVertical,
  Plus,
  RotateCcw,
  Trash2,
  TrendingUp,
  Sparkles
} from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function Dashboard({
  sessions,
  onStartNewQuiz,
  onRetakeSession,
  onDeleteSession,
  onViewFlashcards,
  stats
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [openDropdownId, setOpenDropdownId] = useState(null);

  const filteredSessions = sessions.filter(
    (s) =>
      s.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Chart dataset
  const chartData = {
    labels: ['Session 1', 'Session 2', 'Session 3', 'Session 4', 'Session 5', 'Recent Session'],
    datasets: [
      {
        label: 'Accuracy Score (%)',
        data: [75, 82, 90, 85, 88, stats?.avgAccuracy || 90],
        borderColor: '#6366F1',
        backgroundColor: 'rgba(99, 102, 241, 0.15)',
        tension: 0.4,
        fill: true,
        pointBackgroundColor: '#8B5CF6',
        pointBorderColor: '#fff',
        pointRadius: 5
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.9)',
        titleFont: { family: 'Outfit', size: 13 },
        bodyFont: { family: 'Inter', size: 12 },
        padding: 10,
        borderColor: 'rgba(99, 102, 241, 0.3)',
        borderWidth: 1
      }
    },
    scales: {
      x: {
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { color: '#94A3B8', font: { family: 'Inter', size: 11 } }
      },
      y: {
        min: 0,
        max: 100,
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { color: '#94A3B8', font: { family: 'Inter', size: 11 } }
      }
    }
  };

  return (
    <div className="dash-main page">
      <div className="container">
        {/* Header */}
        <div className="dash-header">
          <div>
            <h1 className="dash-title">Study Dashboard</h1>
            <p className="dash-sub">Track your learning velocity and quiz mastery analytics.</p>
          </div>
          <button className="btn btn-primary" onClick={onStartNewQuiz}>
            <Plus className="w-4 h-4" /> New Quiz Session
          </button>
        </div>

        {/* Stats Grid */}
        <div className="stat-cards-grid">
          <div className="stat-card">
            <div className="stat-icon si-primary">
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <div className="stat-val">{stats?.totalQuizzesCompleted || 14}</div>
              <div className="stat-label">Quizzes Completed</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon si-secondary">
              <Target className="w-6 h-6" />
            </div>
            <div>
              <div className="stat-val">{stats?.avgAccuracy || 88}%</div>
              <div className="stat-label">Average Accuracy</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon si-warning">
              <Flame className="w-6 h-6" />
            </div>
            <div>
              <div className="stat-val">7 Days</div>
              <div className="stat-label">Active Streak 🔥</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon si-accent">
              <Layers className="w-6 h-6" />
            </div>
            <div>
              <div className="stat-val">{stats?.cardsMastered || 142}</div>
              <div className="stat-label">Cards Mastered</div>
            </div>
          </div>
        </div>

        {/* Accuracy Chart */}
        <div className="chart-card">
          <div className="chart-card-header">
            <div>
              <h2 className="chart-title">
                <TrendingUp className="w-5 h-5 text-indigo-400" /> Mastery Velocity Trend
              </h2>
              <span className="chart-sub">Quiz scores over recent study sessions</span>
            </div>
          </div>
          <div className="chart-wrap">
            <Line data={chartData} options={chartOptions} />
          </div>
        </div>

        {/* Sessions Section */}
        <div className="sessions-section">
          <div className="sessions-header">
            <div>
              <h2 className="sessions-title">Recent Quiz Sessions</h2>
              <p className="sessions-sub">Review completed quiz results and flashcard decks.</p>
            </div>
          </div>

          <div className="sessions-toolbar">
            <div className="sessions-search">
              <Search className="w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search sessions by subject or title..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Sessions Grid */}
          <div className="sessions-grid">
            {filteredSessions.map((session) => (
              <div key={session.id} className="session-card">
                <div className="session-card-top">
                  <span className="session-subject">{session.subject}</span>
                  <span className="session-date">{session.date}</span>
                </div>

                <h3 className="session-title">{session.title}</h3>

                <div className="session-pills">
                  <span className="session-pill green">Accuracy: {session.score}%</span>
                  <span className="session-pill">{session.questions} Qs</span>
                  <span className="session-pill">{session.difficulty}</span>
                </div>

                <div className="session-card-actions">
                  <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => onViewFlashcards(session)}
                  >
                    <Layers className="w-3.5 h-3.5" /> Study Cards
                  </button>

                  <div className="session-menu-wrap">
                    <button
                      className="session-menu-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        setOpenDropdownId(openDropdownId === session.id ? null : session.id);
                      }}
                    >
                      <MoreVertical className="w-4 h-4" />
                    </button>

                    {openDropdownId === session.id && (
                      <div className="session-dropdown open">
                        <button
                          className="dropdown-item"
                          onClick={() => {
                            setOpenDropdownId(null);
                            onRetakeSession(session);
                          }}
                        >
                          <RotateCcw className="w-3.5 h-3.5" /> Retake Quiz
                        </button>
                        <button
                          className="dropdown-item danger"
                          onClick={() => {
                            setOpenDropdownId(null);
                            onDeleteSession(session.id);
                          }}
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Delete Session
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
