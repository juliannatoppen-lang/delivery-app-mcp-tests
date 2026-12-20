import { Locator, expect } from '@playwright/test'

export class Button {
  readonly locator: Locator

  constructor(locator: Locator) {
    this.locator = locator
  }

  async click() {
    await this.locator.click()
  }

  async checkVisible() {
    await expect(this.locator).toBeVisible()
  }

  async checkDisabled() {
    await expect(this.locator).toBeDisabled()
  }
}
