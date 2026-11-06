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
import { ReadingsListPage } from './pages/ReadingsListPage';
import { ReadingDetailPage } from './pages/ReadingDetailPage';
import { VocabularyPage } from './pages/VocabularyPage';
import { ReportWritingPage } from './pages/ReportWritingPage';
import { LetterWritingPage } from './pages/LetterWritingPage';
import { ElectronicsPage } from './pages/ElectronicsPage';
import { ElectronicsSectionPage } from './pages/ElectronicsSectionPage';
import { ElectronicsTopicPage } from './pages/ElectronicsTopicPage';
import { ElectronicsNumericalPage } from './pages/ElectronicsNumericalPage';
import { ElectronicsPYQPage } from './pages/ElectronicsPYQPage';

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
            <Route path="/english/readings" element={<ReadingsListPage />} />
            <Route
              path="/english/readings/:readingId"
              element={<ReadingDetailPage />}
            />
            <Route path="/english/vocabulary" element={<VocabularyPage />} />
            <Route
              path="/english/report-writing"
              element={<ReportWritingPage />}
            />
            <Route
              path="/english/letter-writing"
              element={<LetterWritingPage />}
            />
            <Route path="/electronics" element={<ElectronicsPage />} />
            <Route
              path="/electronics/section/:sectionId"
              element={<ElectronicsSectionPage />}
            />
            <Route
              path="/electronics/topic/:topicId"
              element={<ElectronicsTopicPage />}
            />
            <Route
              path="/electronics/numerical-practice"
              element={<ElectronicsNumericalPage />}
            />
            <Route path="/electronics/pyqs" element={<ElectronicsPYQPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </ProgressProvider>
  );
}

export default App;
