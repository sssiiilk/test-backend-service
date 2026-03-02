# Backend сервис `/hello`

Локальный backend-сервис на Node.js + Express, который принимает HTTP POST-запрос и возвращает JSON-ответ.

## Что нужно установить
- Node.js 
- npm

Проверка установки:
```bash
node -v
npm -v
```

## Как запустить

1. открыть сначала терминал в папке проекта
2. установить зависимости

```bash
npm install
```

3. запустить сервер

```bash
node server.js
```

## адрес и порт

базовый адрес: `http://localhost:8080`
endpoints: `POST /todos`
          `GET /`

## проверка через curl

### успешный запрос

```bash
curl -X POST "http://localhost:8080/todos" \
  -H "Content-Type: application/json" \
  -d "{\"text\":\"new task\"}"
```

Ожидаемый JSON-ответ:

```json
{"text":"new task"}
```

### вывод всех задач

```bash
curl http://localhost:8080/ 
```

Ожидаемый JSON-ответ:

```json
[{"text":"new task"}]
```

### Ошибка (пустое имя)

```bash
curl -X POST "http://localhost:8080/todos" \
  -H "Content-Type: application/json" \
  -d "{\"text\":\"\"}"
```

Ожидаемый JSON-ответ:

```json
{"error":"Введите задачу"}
```

## остановить сервер Ctrl + C.
