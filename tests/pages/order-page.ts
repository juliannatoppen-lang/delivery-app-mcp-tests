import { Locator, Page, expect } from '@playwright/test'
import { Input } from '../atoms/Input'
import { Button } from '../atoms/Button'
import { OrderStatusPage } from './order-status-page'

export class OrderPage {
  readonly statusButton: Button
  readonly nameField: Input
  readonly phoneField: Input
  readonly commentField: Input
  readonly createOrderButton: Button
  readonly logoutButton: Button
  readonly orderCreatedPopup: Locator
  readonly usernameError: Locator
  readonly phoneError: Locator
  readonly searchInput: Input
  readonly searchSubmitButton: Button

  constructor(readonly page: Page) {
    this.statusButton = new Button(page.getByTestId('openStatusPopup-button'))
    this.nameField = new Input(page.getByTestId('username-input'))
    this.phoneField = new Input(page.getByTestId('phone-input'))
    this.commentField = new Input(page.getByTestId('comment-input'))
    this.createOrderButton = new Button(page.getByTestId('createOrder-button'))
    this.logoutButton = new Button(page.getByTestId('logout-button'))
    this.orderCreatedPopup = page.getByTestId('orderSuccessfullyCreated-popup')
    this.usernameError = page.getByTestId('username-input-error')
    this.phoneError = page.getByTestId('phone-input-error')
    this.searchInput = new Input(page.getByTestId('searchOrder-input'))
    this.searchSubmitButton = new Button(page.getByTestId('searchOrder-submitButton'))
  }

  async checkOrderPageElements() {
    await this.statusButton.checkVisible()
    await this.nameField.checkVisible()
    await this.phoneField.checkVisible()
    await this.commentField.checkVisible()
    await this.createOrderButton.checkVisible()
    await this.logoutButton.checkVisible()
  }

  async createOrder(name: string, phone: string, comment = '') {
    await this.nameField.fill(name)
    await this.phoneField.fill(phone)
    if (comment) await this.commentField.fill(comment)
    await this.createOrderButton.click()
  }

  async checkOrderCreated() {
    await expect(this.orderCreatedPopup).toBeVisible()
  }

  async searchOrder(orderId: string) {
    await this.statusButton.click()
    await this.searchInput.fill(orderId)
    await this.searchSubmitButton.click()
    return new OrderStatusPage(this.page)
  }

  async logout() {
    await this.logoutButton.click()
  }
}
