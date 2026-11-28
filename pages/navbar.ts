import { Page, Locator } from '@playwright/test'

export class Navbar {

    readonly page: Page
    readonly logout: Locator

    constructor(page: Page) {
        this.page = page
        this.logout = page.getByRole('button', { name: 'Sair' })
    }

}

//Faça uma analise na estrutura do meu teste. O que eu quero e entender como podemos flexibilizar o uso da camada de page objects criando uma extensao do função "test" do playwright