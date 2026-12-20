import { test, expect } from '@playwright/test'
import { LoginPage } from '../pages/login-page'
import { faker } from '@faker-js/faker/locale/en'
import { PASSWORD, USERNAME } from '../../config/env-data'

let loginPage: LoginPage

test.beforeEach(async ({ page }) => {
  loginPage = new LoginPage(page)
  await loginPage.open()
})

test('signIn button disabled when incorrect data inserted', async () => {
  await loginPage.usernameField.fill(faker.lorem.word(2))
  await loginPage.passwordField.fill(faker.lorem.word(7))
  await loginPage.signInButton.checkDisabled()
})

test('1. login with correct credentials and verify order creation page', async () => {
  const orderPage = await loginPage.signIn(USERNAME, PASSWORD)
  await orderPage.checkOrderPageElements()
})

test('2. login and create order successfully', async () => {
  const orderPage = await loginPage.signIn(USERNAME, PASSWORD)
  await orderPage.createOrder(
    faker.person.firstName(),
    faker.phone.number({ style: 'international' }),
    faker.lorem.words(3),
  )
  await orderPage.checkOrderCreated()
})

test('3. login and verify validation errors on order creation', async () => {
  const orderPage = await loginPage.signIn(USERNAME, PASSWORD)
  await orderPage.nameField.fill('a')
  await orderPage.phoneField.fill('123')
  await expect(orderPage.usernameError).toBeVisible()
  await expect(orderPage.phoneError).toBeVisible()
  await orderPage.createOrderButton.checkDisabled()
})

test('4. login and logout from order page', async () => {
  const orderPage = await loginPage.signIn(USERNAME, PASSWORD)
  await orderPage.logout()
  await loginPage.signInButton.checkVisible()
})
