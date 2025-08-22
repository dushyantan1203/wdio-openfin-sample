import {browser} from '@wdio/globals'

describe('My Login application', () => {
    it('should login with valid credentials', async () => {
        const wins = await browser.getWindowHandles();
        console.log(wins);
        await browser.switchWindow('Hello OpenFin');
        await $('#cpu-info').click()
        // await expect(SecurePage.flashAlert).toHaveText(
        //     expect.stringContaining('You logged into a secure area!'))
    })
})

