import { Page } from '@playwright/test'
import { OrderPage } from './order-page'
import { SERVICE_URL } from '../../config/env-data'
import { Input } from '../atoms/Input'
import { Button } from '../atoms/Button'

export class LoginPage {
  readonly page: Page
  readonly url: string = SERVICE_URL
  readonly signInButton: Button
  readonly usernameField: Input
  readonly passwordField: Input

  constructor(page: Page) {
    this.page = page
    this.signInButton = new Button(page.getByTestId('signIn-button'))
    this.usernameField = new Input(page.getByTestId('username-input'))
    this.passwordField = new Input(page.getByTestId('password-input'))
  }

  async open() {
    await this.page.goto(this.url)
  }

  async signIn(username: string, password: string) {
    await this.usernameField.fill(username)
    await this.passwordField.fill(password)
    await this.signInButton.click()
    return new OrderPage(this.page)
  }
}
