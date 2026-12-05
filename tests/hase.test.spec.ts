import { test } from '@playwright/test';
import { FormsPage } from '../Classes/FormsPage';

test.describe('Suite1', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('https://playground.bondaracademy.com')

    })


    test('Tets1', async ({ page }) => {
        const formsLayoutsPage = new FormsPage(page)

        await formsLayoutsPage.navigateToFormPage()
        await formsLayoutsPage.inlineFormSection()
        await formsLayoutsPage.usingTheGridSection()
        await formsLayoutsPage.basicFormSection('Mark Berger', 'Mark@gmail.com', true)
    });

})