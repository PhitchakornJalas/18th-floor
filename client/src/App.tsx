import { useState } from 'react';
import { LoginPage } from './components/LoginPage';
import { DashboardPage } from './components/DashboardPage';
import { CreateTopicPage } from './components/CreateTopicPage';
import './App.css';

// กำหนด View state
type ViewState = 'login' | 'dashboard' | 'create-topic';

function App() {
  const [currentView, setCurrentView] = useState<ViewState>('login');

  if (currentView === 'login') {
    return <LoginPage onLoginSuccess={() => setCurrentView('dashboard')} />;
  }

  if (currentView === 'create-topic') {
    return (
      <CreateTopicPage
        onBack={() => setCurrentView('dashboard')}
        onSubmitSuccess={() => setCurrentView('dashboard')}
      />
    );
  }

  return (
    <DashboardPage
      onLogout={() => setCurrentView('login')}
      onCreateTopic={() => setCurrentView('create-topic')}
    />
  );
}

export default App;