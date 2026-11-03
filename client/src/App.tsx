import { useState, useEffect } from 'react';
import { LoginPage } from './components/LoginPage';
import { DashboardPage } from './components/DashboardPage';
import { CreateTopicPage } from './components/CreateTopicPage';
import { TopicDetailPage } from './components/TopicDetailPage';
import './App.css';

type ViewState = 'login' | 'dashboard' | 'create-topic' | 'topic-detail';

function App() {
  const [currentView, setCurrentView] = useState<ViewState>('login');

  // เพิ่ม useEffect นี้: ทุกครั้งที่ currentView เปลี่ยน ให้เลื่อนจอกลับไปบนสุดทันที
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView]);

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

  if (currentView === 'topic-detail') {
    return (
      <TopicDetailPage 
        onBack={() => setCurrentView('dashboard')} 
      />
    );
  }

  return (
    <DashboardPage
      onLogout={() => setCurrentView('login')}
      onCreateTopic={() => setCurrentView('create-topic')}
      onSelectTopic={() => setCurrentView('topic-detail')}
    />
  );
}

export default App;