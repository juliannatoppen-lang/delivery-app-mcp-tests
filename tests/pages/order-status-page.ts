import { Locator, Page, expect } from '@playwright/test'

export class OrderStatusPage {
  readonly notFoundTitle: Locator
  readonly serverErrorText: Locator

  constructor(readonly page: Page) {
    this.notFoundTitle = page.getByTestId('orderNotFound-title')
    this.serverErrorText = page.getByText('An unexpected error has occurred')
  }

  async checkStatusText(text: string) {
    await expect(this.page.getByText(text)).toBeVisible()
  }

  async checkNotFound() {
    await expect(this.notFoundTitle).toBeVisible()
  }

  async checkServerError() {
    await expect(this.serverErrorText).toBeVisible()
  }
}
