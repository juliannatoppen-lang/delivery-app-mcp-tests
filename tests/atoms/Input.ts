import { Locator, expect } from '@playwright/test'

export class Input {
  readonly locator: Locator

  constructor(locator: Locator) {
    this.locator = locator
  }

  async fill(value: string) {
    await this.locator.fill(value)
  }

  async checkVisible() {
    await expect(this.locator).toBeVisible()
  }
}
