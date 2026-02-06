# BlogFlow - Блог на Laravel + React

Полнофункциональный блог с REST API на Laravel и SPA-фронтендом на React TypeScript.

## 🚀 Быстрый запуск (Docker)

### Шаги запуска:

1. **Клонирование репозитория:**
```bash
git clone <repository-url>
cd blogflow
Настройка окружения:

bash
# Копируем файл окружения
cp backend/.env.example backend/.env
Запуск контейнеров:

bash
# Запускаем все сервисы в фоновом режиме
docker-compose -f backend/docker-compose.yml up -d
Установка зависимостей бэкенда:

bash
# Входим в контейнер бэкенда
docker exec -it blogflow-backend sh

# Внутри контейнера:
composer install
php artisan key:generate
Настройка базы данных:

bash
# Выполняем миграции
php artisan migrate

# Заполняем базу тестовыми данными
php artisan db:seed
Запуск фронтенда:

bash
# Открываем новое окно терминала
cd frontend

# Устанавливаем зависимости
npm install

# Запускаем дев-сервер
npm run dev