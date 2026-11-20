import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { Navbar } from '../pages/navbar'

import { DashPage } from '../pages/dash.page'

import { faker } from '@faker-js/faker'

import { RegisterPage } from '../pages/register.page'
import { Toast } from '../pages/toast'

import { Mission } from '../support/mission'

let loginPage: LoginPage
let dashPage: DashPage
let registerPage: RegisterPage
let navbar: Navbar
let toast: Toast

test.beforeEach(async ({ page }) => {
  loginPage = new LoginPage(page)
  dashPage = new DashPage(page)
  registerPage = new RegisterPage(page)

  navbar = new Navbar(page)
  toast = new Toast(page)
  //    await loginPage.goto()
  loginPage.goto()
  loginPage.login('buzz@lunarpass.dev', 'pwd123')

})

test('deve cadastrar uma nova missão', async ({ page }) => {

  const mission: Mission = {
    id: 'LP-' + faker.string.alphanumeric({ length: { min: 5, max: 5 }, casing: 'upper' }),
    rocket: 'Starship',
    lunarBase: 'aurora',
    departureDate: '2027-01-07',
    returnDate: '14 de jan. de 2027',
    price: '1000'
  }

  // const loginPage = new LoginPage(page)
  // const registerPage = new RegisterPage(page)
  // const dashPage = new DashPage(page)
  // const navbar = new Navbar(page)
  // const toast = new Toast(page)

  // loginPage.goto()
  // loginPage.login('buzz@lunarpass.dev', 'pwd123')
  //  await page.waitForTimeout(10_000) //nao use como estratégia 
  await expect(navbar.logout).toBeVisible({ timeout: 10_000 })

  await dashPage.addButton.click()
  await expect(registerPage.title).toBeVisible()
  await registerPage.submit(mission)

  await expect(toast.message).toContainText('A nova missão foi adicionada ao catálogo e já está disponível para reservas.')
});


test('não deve cadastrar com código de missão incorreto', async ({ page }) => {

  const mission: Mission = {
    id: faker.string.alphanumeric({ length: { min: 5, max: 5 }, casing: 'upper' }),
    rocket: 'Starship',
    lunarBase: 'aurora',
    departureDate: '2027-01-07',
    returnDate: '14 de jan. de 2027',
    price: '1000'
  }

  // const loginPage = new LoginPage(page)
  // const registerPage = new RegisterPage(page)
  // const dashPage = new DashPage(page)
  // const navbar = new Navbar(page)
  // const toast = new Toast(page)

  // loginPage.goto()
  // loginPage.login('buzz@lunarpass.dev', 'pwd123')
  //  await page.waitForTimeout(10_000) //nao use como estratégia 
  await expect(navbar.logout).toBeVisible({ timeout: 10_000 })

  await dashPage.addButton.click()
  await expect(registerPage.title).toBeVisible()
  await registerPage.submit(mission)

  await expect(registerPage.alert).toContainText('Use o formato LP-0000')
});


test('não deve cadastrar com código duplicado', async ({ page }) => {

  const mission: Mission = {
    id: faker.string.alphanumeric({ length: { min: 5, max: 5 }, casing: 'upper' }),
    rocket: 'Starship',
    lunarBase: 'aurora',
    departureDate: '2027-01-07',
    returnDate: '14 de jan. de 2027',
    price: '1000'
  }

  // const loginPage = new LoginPage(page)
  // const registerPage = new RegisterPage(page)
  // const dashPage = new DashPage(page)
  // const navbar = new Navbar(page)
  // const toast = new Toast(page)

  // loginPage.goto()
  // loginPage.login('buzz@lunarpass.dev', 'pwd123')
  //  await page.waitForTimeout(10_000) //nao use como estratégia 
  await expect(navbar.logout).toBeVisible({ timeout: 10_000 })

  await dashPage.addButton.click()
  await expect(registerPage.title).toBeVisible()
  await registerPage.submit(mission)

  await expect(registerPage.alert).toContainText('Use o formato LP-0000')
});