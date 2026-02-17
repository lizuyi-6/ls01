/**
 * App - 应用入口
 * 虫洞守护者创建 - 重构应用架构
 */

import React, { Suspense, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { useCosmicTheme, applyThemeToDOM } from './stores/cosmic';
import routes from './router/routes';
import './App.css';

const PageLoading = () => (
  <div className="app-loading">
    <div className="app-loading__spinner">🌌</div>
    <div className="app-loading__text">正在加载宇宙...</div>
  </div>
);

const App: React.FC = () => {
  const location = useLocation();
  const currentTheme = useCosmicTheme();

  // 应用主题到DOM
  useEffect(() => {
    applyThemeToDOM(currentTheme);
  }, [currentTheme]);

  // 更新页面标题
  useEffect(() => {
    const route = routes.find((r) => r.path === location.pathname);
    if (route) {
      document.title = route.title;
    }
  }, [location]);

  return (
    <div className={`app app--${currentTheme}`}>
      <Suspense fallback={<PageLoading />}>
        <Routes>
          {routes.map((route) => {
            const Layout = route.layout || React.Fragment;
            return (
              <Route
                key={route.path}
                path={route.path}
                element={
                  <Layout>
                    <route.component />
                  </Layout>
                }
              />
            );
          })}
        </Routes>
      </Suspense>
    </div>
  );
};

export default App;
