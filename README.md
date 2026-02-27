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
endpoint: `POST /hello`
полный URL: `http://localhost:8080/hello`

## проверка через curl

### успешный запрос

```bash
curl -X POST "http://localhost:8080/hello" \
  -H "Content-Type: text/plain" \
  --data "cot"
```

Ожидаемый JSON-ответ:

```json
{"message":"Hello, cot"}
```

### Ошибка (пустое имя)

```bash
curl -X POST "http://localhost:8080/hello" \
  -H "Content-Type: text/plain" \
  --data " "
```

Ожидаемый JSON-ответ:

```json
{"error":"Введите имя"}
```

## остановить сервер Ctrl + C.
