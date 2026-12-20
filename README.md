# Delivery App Mocked Tests & Playwright MCP

## Запуск тестов

1. Установите зависимости: `npm install && npx playwright install --with-deps`
2. Скопируйте `env/prod.env.example` в `env/prod.env` и заполните `URL`, `TEST_USERNAME`, `TEST_PASSWORD`.
3. Запуск тестов с моками: `npx playwright test tests/ui/order-mocks.spec.ts`
4. Запуск всех тестов: `npx playwright test`

## Playwright MCP (сценарий DELIVERED)

### Использованный запрос к агенту

> «Используя Playwright MCP, открой приложение доставки, изучи поиск заказа через кнопку Status и страницу заказа `/order/:id`. Помоги добавить компонентный тест в `tests/ui/order-mocks.spec.ts`, подменив ответ `GET **/orders/*` данными заказа со статусом `DELIVERED`, и проверь отображение статуса в интерфейсе.»

### Как MCP помог реализовать кейс DELIVERED

- Через Playwright MCP были проверены локаторы модального окна поиска (`openStatusPopup-button`, `searchOrder-input`, `searchOrder-submitButton`) и структура ответа `GET /orders/{id}`.
- Выяснено, что при статусе `"DELIVERED"` интерфейс отображает текст `"Order has been delivered"` и данные клиента.
- На основе этого реализован `OrderStatusPage` и изолированный тест с моком `page.route` без зависимости от реального заказа на сервере.
