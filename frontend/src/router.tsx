import { createBrowserRouter } from 'react-router-dom';
import { AppShell } from './components/common/AppShell';
import { ActivityListPage } from './pages/ActivityListPage';
import { ChildHomePage } from './pages/ChildHomePage';
import { CommunityDetailPage } from './pages/CommunityDetailPage';
import { CommunityListPage } from './pages/CommunityListPage';
import { DrawingConversationPage } from './pages/DrawingConversationPage';
import { DrawingSessionDetailPage } from './pages/DrawingSessionDetailPage';
import { EmotionFinishPage } from './pages/EmotionFinishPage';
import { GuardianHomePage } from './pages/GuardianHomePage';
import { GuardianCheckPage } from './pages/GuardianCheckPage';
import { HandoffPage } from './pages/HandoffPage';
import { MainPage } from './pages/MainPage';
import { ReportDetailPage } from './pages/ReportDetailPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      {
        index: true,
        element: <MainPage />,
      },
      {
        path: 'guardian',
        element: <GuardianHomePage />,
      },
      {
        path: 'child/:childId',
        element: <ChildHomePage />,
      },
      {
        path: 'sessions/:sessionId/draw',
        element: <DrawingConversationPage />,
      },
      {
        path: 'sessions/:sessionId',
        element: <DrawingSessionDetailPage />,
      },
      {
        path: 'sessions/:sessionId/finish',
        element: <EmotionFinishPage />,
      },
      {
        path: 'handoff/:sessionId',
        element: <HandoffPage />,
      },
      {
        path: 'guardian-check/:sessionId',
        element: <GuardianCheckPage />,
      },
      {
        path: 'children/:childId/sessions',
        element: <ActivityListPage />,
      },
      {
        path: 'reports/:reportId',
        element: <ReportDetailPage />,
      },
      {
        path: 'community',
        element: <CommunityListPage />,
      },
      {
        path: 'community/:postId',
        element: <CommunityDetailPage />,
      },
    ],
  },
]);
