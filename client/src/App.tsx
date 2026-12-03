import { useState } from 'react';
import { LoginPage } from './components/LoginPage';
import { DashboardPage } from './components/DashboardPage';
import { CreateTopicPage } from './components/CreateTopicPage';
import { TopicDetailPage } from './components/TopicDetailPage';
import {type UserSession } from './api';

type PageView = 'login' | 'dashboard' | 'create-topic' | 'topic-detail';

export function App() {
  const [currentUser, setCurrentUser] = useState<UserSession | null>(() => {
    const saved = localStorage.getItem('floor18_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [currentPage, setCurrentPage] = useState<PageView>(() =>
    localStorage.getItem('floor18_user') ? 'dashboard' : 'login'
  );
  const [selectedTopicId, setSelectedTopicId] = useState<number | null>(null);

  const handleLoginSuccess = (user: UserSession) => {
    localStorage.setItem('floor18_user', JSON.stringify(user));
    setCurrentUser(user);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('floor18_user');
    setCurrentUser(null);
    setSelectedTopicId(null);
    setCurrentPage('login');
  };

  const handleSelectTopic = (topicId: number) => {
    setSelectedTopicId(topicId);
    setCurrentPage('topic-detail');
  };

  if (!currentUser || currentPage === 'login') {
    return <LoginPage onLoginSuccess={handleLoginSuccess} />;
  }

  if (currentPage === 'create-topic') {
    return (
      <CreateTopicPage
        currentUser={currentUser}
        onBack={() => setCurrentPage('dashboard')}
        onSubmitSuccess={() => setCurrentPage('dashboard')}
      />
    );
  }

  if (currentPage === 'topic-detail' && selectedTopicId !== null) {
    return (
      <TopicDetailPage
        topicId={selectedTopicId}
        currentUser={currentUser}
        onBack={() => {
          setSelectedTopicId(null);
          setCurrentPage('dashboard');
        }}
      />
    );
  }

  return (
    <DashboardPage
      currentUser={currentUser}
      onLogout={handleLogout}
      onCreateTopic={() => setCurrentPage('create-topic')}
      onSelectTopic={handleSelectTopic}
    />
  );
}

export default App;