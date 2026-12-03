import { useEffect } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { ProgressProvider } from './context/ProgressContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { EnglishOverviewPage } from './pages/EnglishOverviewPage';
import { ElectronicsPage } from './pages/ElectronicsPage';
import { SectionPage } from './pages/SectionPage';
import { TopicPage } from './pages/TopicPage';
import { QuestionBankPage } from './pages/QuestionBankPage';
import { RevisionPage } from './pages/RevisionPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function App() {
  return (
    <ProgressProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/english" element={<EnglishOverviewPage />} />
            <Route
              path="/english/section/:sectionId"
              element={<SectionPage />}
            />
            <Route path="/english/topic/:topicId" element={<TopicPage />} />
            <Route path="/english/questions" element={<QuestionBankPage />} />
            <Route path="/english/revision" element={<RevisionPage />} />
            <Route path="/electronics" element={<ElectronicsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </ProgressProvider>
  );
}

export default App;
