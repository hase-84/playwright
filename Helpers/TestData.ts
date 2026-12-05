import { faker } from '@faker-js/faker';

export class TestData {

    // COMPLETE USER OBJECT
    static user() {
        return {
            firstName: this.firstName(),
            lastName: this.lastName(),
            fullName: this.fullName(),
            email: this.email(),
            username: this.username(),
            password: this.password(),
            phone: this.phone()
        };
    }

    // PERSONAL INFORMATION
    static firstName() { return faker.person.firstName(); }
    static lastName() { return faker.person.lastName(); }
    static fullName() { return faker.person.fullName(); }
    static middleName() { return faker.person.middleName(); }
    static jobTitle() { return faker.person.jobTitle(); }
    static gender() { return faker.person.gender(); }

    // INTERNET & ACCOUNT INFORMATION
    static email() { return faker.internet.email(); }
    static username() { return faker.internet.username(); }
    static password() { return faker.internet.password(); }
    static url() { return faker.internet.url(); }
    static domain() { return faker.internet.domainName(); }
    static ipv4() { return faker.internet.ipv4(); }
    static userAgent() { return faker.internet.userAgent(); }

    // ADDRESS INFORMATION
    static streetAddress() { return faker.location.streetAddress(); }
    static street() { return faker.location.street(); }
    static city() { return faker.location.city(); }
    static country() { return faker.location.country(); }
    static countryCode() { return faker.location.countryCode(); }
    static zipCode() { return faker.location.zipCode(); }
    static latitude() { return faker.location.latitude(); }
    static longitude() { return faker.location.longitude(); }

    // CONTACT INFORMATION
    static phone() { return faker.phone.number(); }

    // COMPANY INFORMATION
    static companyName() { return faker.company.name(); }
    static companyIndustry() { return faker.company.industry(); }
    static companyPhrase() { return faker.company.catchPhrase(); }

    // NUMBERS
    static randomNumber(min = 1, max = 1000) { return faker.number.int({ min, max }); }
    static randomFloat(min = 1, max = 1000) { return faker.number.float({ min, max }); }
    static boolean() { return faker.datatype.boolean(); }

    // FINANCIAL INFORMATION
    static amount() { return faker.finance.amount(); }
    static currency() { return faker.finance.currencyCode(); }
    static iban() { return faker.finance.iban(); }
    static bic() { return faker.finance.bic(); }

    // DATE & TIME
    static birthdate() { return faker.date.birthdate(); }
    static pastDate() { return faker.date.past(); }
    static futureDate() { return faker.date.future(); }
    static recentDate() { return faker.date.recent(); }
    static soonDate() { return faker.date.soon(); }

    // TEXT GENERATION
    static word() { return faker.lorem.word(); }
    static words(count = 5) { return faker.lorem.words(count); }
    static sentence() { return faker.lorem.sentence(); }
    static paragraph() { return faker.lorem.paragraph(); }
    static paragraphs(count = 3) { return faker.lorem.paragraphs(count); }

    // E-COMMERCE
    static productName() { return faker.commerce.productName(); }
    static product() { return faker.commerce.product(); }
    static productPrice() { return faker.commerce.price(); }
    static productDepartment() { return faker.commerce.department(); }

    // VEHICLE INFORMATION
    static vehicle() { return faker.vehicle.vehicle(); }
    static vehicleManufacturer() { return faker.vehicle.manufacturer(); }
    static vehicleModel() { return faker.vehicle.model(); }
    static vehicleColor() { return faker.vehicle.color(); }

    // COLORS
    static colorName() { return faker.color.human(); }
    static colorHex() { return faker.color.rgb(); }

    // FILE INFORMATION
    static fileName() { return faker.system.fileName(); }
    static fileType() { return faker.system.mimeType(); }

    // RANDOM SELECTION
    static randomElement<T>(items: T[]) { return faker.helpers.arrayElement(items); }
}