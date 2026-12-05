import { Page, expect } from '@playwright/test';
import { TestData } from '../Helpers/TestData';
import { faker } from '@faker-js/faker';

export class FormsPage {

    readonly page: Page

    constructor(page: Page) {
        this.page = page
    }

    async navigateToFormPage() {

        await this.page.getByTitle('Forms').click()
        await this.page.getByTitle('Form Layouts').click()
    }

    async navigateToDatePickerPage() {

        await this.page.getByTitle('Forms').click()
        await this.page.getByTitle('Datepicker').click()
    }

    async inlineFormSection() {

        const fullName = faker.person.fullName();
        const UserEmail = faker.internet.email();
        const RememberMe = faker.datatype.boolean()

        const inlineForm = this.page.locator('.inline-form-card')
        await inlineForm.getByPlaceholder('Jane Doe').fill(fullName)
        await inlineForm.getByPlaceholder('Email').fill(UserEmail)

        if (RememberMe == true) {
            await inlineForm.getByText('Remember me').check()
        }

        await inlineForm.getByText('Submit').click()

        await expect(inlineForm.getByPlaceholder('Jane Doe')).toHaveValue(fullName)
        await expect(inlineForm.getByPlaceholder('Email')).toHaveValue(UserEmail)

        if (RememberMe == true) {
            await expect(inlineForm.getByText('Remember me')).toBeChecked();
        }

    }

    async usingTheGridSection() {

        const UserEmail = faker.internet.email();
        const UserPassword = faker.internet.password();
        const RadioButtonOption = (['Option 1', 'Option 2'][Math.random() < 0.5 ? 0 : 1]);

        const usingTheGridBox = this.page.locator('nb-card', { hasText: 'Using the Grid' })
        await usingTheGridBox.getByPlaceholder('Email').fill(UserEmail)
        await usingTheGridBox.getByPlaceholder('Password').fill(UserPassword)
        await usingTheGridBox.getByLabel(RadioButtonOption).check({ force: true })
        await usingTheGridBox.getByText('Sign in').click()

        await expect(usingTheGridBox.getByPlaceholder('Email')).toHaveValue(UserEmail)
        await expect(usingTheGridBox.getByPlaceholder('Password')).toHaveValue(UserPassword)
        await expect(usingTheGridBox.getByLabel(RadioButtonOption)).toBeChecked();

    }

    async basicFormSection(email: string, password: string, checkMeOut: boolean) {

        const basicFormBox = this.page.locator('nb-card', { hasText: 'Basic form' })
        await basicFormBox.getByPlaceholder('Email').fill(email)
        await basicFormBox.getByPlaceholder('Password').fill(password)

        if (checkMeOut == true) {
            await basicFormBox.getByLabel('Check me out').check({ force: true })
        }

        await basicFormBox.getByRole('button', { name: 'Submit' }).click()

        await expect(basicFormBox.getByPlaceholder('Email')).toHaveValue(email)
        await expect(basicFormBox.getByPlaceholder('Password')).toHaveValue(password)
        if (checkMeOut == true) {
            await expect(basicFormBox.getByLabel('Check me out')).toBeChecked();
        }
    }

}