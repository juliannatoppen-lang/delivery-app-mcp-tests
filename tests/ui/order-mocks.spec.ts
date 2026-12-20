import { test, expect } from '@playwright/test'
import { LoginPage } from '../pages/login-page'

const MOCK_JWT =
  'eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJ0ZXN0IiwiZXhwIjo0MDcwOTA4ODAwLCJpYXQiOjE3MDAwMDAwMDB9.sig'

test.describe('Mocked order tests', () => {
  let loginPage: LoginPage

  test.beforeEach(async ({ page }) => {
    await page.route('**/login/student', (route) => route.fulfill({ status: 200, body: MOCK_JWT }))
    loginPage = new LoginPage(page)
    await loginPage.open()
  })

  test('1. Create order (mocked)', async ({ page }) => {
    await page.route('**/orders', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ id: 101, status: 'OPEN', customerName: 'Anna' }),
      }),
    )
    const orderPage = await loginPage.signIn('user', 'pass1234')
    await orderPage.createOrder('Anna', '+3725551234', 'Test')
    await orderPage.checkOrderCreated()
  })

  test('2. Search order OPEN', async ({ page }) => {
    await page.route('**/orders/101', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          id: 101,
          status: 'OPEN',
          customerName: 'Anna',
          customerPhone: '+3725551234',
        }),
      }),
    )
    const orderPage = await loginPage.signIn('user', 'pass1234')
    const statusPage = await orderPage.searchOrder('101')
    await statusPage.checkStatusText('Order has been created')
    await expect(page.getByText('Anna')).toBeVisible()
  })

  test('3. Search order DELIVERED (MCP)', async ({ page }) => {
    await page.route('**/orders/102', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          id: 102,
          status: 'DELIVERED',
          customerName: 'Mart',
          customerPhone: '+3725559876',
        }),
      }),
    )
    const orderPage = await loginPage.signIn('user', 'pass1234')
    const statusPage = await orderPage.searchOrder('102')
    await statusPage.checkStatusText('Order has been delivered')
    await expect(page.getByText('Mart')).toBeVisible()
  })

  test('4. Search order 404 Not Found', async ({ page }) => {
    await page.route('**/orders/999', (route) => route.fulfill({ status: 404 }))
    const orderPage = await loginPage.signIn('user', 'pass1234')
    const statusPage = await orderPage.searchOrder('999')
    await statusPage.checkNotFound()
  })

  test('5. Search order 500 Server Error', async ({ page }) => {
    await page.route('**/orders/500', (route) => route.fulfill({ status: 500 }))
    const orderPage = await loginPage.signIn('user', 'pass1234')
    const statusPage = await orderPage.searchOrder('500')
    await statusPage.checkServerError()
  })
})
