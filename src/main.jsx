import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/fira-code/400.css'
import '@fontsource/fira-code/600.css'
import '@fontsource/fira-code/700.css'
// import './index.css'
import './styles/main.scss'
import App from './App.jsx'

/* Cursor spotlight effect */
document.addEventListener("mousemove", (event) => {
    let elem = document.querySelector('.cursor-glow');
    if (elem) {
        // Hitung offset dynamically berdasarkan ukuran actual element
        // let offsetX = elem.offsetWidth / 2;
        // let offsetY = elem.offsetHeight / 2;
        // let mousex = event.clientX - offsetX;
        // let mousey = event.clientY - offsetY;
        // elem.style.left = mousex + 'px';
        // elem.style.top = mousey + 'px';
        elem.style.translate = `${event.clientX}px ${event.clientY}px`;
    }
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)