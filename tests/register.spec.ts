import { test, expect } from '../support';
// import { LoginPage } from '../pages/login.page';
// import { Navbar } from '../pages/navbar'

// import { DashPage } from '../pages/dash.page'

import { faker } from '@faker-js/faker'

// import { RegisterPage } from '../pages/register.page'
// import { Toast } from '../pages/toast'

import { Mission } from '../support/types'

import { cleanAndInsertMission, cleanMission } from '../support/db'


// let loginPage: LoginPage
// let dashPage: DashPage
// let registerPage: RegisterPage
// let navbar: Navbar
// let toast: Toast

test.beforeEach(async ({ app }) => {
  // loginPage = new LoginPage(page)
  // dashPage = new DashPage(page)
  // registerPage = new RegisterPage(page)

  // navbar = new Navbar(page)
  // toast = new Toast(page)
  //    await loginPage.goto()
  await app.loginPage.goto()
  await app.loginPage.login('buzz@lunarpass.dev', 'pwd123')


})

test('deve cadastrar uma nova missão', async ({ app }) => {

  const mission: Mission = {
    id: 'LP-0128A',
    rocket: 'Starship',
    baseId: 'aurora',
    departureDate: '2030-01-07',
    returnDate: '2030-01-14',
    price: 1000.00
  }

  await cleanMission(mission)
  // const loginPage = new LoginPage(page)
  // const registerPage = new RegisterPage(page)
  // const dashPage = new DashPage(page)
  // const navbar = new Navbar(page)
  // const toast = new Toast(page)

  // loginPage.goto()
  // loginPage.login('buzz@lunarpass.dev', 'pwd123')
  //  await page.waitForTimeout(10_000) //nao use como estratégia 
  //await expect(navbar.logout).toBeVisible({ timeout: 10_000 })

  await app.dashPage.addButton.click()
  await expect(app.registerPage.title).toBeVisible()
  await app.registerPage.submit(mission)

  await expect(app.toast.message).toContainText('A nova missão foi adicionada ao catálogo e já está disponível para reservas.')
});


test('não deve cadastrar com código de missão incorreto', async ({ app }) => {

  const mission: Mission = {
    id: faker.string.alphanumeric({ length: { min: 5, max: 5 }, casing: 'upper' }),
    rocket: 'Starship',
    baseId: 'aurora',
    departureDate: '2030-01-07',
    returnDate: '2030-01-14',
    price: 1000.00
  }

  // const loginPage = new LoginPage(page)
  // const registerPage = new RegisterPage(page)
  // const dashPage = new DashPage(page)
  // const navbar = new Navbar(page)
  // const toast = new Toast(page)

  // loginPage.goto()
  // loginPage.login('buzz@lunarpass.dev', 'pwd123')
  //  await page.waitForTimeout(10_000) //nao use como estratégia 
  await expect(app.navbar.logout).toBeVisible({ timeout: 10_000 })

  await app.dashPage.addButton.click()
  await expect(app.registerPage.title).toBeVisible()
  await app.registerPage.submit(mission)

  await expect(app.registerPage.alert).toContainText('Use o formato LP-0000')
});


test('não deve cadastrar com código duplicado', async ({ app }) => {

  const mission: Mission = {
    id: 'LP-DUP01',
    rocket: 'Starship',
    baseId: 'orion',
    departureDate: '2030-01-07',
    returnDate: '2030-01-14',
    price: 500.00
  }

  await cleanAndInsertMission(mission)
  await expect(app.navbar.logout).toBeVisible({ timeout: 10_000 })

  await app.dashPage.addButton.click()
  await expect(app.registerPage.title).toBeVisible()
  await app.registerPage.submit(mission)

  await expect(app.registerPage.alert).toContainText('Já existe uma missão com este ID.')
});