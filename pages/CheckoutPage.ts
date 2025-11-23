import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Checkout Page Object Model
 * Handles interactions with the checkout page
 */
export class CheckoutPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to checkout page
   */
  async navigate(): Promise<void> {
    await this.goto('/checkout');
    await this.waitForPageLoad();
  }

  /**
   * Fill first name
   */
  async fillFirstName(firstName: string): Promise<void> {
    await this.page.getByRole('textbox', { name: 'First name *' }).first().fill(firstName);
  }

  /**
   * Fill last name
   */
  async fillLastName(lastName: string): Promise<void> {
    await this.page.getByRole('textbox', { name: 'Last name *' }).first().fill(lastName);
  }

  /**
   * Fill email
   */
  async fillEmail(email: string): Promise<void> {
    await this.page.getByRole('textbox', { name: 'Email address *' }).first().fill(email);
  }

  /**
   * Fill phone
   */
  async fillPhone(phone: string): Promise<void> {
    await this.page.getByRole('textbox', { name: 'Phone *' }).first().fill(phone);
  }

  /**
   * Fill address
   */
  async fillAddress(address: string): Promise<void> {
    await this.page.getByRole('textbox', { name: 'Street address *' }).first().fill(address);
  }

  /**
   * Fill city
   */
  async fillCity(city: string): Promise<void> {
    await this.page.getByRole('textbox', { name: 'Town / City *' }).first().fill(city);
  }

  /**
   * Fill postcode
   */
  async fillPostcode(postcode: string): Promise<void> {
    await this.page.getByRole('textbox', { name: 'Postcode / ZIP *' }).first().fill(postcode);
  }

  /**
   * Fill all required billing fields
   */
  async fillBillingDetails(details: {
    firstName?: string;
    lastName?: string;
    email?: string;
    phone?: string;
    address?: string;
    city?: string;
    postcode?: string;
  }): Promise<void> {
    if (details.firstName) await this.fillFirstName(details.firstName);
    if (details.lastName) await this.fillLastName(details.lastName);
    if (details.email) await this.fillEmail(details.email);
    if (details.phone) await this.fillPhone(details.phone);
    if (details.address) await this.fillAddress(details.address);
    if (details.city) await this.fillCity(details.city);
    if (details.postcode) await this.fillPostcode(details.postcode);
  }

  /**
   * Get field value (for persistence testing)
   */
  async getFieldValue(field: 'firstName' | 'lastName' | 'email' | 'phone' | 'address' | 'city' | 'postcode'): Promise<string> {
    let input;
    switch (field) {
      case 'firstName':
        input = this.page.getByRole('textbox', { name: 'First name *' }).first();
        break;
      case 'lastName':
        input = this.page.getByRole('textbox', { name: 'Last name *' }).first();
        break;
      case 'email':
        input = this.page.getByRole('textbox', { name: 'Email address *' }).first();
        break;
      case 'phone':
        input = this.page.getByRole('textbox', { name: 'Phone *' }).first();
        break;
      case 'address':
        input = this.page.getByRole('textbox', { name: 'Street address *' }).first();
        break;
      case 'city':
        input = this.page.getByRole('textbox', { name: 'Town / City *' }).first();
        break;
      case 'postcode':
        input = this.page.getByRole('textbox', { name: 'Postcode / ZIP *' }).first();
        break;
    }
    
    return await input.inputValue();
  }

  /**
   * Place order (submit checkout form)
   */
  async placeOrder(): Promise<void> {
    await this.page.getByRole('button', { name: 'Place order' }).click();
    await this.wait(2000); // Wait for validation or next step
  }

  /**
   * Click on heading (e.g., "Ship to a different address?")
   */
  async clickHeading(headingName: string): Promise<void> {
    await this.page.getByRole('heading', { name: headingName }).click();
  }

  /**
   * Click on country selector
   */
  async clickCountrySelector(): Promise<void> {
    await this.page.getByRole('combobox', { name: 'Country / Region' }).click();
  }

  /**
   * Verify error message is visible
   */
  async verifyErrorMessage(message: string): Promise<void> {
    const errorText = this.page.getByText(message).first();
    await errorText.waitFor({ state: 'visible', timeout: 10000 });
  }


  /**
   * Verify alert is visible (for successful submission)
   */
  async verifyAlertVisible(): Promise<void> {
    const alert = this.page.getByRole('alert').first();
    await alert.waitFor({ state: 'visible', timeout: 10000 });
  }

  /**
   * Verify option is visible (e.g., in dropdown)
   */
  async verifyOptionVisible(optionName: string): Promise<void> {
    const option = this.page.getByRole('option', { name: optionName });
    await option.waitFor({ state: 'visible', timeout: 5000 });
  }

  /**
   * Validate form fields are visible
   */
  async validateFormFieldsVisible(): Promise<void> {
    await this.page.getByRole('textbox', { name: 'First name *' }).first().waitFor({ state: 'visible', timeout: 10000 });
    await this.page.getByRole('textbox', { name: 'Email address *' }).first().waitFor({ state: 'visible', timeout: 10000 });
    await this.page.getByRole('textbox', { name: 'Street address *' }).first().waitFor({ state: 'visible', timeout: 10000 });
  }
}

