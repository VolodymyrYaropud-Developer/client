import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "app_title": "Notes Manager",
      "add_note": "Add Note",
      "edit": "Edit",
      "delete": "Delete",
      "no_notes": "No notes found. Create one!",
      "change_lang": "Language",
      "create_new_note": "Create New Note",
      "edit_note": "Edit Note",
      "title_label": "Title",
      "content_label": "Content",
      "cancel": "Cancel",
      "save": "Save",
      "update": "Update",
      "fill_error": "Please fill in both fields."
    }
  },
  ua: {
    translation: {
      "app_title": "Менеджер Нотаток",
      "add_note": "Додати Нотатку",
      "edit": "Редагувати",
      "delete": "Видалити",
      "no_notes": "Нотаток немає. Створіть нову!",
      "change_lang": "Мова",
      "create_new_note": "Створити Нотатку",
      "edit_note": "Редагувати Нотатку",
      "title_label": "Заголовок",
      "content_label": "Зміст",
      "cancel": "Скасувати",
      "save": "Зберегти",
      "update": "Оновити",
      "fill_error": "Будь ласка, заповніть обидва поля."
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en", 
    interpolation: { escapeValue: false }
  });

export default i18n;