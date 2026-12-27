import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import ChatHistoryDrawer from './components/ChatHistoryDrawer.jsx';
import OnboardingTour from './components/OnboardingTour.jsx';
import PreviewFlow from './pages/PreviewFlow.jsx';
import DescribeBusiness from './pages/DescribeBusiness.jsx';
import Chat from './pages/Chat.jsx';
import Results from './pages/Results.jsx';
import SharedReport from './pages/SharedReport.jsx';
import Learn from './pages/Learn.jsx';
import { useAuth } from './hooks/useAuth.js';
import { authedFetch } from './api.js';

const ONBOARDING_SEEN_KEY = 'mm-onboarding-seen';

async function submitApplication(fields, conversationId, onProgress) {
  onProgress?.('saving');
  const createRes = await authedFetch('/api/applications', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...fields, conversationId }),
  });
  const application = await createRes.json();
  if (!createRes.ok) throw new Error(application.error || 'Failed to save application');

  onProgress?.('matching');
  const matchRes = await authedFetch(`/api/match/${application.id}`, { method: 'POST' });
  const matchData = await matchRes.json();
  if (!matchRes.ok) throw new Error(matchData.error || 'Failed to compute matches');
  return matchData;
}

export default function App() {
  // Public shared report: no auth, no app chrome.
  const sharedMatch = typeof window !== 'undefined' && window.location.pathname.match(/^\/shared\/([a-f0-9]+)\/?$/);
  if (sharedMatch) return <SharedReport token={sharedMatch[1]} />;

  return <AuthedApp />;
}

function AuthedApp() {
  const { user, loading, signInWithGoogle, signOut } = useAuth();
  const [stage, setStage] = useState('describe'); // 'describe' | 'chat' | 'results'
  const [initialDescription, setInitialDescription] = useState('');
  const [resumeConversationId, setResumeConversationId] = useState(null);
  const [results, setResults] = useState(null);
  const [conversationId, setConversationId] = useState(null);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [historyError, setHistoryError] = useState(null);
  const [tourOpen, setTourOpen] = useState(false);

  // Auto-open the guided walkthrough once for a signed-in owner who hasn't
  // seen it yet (checked server-side so it stays dismissed on any device),
  // falling back to a local flag so a failed fetch can't cause a repeat
  // popup on every load.
  useEffect(() => {
    if (!user || stage !== 'describe') return;
    if (localStorage.getItem(ONBOARDING_SEEN_KEY) === '1') return;
    let cancelled = false;
    authedFetch('/api/me/prefs')
      .then((r) => (r.ok ? r.json() : null))
      .then((prefs) => {
        if (cancelled || !prefs) return;
        if (prefs.onboardingSeen) {
          localStorage.setItem(ONBOARDING_SEEN_KEY, '1');
        } else {
          setTourOpen(true);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  function closeTour() {
    setTourOpen(false);
    localStorage.setItem(ONBOARDING_SEEN_KEY, '1');
    if (user) authedFetch('/api/me/onboarding-seen', { method: 'POST' }).catch(() => {});
  }

  function handleStart(description) {
    setInitialDescription(description);
    setResumeConversationId(null);
    setConversationId(null);
    setStage('chat');
  }

  async function finalizeApplication(fields, chatConversationId, onProgress) {
    const data = await submitApplication(fields, chatConversationId, onProgress);
    setConversationId(chatConversationId);
    setResults(data);
    setStage('results');
    return data;
  }

  function startOver() {
    setStage('describe');
    setInitialDescription('');
    setResumeConversationId(null);
    setResults(null);
    setConversationId(null);
    setHistoryOpen(false);
  }

  async function handleSelectConversation(id) {
    setHistoryError(null);
    try {
      const res = await authedFetch(`/api/conversations/${id}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load that conversation');
      if (data.results) {
        setResults(data.results);
        setConversationId(id);
        setStage('results');
        setHistoryOpen(false);
        return;
      }
      if (data.status !== 'complete') {
        // In-progress interview: resume it in the chat.
        setInitialDescription('');
        setResumeConversationId(id);
        setConversationId(id);
        setStage('chat');
        setHistoryOpen(false);
        return;
      }
      throw new Error('This conversation has no results to show yet');
    } catch (err) {
      setHistoryError(err.message);
    }
  }

  if (loading) {
    return (
      <div className="hero">
        <div className="spinner" />
      </div>
    );
  }

  // A real, standalone page (own URL, works signed in or out), not a tab
  // bolted onto the main flow.
  if (typeof window !== 'undefined' && window.location.pathname.replace(/\/$/, '') === '/learn') {
    return (
      <>
        <a href="#main" className="skip-link">Skip to main content</a>
        <Header
          stage="learn"
          user={user}
          onSignOut={signOut}
          onOpenTour={() => setTourOpen(true)}
          onLogoClick={() => { window.location.href = '/'; }}
        />
        <main className="main" id="main">
          <Learn />
        </main>
        <Footer />
        <OnboardingTour open={tourOpen} onClose={closeTour} />
      </>
    );
  }

  if (!user) {
    return (
      <>
        <a href="#main" className="skip-link">Skip to main content</a>
        <Header stage="describe" onOpenTour={() => setTourOpen(true)} />
        <main className="main" id="main">
          <PreviewFlow onSignIn={signInWithGoogle} />
        </main>
        <Footer />
        <OnboardingTour open={tourOpen} onClose={closeTour} />
      </>
    );
  }

  return (
    <>
      <a href="#main" className="skip-link">Skip to main content</a>
      <Header
        stage={stage}
        onLogoClick={stage !== 'describe' ? startOver : undefined}
        user={user}
        onSignOut={signOut}
        onOpenHistory={() => setHistoryOpen(true)}
        onOpenTour={() => setTourOpen(true)}
      />
      <OnboardingTour open={tourOpen} onClose={closeTour} />
      <ChatHistoryDrawer
        open={historyOpen}
        onClose={() => setHistoryOpen(false)}
        onSelect={handleSelectConversation}
        onNewChat={startOver}
      />
      {historyError && (
        <div className="page" style={{ paddingBottom: 0 }}>
          <div className="alert alert-danger">{historyError}</div>
        </div>
      )}
      <main className="main" id="main">
        <div className="stage-transition" key={stage}>
          {stage === 'describe' && <DescribeBusiness onStart={handleStart} />}
          {stage === 'chat' && (
            <Chat
              key={resumeConversationId || 'new'}
              initialDescription={initialDescription}
              resumeConversationId={resumeConversationId}
              onComplete={finalizeApplication}
            />
          )}
          {stage === 'results' && results && (
            <Results
              results={results}
              conversationId={conversationId}
              onResultsUpdate={(next) => setResults((prev) => ({ ...prev, ...next }))}
            />
          )}
        </div>
      </main>
      {stage !== 'chat' && <Footer />}
    </>
  );
}
