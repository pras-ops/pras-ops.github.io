import { useMemo, useEffect, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import PortfolioPage from './components/generated/PortfolioPage';

const TranscriptExtractorPage  = lazy(() => import('./components/TranscriptExtractorPage'));
const LLMPreprocessorPage       = lazy(() => import('./components/LLMPreprocessorPage'));
const FolioflightPage           = lazy(() => import('./components/FolioflightPage'));
const BlogPostPage              = lazy(() => import('./components/BlogPostPage'));
const WebScrapingResiliencePage = lazy(() => import('./components/WebScrapingResiliencePage'));
const StrategicScrapingPage     = lazy(() => import('./components/StrategicScrapingPage'));
const CagPage                   = lazy(() => import('./components/CagPage'));
const BrowserPiiShieldPage      = lazy(() => import('./components/BrowserPiiShieldPage'));
const ScrapeWizardPage          = lazy(() => import('./components/ScrapeWizardPage'));
const WorkWithMePage            = lazy(() => import('./components/WorkWithMePage'));


// Component to handle scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  const generatedComponent = useMemo(() => {
    return (

        <Router>
          <ScrollToTop />
          <Suspense fallback={null}>
            <Routes>
              <Route path="/" element={<PortfolioPage />} />
              <Route path="/transcript-extractor" element={<TranscriptExtractorPage />} />
              <Route path="/llm-preprocessor" element={<LLMPreprocessorPage />} />
              <Route path="/folioflight" element={<FolioflightPage />} />
              <Route path="/cag" element={<CagPage />} />
              <Route path="/browser-pii-shield" element={<BrowserPiiShieldPage />} />
              <Route path="/scrape-wizard" element={<ScrapeWizardPage />} />
              <Route path="/blog/chrome-web-store-review" element={<BlogPostPage />} />
              <Route path="/blog/web-scraping-resilience" element={<WebScrapingResiliencePage />} />
              <Route path="/blog/strategic-web-scraping" element={<StrategicScrapingPage />} />
              <Route path="/work-with-me" element={<WorkWithMePage />} />
            </Routes>
          </Suspense>
        </Router>

    );
  }, []);

  return generatedComponent;
}

export default App;
