import { useEffect } from 'react';
import './index.css';
import './erp.css';

export default function App() {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = `${import.meta.env.BASE_URL}erp-engine.js`;
    script.async = false;
    document.body.appendChild(script);
    return () => script.remove();
  }, []);

  return <div id="root" className="min-h-screen" />;
}
