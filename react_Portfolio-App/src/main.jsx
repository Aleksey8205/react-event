import { createRoot } from 'react-dom/client';
import './app.css';
import Portfolio from './Portfolio'; 

createRoot(document.getElementById('root')).render(
  <div>
  <h1>Portfolio App</h1>
  <Portfolio />
</div>
);