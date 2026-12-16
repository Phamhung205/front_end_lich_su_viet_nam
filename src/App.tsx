import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/home/HomePage';
import HistoryPage from './pages/history/HistoryPage';
import HistoryDetailPage from './pages/history/HistoryDetailPage';
import FiguresPage from './pages/figures/FiguresPage';
import FigureDetailPage from './pages/figures/FigureDetailPage';
import MapPage from './pages/map/MapPage';
import MuseumPage from './pages/museum/MuseumPage';
import LearningPage from './pages/learning/LearningPage';
import QuizPage from './pages/learning/QuizPage';
import AiPage from './pages/ai/AiPage';
import LoginPage from './pages/auth/LoginPage';
import CreditsPage from './pages/CreditsPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route index element={<HomePage />} />
            <Route path="lich-su" element={<HistoryPage />} />
            <Route path="lich-su/:slug" element={<HistoryDetailPage />} />
            <Route path="nhan-vat" element={<FiguresPage />} />
            <Route path="nhan-vat/:slug" element={<FigureDetailPage />} />
            <Route path="ban-do" element={<MapPage />} />
            <Route path="bao-tang" element={<MuseumPage />} />
            <Route path="hoc-tap" element={<LearningPage />} />
            <Route path="thu-thach" element={<QuizPage />} />
            <Route path="tro-ly-ai" element={<AiPage />} />
            <Route path="dang-nhap" element={<LoginPage />} />
            <Route path="nguon-anh" element={<CreditsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
