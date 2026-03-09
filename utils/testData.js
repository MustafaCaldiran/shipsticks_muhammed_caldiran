const scenarios = {
    challenge: {
        shipmentType: 'One-way',
        origin: '1234 Main Street, Los Angeles, CA, USA',
        destination: '4321 Main St, Miami Lakes, FL, USA',
        itemType: 'Golf Bag (Standard)',
        itemCategory: 'Golf Bags',
        itemSize: 'Standard',
        items: [
            {
                category: 'Golf Bags',
                quantity: 1,
                sizes: ['Standard'],
            },
        ],
        serviceLevel: 'Ground',
        deliveryDate: 'Wednesday, April 8, 2026',
    },
    two_golf_bags_ground: {
        shipmentType: 'One-way',
        origin: '1234 Main Street, Los Angeles, CA, USA',
        destination: '4321 Main St, Miami Lakes, FL, USA',
        items: [
            {
                category: 'Golf Bags',
                quantity: 2,
                sizes: ['Standard', 'Staff/XL'],
            },
        ],
        serviceLevel: 'Ground',
        deliveryDate: 'Wednesday, April 8, 2026',
    },
    golf_and_luggage_ground: {
        shipmentType: 'One-way',
        origin: '1234 Main Street, Los Angeles, CA, USA',
        destination: '4321 Main St, Miami Lakes, FL, USA',
        items: [
            {
                category: 'Golf Bags',
                quantity: 1,
                sizes: ['Standard'],
            },
            {
                category: 'Luggage',
                quantity: 1,
                sizes: ['Checked'],
            },
        ],
        serviceLevel: 'Ground',
        deliveryDate: 'Wednesday, April 8, 2026',
    },
    two_luggage_second_day: {
        shipmentType: 'One-way',
        origin: '1234 Main Street, Los Angeles, CA, USA',
        destination: '4321 Main St, Miami Lakes, FL, USA',
        items: [
            {
                category: 'Luggage',
                quantity: 2,
                sizes: ['Carry On', 'Oversized'],
            },
        ],
        serviceLevel: 'Second Day Express',
        deliveryDate: 'Wednesday, April 8, 2026',
    },
};

const testData = {
    challenge: scenarios.challenge,
    scenarios,
    variations: {
        origins: [
            '1234 Main Street, Los Angeles, CA, USA',
            '100 Universal City Plaza, Universal City, CA, USA',
            '1600 Amphitheatre Parkway, Mountain View, CA, USA',
        ],
        destinations: [
            '4321 Main St, Miami Lakes, FL, USA',
            '1 Ocean Drive, Miami Beach, FL, USA',
            '2450 Biscayne Bay Blvd, Miami, FL, USA',
        ],
        itemTypes: {
            golfBags: ['Standard', 'Staff/XL'],
            luggage: ['Carry On', 'Checked', 'Oversized'],
        },
        serviceLevels: [
            'Ground',
            'Three Day Express',
            'Next Day Express',
            'Second Day Express',
        ],
    },

    invalidData: {
        addresses: [
            'Invalid Address XYZ123',
            '!@#$%^&*()',
            '',
        ],
    },

    timing: {
        autocompleteTimeout: 10000,
        pageLoadTimeout: 30000,
        typingDelay: 50,
    },
    getScenarioEntries(selectedScenarioNames = []) {
        const requestedNames = selectedScenarioNames.filter(Boolean);

        if (requestedNames.length === 0) {
            return Object.entries(this.scenarios);
        }

        return requestedNames.map((name) => {
            const scenario = this.scenarios[name];
            if (!scenario) {
                throw new Error(`Unknown scenario: ${name}`);
            }

            return [name, scenario];
        });
    },
};

module.exports = testData;
