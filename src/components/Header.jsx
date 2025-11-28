import React from 'react';
import { useTranslation } from 'react-i18next';

const Header = ({ onAddNote }) => {
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'en' ? 'ua' : 'en');
  };

  return (
    <header>
      <h1>{t('app_title')}</h1>
      <div className="controls">
        <button onClick={toggleLanguage}>
          {t('change_lang')}: {i18n.language ? i18n.language.toUpperCase() : 'EN'}
        </button>
        <button className="btn-add" onClick={onAddNote}>
          {t('add_note')}
        </button>
      </div>
    </header>
  );
};

export default Header;