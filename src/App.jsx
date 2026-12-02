import React, { useState, useEffect, useCallback } from 'react';
import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';

const App = () => {
    const [pathname, setPathname] = useState(() => window.location.pathname);

    useEffect(() => {
        const handlePopState = () => {
            setPathname(window.location.pathname);
        };
        window.addEventListener('popstate', handlePopState);
        return () => window.removeEventListener('popstate', handlePopState);
    }, []);

    const navigate = useCallback((toPath, hash = '') => {
        const targetUrl = hash ? `${toPath}${hash}` : toPath;
        if (window.location.pathname !== toPath) {
            window.history.pushState({}, '', targetUrl);
            setPathname(toPath);
        } else if (hash) {
            window.history.replaceState({}, '', targetUrl);
        }

        if (hash) {
            setTimeout(() => {
                const el = document.querySelector(hash);
                if (el) {
                    el.scrollIntoView({ behavior: 'smooth' });
                }
            }, 60);
        } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }, []);

    if (pathname === '/projects') {
        return <ProjectsPage onNavigate={navigate} />;
    }

    return <HomePage onNavigate={navigate} />;
};

export default App;
