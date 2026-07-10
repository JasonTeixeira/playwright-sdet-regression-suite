import { expect, test } from '@playwright/test';
import { checkoutErrors, checkoutUsers } from '../fixtures/checkoutData';
import { startCheckoutWithProduct } from './helpers';

test.describe('Checkout', () => {
  test('@negative @checkout checkout requires first name', async ({ page }) => {
    const { checkoutPage } = await startCheckoutWithProduct(page, 'backpack');
    await checkoutPage.continue();
    await checkoutPage.expectError(checkoutErrors.missingFirstName);
  });

  test('@negative @checkout checkout requires last name', async ({ page }) => {
    const { checkoutPage } = await startCheckoutWithProduct(page, 'backpack');
    await checkoutPage.firstNameInput.fill(checkoutUsers.valid.firstName);
    await checkoutPage.continue();
    await checkoutPage.expectError(checkoutErrors.missingLastName);
  });

  test('@negative @checkout checkout requires postal code', async ({ page }) => {
    const { checkoutPage } = await startCheckoutWithProduct(page, 'backpack');
    await checkoutPage.firstNameInput.fill(checkoutUsers.valid.firstName);
    await checkoutPage.lastNameInput.fill(checkoutUsers.valid.lastName);
    await checkoutPage.continue();
    await checkoutPage.expectError(checkoutErrors.missingPostalCode);
  });

  test('@regression @checkout valid checkout reaches overview', async ({ page }) => {
    const { checkoutPage } = await startCheckoutWithProduct(page, 'backpack');
    await checkoutPage.fillInformation(
      checkoutUsers.valid.firstName,
      checkoutUsers.valid.lastName,
      checkoutUsers.valid.postalCode,
    );
    await checkoutPage.continue();
    await checkoutPage.expectOverviewStep();
  });

  test('@regression @checkout overview shows selected item', async ({ page }) => {
    const { checkoutPage } = await startCheckoutWithProduct(page, 'backpack');
    await checkoutPage.fillInformation(
      checkoutUsers.valid.firstName,
      checkoutUsers.valid.lastName,
      checkoutUsers.valid.postalCode,
    );
    await checkoutPage.continue();
    await checkoutPage.expectOverviewStep();
    await checkoutPage.expectOverviewProduct('backpack');
  });

  test('@regression @checkout cancel checkout returns to cart', async ({ page }) => {
    const { checkoutPage } = await startCheckoutWithProduct(page, 'backpack');
    await checkoutPage.cancelButton.click();
    await expect(page).toHaveURL(/.*cart\.html/);
  });

  test('@regression @checkout finish checkout shows confirmation', async ({ page }) => {
    const { checkoutPage } = await startCheckoutWithProduct(page, 'backpack');
    await checkoutPage.fillInformation(
      checkoutUsers.valid.firstName,
      checkoutUsers.valid.lastName,
      checkoutUsers.valid.postalCode,
    );
    await checkoutPage.continue();
    await checkoutPage.finish();
    await checkoutPage.expectComplete();
  });

  test('@regression @checkout checkout complete returns home', async ({ page }) => {
    const { checkoutPage } = await startCheckoutWithProduct(page, 'backpack');
    await checkoutPage.fillInformation(
      checkoutUsers.valid.firstName,
      checkoutUsers.valid.lastName,
      checkoutUsers.valid.postalCode,
    );
    await checkoutPage.continue();
    await checkoutPage.finish();
    await checkoutPage.expectComplete();
    await checkoutPage.backHomeButton.click();
    await expect(page).toHaveURL(/.*inventory\.html/);
  });
});
