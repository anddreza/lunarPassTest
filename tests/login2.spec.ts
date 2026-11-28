import { test, expect } from '../support';
// import { LoginPage } from '../pages/login.page'
// import { Navbar } from '../pages/navbar'

//deixa de ser uma const e pode acessar em todos os blocos 
// let loginPage: LoginPage
// let navbar: Navbar

test.beforeEach(async ({ app }) => {
    // loginPage = new LoginPage(page)
    // navbar = new Navbar(page)

    await app.loginPage.goto()
})
test('deve autenticar no controle de missões', async ({ app }) => {

    await app.loginPage.login('buzz@lunarpass.dev', 'pwd123')

   // await page.waitForTimeout(3000);
    await expect(app.navbar.logout).toBeVisible({timeout: 10_000})
    
});


test('não deve autenticar com senha incorreta', async ({ app }) => {

    // const loginPage = new LoginPage(page)

//    await loginPage.goto()
    await app.loginPage.login('buzz@lunarpass.dev', 'pwd1231')

    //a forma como o curso ensina
  //  const alert = page.locator('p[role=alert]')
    await expect(app.loginPage.alert).toHaveText('E-mail ou senha inválidos.')

});

test('não deve autenticar com email não cadastrado', async ({ app }) => {

    //const loginPage = new LoginPage(page)

    //await loginPage.goto()
    await app.loginPage.login('buz1z@lunarpass.dev', 'pwd123')


    //a forma como o curso ensina a testar o email não cadastrado
   // const alert = page.locator('p[role=alert]')
    await expect(app.loginPage.alert).toHaveText('E-mail ou senha inválidos.')

});


test('não deve autenticar quando a senha não é informada', async ({ app }) => {

//    const loginPage = new LoginPage(page)

  //  await loginPage.goto()
    await app.loginPage.login('buz1z@lunarpass.dev', '')


    //a forma como o curso ensina a testar o email não cadastrado
    //const alert = page.locator('p[role=alert]')
    await expect(app.loginPage.alert).toHaveText('Informe a senha')

});

test('não deve autenticar quando o email não é informado', async ({ app }) => {

    //const loginPage = new LoginPage(page)

    //await loginPage.goto()
    await app.loginPage.login('', 'pwd123')


    //a forma como o curso ensina a testar o email não cadastrado
   // const alert = page.locator('p[role=alert]')
    await expect(app.loginPage.alert).toHaveText('Informe um e-mail válido')

});

test('não deve autenticar quando não preencho os campos', async ({ app }) => {

    //const loginPage = new LoginPage(page)

    //await loginPage.goto()
    await app.loginPage.login('', '')


    //a forma como o curso ensina a testar o email não cadastrado
 //   const alert = page.locator('p[role=alert]')
    await expect(app.loginPage.alert).toHaveText('Informe um e-mail válido')

});


