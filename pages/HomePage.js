const { expect } = require('@playwright/test');
const BasePage = require('./BasePage');

class HomePage extends BasePage {
    constructor(page, baseUrl) {
        super(page);
        this.baseUrl = baseUrl;

        this.originField = page.getByRole('combobox', { name: 'Where from?' });
        this.destinationField = page.getByRole('combobox', { name: 'Where to?' });
        this.tripTypeButton = page.getByRole('button', { name: /round trip|one way/i });
        this.oneWayOption = page.getByRole('option', { name: 'One way' });
        this.getStartedButton = page.getByRole('button', { name: 'Get started' }).first();
        this.heroHeading = page.getByRole('heading', { name: /Skip Baggage Claim/i });
        this.firstAutocompleteSuggestion = page.getByRole('option').first();
    }

    async goto() {
        await this.navigate(this.baseUrl);
        await this.acceptCookiesIfPresent();
        await expect(this.heroHeading).toBeVisible();
        await expect(this.getStartedButton).toBeDisabled();
    }

    async selectOneWayShipment() {
        await this.tripTypeButton.click();
        await this.oneWayOption.click();
        await expect(this.tripTypeButton).toContainText('One way');
    }

    async fillOriginAddress(address) {
        await this.originField.fill(address);
        await expect(this.firstAutocompleteSuggestion).toBeVisible({ timeout: 15000 });
        await this.firstAutocompleteSuggestion.click();
        await expect(this.originField).not.toHaveValue('');
    }

    async fillDestinationAddress(address) {
        await this.destinationField.fill(address);
        await expect(this.firstAutocompleteSuggestion).toBeVisible({ timeout: 15000 });
        await this.firstAutocompleteSuggestion.click();
        await expect(this.destinationField).not.toHaveValue('');
    }

    async startQuote({ shipmentType, origin, destination }) {
        if (/one[- ]way/i.test(shipmentType)) {
            await this.selectOneWayShipment();
        }

        await this.fillOriginAddress(origin);
        await this.fillDestinationAddress(destination);
        await expect(this.getStartedButton).toBeEnabled();
        await this.getStartedButton.click();
    }


}

module.exports = HomePage;
