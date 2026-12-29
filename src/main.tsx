import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { MotionProvider } from './motion/MotionProvider';
import { FlavorProvider } from './state/FlavorProvider';
import './styles/base.css';

const root = document.getElementById('root');

if (!root) {
  throw new Error('Elemento #root não encontrado em index.html.');
}

createRoot(root).render(
  <StrictMode>
    <MotionProvider>
      <FlavorProvider>
        <App />
      </FlavorProvider>
    </MotionProvider>
  </StrictMode>,
);
