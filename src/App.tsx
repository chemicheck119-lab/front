import { BrowserRouter, Routes, Route } from "react-router-dom";
import pagePaths from "./pagePaths.json";
import WelcomePage from "./pages/WelcomePage";
import OnboardingPage from "./pages/OnboardingPage";
import RecordsPage from "./pages/RecordsPage";
import FeaturesPage from "./pages/FeaturesPage";
import PublicDataPage from "./pages/PublicDataPage";
import TrendsPage from "./pages/TrendsPage";
import IntegratedMainPage from "./pages/IntegratedMainPage";
import AuthenticatedRoute from "./components/auth/AuthenticatedRoute";

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path={pagePaths.home} element={<WelcomePage />} />
        <Route path={pagePaths.onboarding} element={<OnboardingPage />} />
        <Route path={pagePaths.main} element={<AuthenticatedRoute>{(session) => <IntegratedMainPage session={session} />}</AuthenticatedRoute>} />
        <Route path={pagePaths.workspace} element={<AuthenticatedRoute>{(session) => <IntegratedMainPage session={session} />}</AuthenticatedRoute>} />
        <Route path={pagePaths.records} element={<RecordsPage />} />
        <Route path={pagePaths.features} element={<FeaturesPage />} />
        <Route path={pagePaths.publicData} element={<PublicDataPage />} />
        <Route path={pagePaths.trends} element={<TrendsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
