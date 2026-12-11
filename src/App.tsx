import { useEffect } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { ProgressProvider } from './context/ProgressContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ITOverviewPage } from './pages/ITOverviewPage';
import { ITSectionPage } from './pages/ITSectionPage';
import { ITTopicPage } from './pages/ITTopicPage';
import { ITQuestionAnswersPage } from './pages/ITQuestionAnswersPage';
import { ITPYQPage } from './pages/ITPYQPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ProgressProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/it" element={<ITOverviewPage />} />
              <Route path="/it/section/:sectionId" element={<ITSectionPage />} />
              <Route path="/it/topic/:topicId" element={<ITTopicPage />} />
              <Route path="/it/questions" element={<ITQuestionAnswersPage />} />
              <Route path="/it/pyqs" element={<ITPYQPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </ProgressProvider>
    </MotionConfig>
  );
}

export default App;
