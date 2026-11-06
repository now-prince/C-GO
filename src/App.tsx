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
import { ElectronicsPage } from './pages/ElectronicsPage';
import { ElectronicsSectionPage } from './pages/ElectronicsSectionPage';
import { ElectronicsTopicPage } from './pages/ElectronicsTopicPage';
import { ElectronicsNumericalPage } from './pages/ElectronicsNumericalPage';
import { ElectronicsPYQPage } from './pages/ElectronicsPYQPage';
import { ElectronicsDifferencesPage } from './pages/ElectronicsDifferencesPage';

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
            <Route
              path="/electronics/differences"
              element={<ElectronicsDifferencesPage />}
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </ProgressProvider>
  );
}

export default App;
