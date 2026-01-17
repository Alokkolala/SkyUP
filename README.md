# SKY UP - Startup Portfolio Command Center 🚀

Инновационная платформа для управления стартап-портфолио с HUD-интерфейсом, AI-аналитикой и архитектурой на базе Key-Value Store.

### 🎯 Основные возможности
*   **Real-time System Logger**: Мониторинг всех системных операций в реальном времени через встроенный HUD интерфейс.
*   **AI Analytics**: Глубокая интеграция с Google Gemini для скоринга стартапов, генерации дорожных карт и анализа контента.
*   **KV Architecture**: Гибкая реляционная структура данных поверх Key-Value Store, обеспечивающая высокую производительность и масштабируемость.
*   **Data Ingestion**: Модуль загрузки и анализа документов (PDF, Excel) и сканирования GitHub репозиториев.
*   **Secure Configuration**: Безопасное управление API ключами через базу данных Supabase с автоматическим логированием доступа.

### 🛠️ Технологический стек
*   **Frontend**: React 18.3, Tailwind CSS v4, React Router v7, Framer Motion
*   **Backend**: Hono (Deno Edge Functions), Supabase (Auth, Storage, Database)
*   **AI**: Google Gemini 1.5 Flash

### � Быстрый старт
```bash
# Установка зависимостей
npm install

# Сборка проекта
npm run build
```

### 📁 Структура
*   `src/app` - Основной код приложения (интерфейс, страницы, компоненты)
*   `supabase/functions` - Серверный код (Edge Functions) и бизнес-логика
*   `src/utils` - Утилиты для работы с данными и интеграциями
