import React, { useState } from 'react';
import {
  Layers,
  Search,
  CheckCircle2,
  RotateCcw,
  Star,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Sparkles,
  BookOpen
} from 'lucide-react';

export default function Flashcards({ flashcards, setFlashcards, showToast }) {
  const [filterTopic, setFilterTopic] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentCardIdx, setCurrentCardIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Filter cards
  const filteredCards = flashcards.filter((card) => {
    const matchesSearch =
      card.front.toLowerCase().includes(searchTerm.toLowerCase()) ||
      card.back.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTopic = filterTopic === 'all' || card.topic.toLowerCase() === filterTopic.toLowerCase();
    return matchesSearch && matchesTopic;
  });

  const currentCard = filteredCards[currentCardIdx] || filteredCards[0];

  const handleNext = () => {
    setIsFlipped(false);
    if (currentCardIdx < filteredCards.length - 1) {
      setCurrentCardIdx((prev) => prev + 1);
    } else {
      setCurrentCardIdx(0);
    }
  };

  const handlePrev = () => {
    setIsFlipped(false);
    if (currentCardIdx > 0) {
      setCurrentCardIdx((prev) => prev - 1);
    } else {
      setCurrentCardIdx(filteredCards.length - 1);
    }
  };

  const toggleMastered = (cardId) => {
    setFlashcards((prev) =>
      prev.map((c) => (c.id === cardId ? { ...c, mastered: !c.mastered } : c))
    );
    showToast('Updated flashcard mastery status!', 'info');
  };

  const toggleBookmarked = (cardId) => {
    setFlashcards((prev) =>
      prev.map((c) => (c.id === cardId ? { ...c, bookmarked: !c.bookmarked } : c))
    );
  };

  const topicsList = ['all', ...new Set(flashcards.map((c) => c.topic))];
  const masteredCount = flashcards.filter((c) => c.mastered).length;

  return (
    <div className="fc-main page">
      <div className="container">
        {/* Header */}
        <div className="fc-page-header">
          <div>
            <h1 className="fc-page-title">Flashcard Study Decks</h1>
            <p className="fc-page-sub">Interactive flashcard revision powered by space repetition.</p>
          </div>
          <div className="fc-header-actions">
            <div className="fc-progress-badge">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>
                {masteredCount} of {flashcards.length} Cards Mastered
              </span>
            </div>
          </div>
        </div>

        {/* Toolbar */}
        <div className="fc-toolbar">
          <div className="fc-search">
            <Search className="w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search flashcards by term or definition..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="fc-filter-tabs">
            {topicsList.map((t) => (
              <button
                key={t}
                className={`fc-filter-tab ${filterTopic === t ? 'active' : ''}`}
                onClick={() => {
                  setFilterTopic(t);
                  setCurrentCardIdx(0);
                  setIsFlipped(false);
                }}
              >
                {t === 'all' ? 'All Topics' : t}
              </button>
            ))}
          </div>
        </div>

        {/* 3D Card Viewer */}
        {currentCard ? (
          <div className="fc-viewer">
            <div className="fc-card-wrap" onClick={() => setIsFlipped(!isFlipped)}>
              <div className={`fc-card ${isFlipped ? 'flipped' : ''}`}>
                {/* Front */}
                <div className="fc-front">
                  <span className="fc-face-tag">{currentCard.topic} • Question</span>
                  <div className="fc-face-text">{currentCard.front}</div>
                  <div className="fc-hint">
                    <HelpCircle className="w-3.5 h-3.5" /> Click card to flip answer
                  </div>
                </div>

                {/* Back */}
                <div className="fc-back">
                  <span className="fc-face-tag">{currentCard.topic} • Answer</span>
                  <div className="fc-face-text">{currentCard.back}</div>
                  <div className="fc-hint">
                    <Sparkles className="w-3.5 h-3.5 text-indigo-400" /> Key Concept
                  </div>
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="fc-viewer-controls">
              <button className="btn btn-ghost btn-sm" onClick={handlePrev}>
                <ChevronLeft className="w-4 h-4" /> Prev
              </button>

              <span className="fc-counter">
                {currentCardIdx + 1} / {filteredCards.length}
              </span>

              <button className="btn btn-ghost btn-sm" onClick={handleNext}>
                Next <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="fc-action-row">
              <button
                className={`fc-action-btn fc-bookmark ${currentCard.bookmarked ? 'active' : ''}`}
                onClick={() => toggleBookmarked(currentCard.id)}
              >
                <Star className="w-4 h-4" />
                <span>{currentCard.bookmarked ? 'Bookmarked' : 'Bookmark'}</span>
              </button>

              <button
                className="fc-action-btn fc-master"
                onClick={() => toggleMastered(currentCard.id)}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{currentCard.mastered ? 'Mastered ✓' : 'Mark as Mastered'}</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="fc-empty" style={{ display: 'block' }}>
            <div className="fc-empty-icon">
              <Layers className="w-10 h-10 text-indigo-400" />
            </div>
            <h3>No Flashcards Found</h3>
            <p>Try clearing your search query or subject filters.</p>
          </div>
        )}

        {/* Deck Grid */}
        <div className="fc-list-header">
          <h2 className="fc-list-title">
            <BookOpen className="w-5 h-5 text-indigo-400" /> All Deck Cards
          </h2>
          <span className="fc-count-badge">{filteredCards.length} Cards</span>
        </div>

        <div className="fc-grid">
          {filteredCards.map((card, idx) => (
            <div
              key={card.id}
              className="fc-item"
              onClick={() => {
                setCurrentCardIdx(idx);
                setIsFlipped(false);
                window.scrollTo({ top: 180, behavior: 'smooth' });
              }}
            >
              <div className="fc-item-header">
                <span className="fc-item-tag">{card.topic}</span>
                <div className="fc-item-actions">
                  <button
                    className={`fc-item-icon-btn ${card.bookmarked ? 'bookmarked' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleBookmarked(card.id);
                    }}
                  >
                    <Star className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="fc-item-q">{card.front}</div>
              <div className="fc-item-a">{card.back}</div>

              <div
                className={`fc-item-status ${card.mastered ? 'mastered' : 'review'}`}
              ></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
