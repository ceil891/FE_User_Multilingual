import React from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import { I18nextProvider } from 'react-i18next';
import i18n from './i18n';
import { router } from './app/routes';
import { LearningLanguageProvider } from './state/LearningLanguageContext';
import './styles/tokens.css';
import './styles.css';
import './category.css';

ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><I18nextProvider i18n={i18n}><LearningLanguageProvider><RouterProvider router={router}/></LearningLanguageProvider></I18nextProvider></React.StrictMode>);
