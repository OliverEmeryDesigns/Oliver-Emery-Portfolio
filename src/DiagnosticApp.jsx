import { useEffect, useState } from 'react';
import './diagnostic.css';
import HomeScreen from './screens/HomeScreen';
import CategoryScreen from './screens/CategoryScreen';
import FollowUpScreen from './screens/FollowUpScreen';
import ResultScreen from './screens/ResultScreen';
import ModulesScreen from './screens/ModulesScreen';
import ModuleDetailScreen from './screens/ModuleDetailScreen';
import ShareScreen from './screens/ShareScreen';
import ShopScreen from './screens/ShopScreen';

const SCREENS = {
  home: HomeScreen,
  categories: CategoryScreen,
  followUp: FollowUpScreen,
  result: ResultScreen,
  modules: ModulesScreen,
  moduleDetail: ModuleDetailScreen,
  share: ShareScreen,
  shop: ShopScreen,
};

export default function DiagnosticApp({ embedded = false, resetSignal = 0 } = {}) {
  const [screen, setScreen] = useState('home');
  const [history, setHistory] = useState([]);
  const [categoryId, setCategoryId] = useState(null);
  const [result, setResult] = useState(null);
  const [selectedModuleId, setSelectedModuleId] = useState(null);

  useEffect(() => {
    if (resetSignal > 0) {
      setScreen('home');
      setHistory([]);
      setCategoryId(null);
      setResult(null);
      setSelectedModuleId(null);
    }
  }, [resetSignal]);

  useEffect(() => {
    if (embedded) return undefined;
    const previousTitle = document.title;
    const theme = document.querySelector('meta[name="theme-color"]');
    const previousTheme = theme?.getAttribute('content');

    document.title = 'Amazon Stack · Diagnostic';
    theme?.setAttribute('content', '#121214');
    document.body.classList.add('diag-open');

    return () => {
      document.title = previousTitle;
      if (previousTheme) theme?.setAttribute('content', previousTheme);
      document.body.classList.remove('diag-open');
    };
  }, [embedded]);

  const navigate = (next, payload = {}) => {
    setHistory((h) => [...h, { screen, categoryId, result, selectedModuleId }]);
    if (payload.categoryId !== undefined) setCategoryId(payload.categoryId);
    if (payload.result !== undefined) setResult(payload.result);
    if (payload.selectedModuleId !== undefined) setSelectedModuleId(payload.selectedModuleId);
    setScreen(next);
  };

  const goBack = () => {
    const prev = history[history.length - 1];
    if (!prev) {
      setScreen('home');
      setHistory([]);
      return;
    }
    setHistory((h) => h.slice(0, -1));
    setScreen(prev.screen);
    setCategoryId(prev.categoryId);
    setResult(prev.result);
    setSelectedModuleId(prev.selectedModuleId);
  };

  const reset = () => {
    setScreen('home');
    setHistory([]);
    setCategoryId(null);
    setResult(null);
    setSelectedModuleId(null);
  };

  const Screen = SCREENS[screen];
  const showBack = screen !== 'home';

  return (
    <div className="app">
      <Screen
        navigate={navigate}
        goBack={goBack}
        reset={reset}
        showBack={showBack}
        categoryId={categoryId}
        result={result}
        selectedModuleId={selectedModuleId}
      />
    </div>
  );
}
