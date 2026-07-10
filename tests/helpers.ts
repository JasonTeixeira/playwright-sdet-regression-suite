import type { Page } from '@playwright/test';
import { users } from '../fixtures/users';
import type { ProductKey } from '../fixtures/productExpectations';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { HeaderComponent } from '../pages/HeaderComponent';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';

export async function loginAsStandardUser(page: Page): Promise<{
  productsPage: ProductsPage;
  header: HeaderComponent;
}> {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(users.standard.username, users.standard.password);

  const productsPage = new ProductsPage(page);
  await productsPage.expectLoaded();

  return {
    productsPage,
    header: new HeaderComponent(page),
  };
}

export async function addProductAndOpenCart(page: Page, product: ProductKey): Promise<{
  productsPage: ProductsPage;
  header: HeaderComponent;
  cartPage: CartPage;
}> {
  const { productsPage, header } = await loginAsStandardUser(page);
  await productsPage.addToCart(product);
  await header.openCart();

  const cartPage = new CartPage(page);
  await cartPage.expectLoaded();

  return { productsPage, header, cartPage };
}

export async function startCheckoutWithProduct(page: Page, product: ProductKey): Promise<{
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
}> {
  const { cartPage } = await addProductAndOpenCart(page, product);
  await cartPage.checkout();

  const checkoutPage = new CheckoutPage(page);
  await checkoutPage.expectInformationStep();

  return { cartPage, checkoutPage };
}
