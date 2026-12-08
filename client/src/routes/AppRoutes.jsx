import React from 'react';
import HomePage from '../pages/HomePage';
import DirectoryPage from '../pages/DirectoryPage';
import MatrimonialPage from '../pages/MatrimonialPage';
import JobsPage from '../pages/JobsPage';
import HelpPage from '../pages/HelpPage';
import BusinessPage from '../pages/BusinessPage';
import EducationPage from '../pages/EducationPage';
import EventsPage from '../pages/EventsPage';
import AchievementsPage from '../pages/AchievementsPage';
import DashboardPage from '../pages/DashboardPage';
import ProfilePage from '../pages/ProfilePage';
import MessagesPage from '../pages/MessagesPage';
import AdminPage from '../pages/AdminPage';

export const routesConfig = [
  { path: '/', name: 'home', title: 'Home', component: HomePage },
  { path: '/directory', name: 'directory', title: 'Directory', component: DirectoryPage },
  { path: '/matrimonial', name: 'matrimonial', title: 'Matrimonial', component: MatrimonialPage },
  { path: '/jobs', name: 'jobs', title: 'Jobs & Careers', component: JobsPage },
  { path: '/help', name: 'help', title: 'Help & Blood SOS', component: HelpPage },
  { path: '/business', name: 'business', title: 'Business Directory', component: BusinessPage },
  { path: '/education', name: 'education', title: 'Education & Mentors', component: EducationPage },
  { path: '/events', name: 'events', title: 'Community Events', component: EventsPage },
  { path: '/achievements', name: 'achievements', title: 'Achievements Wall', component: AchievementsPage },
  { path: '/dashboard', name: 'dashboard', title: 'Member Dashboard', component: DashboardPage },
  { path: '/profile', name: 'profile', title: 'Member Profile', component: ProfilePage },
  { path: '/messages', name: 'messages', title: 'Messages & Chats', component: MessagesPage },
  { path: '/admin', name: 'admin', title: 'Admin & Moderation', component: AdminPage }
];

export default function AppRoutes({
  currentRoute = 'home',
  navigate,
  lang = 'en',
  user,
  members = [],
  jobs = [],
  matrimonial = [],
  helpCases = [],
  posts = [],
  selectedItem,
  setSelectedItem,
  setActiveModal,
  showToast
}) {
  const commonProps = {
    navigate,
    lang,
    user,
    members,
    jobs,
    matrimonial,
    helpCases,
    posts,
    selectedItem,
    setSelectedItem,
    setActiveModal,
    showToast
  };

  switch (currentRoute) {
    case 'home':
    case '/':
      return <HomePage {...commonProps} />;

    case 'directory':
    case '/directory':
      return <DirectoryPage {...commonProps} />;

    case 'matrimonial':
    case '/matrimonial':
      return <MatrimonialPage {...commonProps} />;

    case 'jobs':
    case '/jobs':
      return <JobsPage {...commonProps} />;

    case 'help':
    case '/help':
      return <HelpPage {...commonProps} />;

    case 'business':
    case '/business':
      return <BusinessPage {...commonProps} />;

    case 'education':
    case '/education':
      return <EducationPage {...commonProps} />;

    case 'events':
    case '/events':
      return <EventsPage {...commonProps} />;

    case 'achievements':
    case '/achievements':
      return <AchievementsPage {...commonProps} />;

    case 'dashboard':
    case '/dashboard':
      return <DashboardPage {...commonProps} />;

    case 'profile':
    case '/profile':
      return <ProfilePage {...commonProps} />;

    case 'messages':
    case '/messages':
      return <MessagesPage {...commonProps} />;

    case 'admin':
    case '/admin':
      return <AdminPage {...commonProps} />;

    default:
      return (
        <div className="py-20 text-center space-y-4">
          <h2 className="text-2xl font-bold text-slate-900 font-serif">404 - Page Not Found</h2>
          <p className="text-xs text-slate-500">The requested community section does not exist.</p>
          <button
            onClick={() => navigate('home')}
            className="px-5 py-2.5 rounded-xl bg-orange-600 text-white font-bold text-xs"
          >
            Back to Home
          </button>
        </div>
      );
  }
}
