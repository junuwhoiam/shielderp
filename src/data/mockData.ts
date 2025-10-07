import { faker } from '@faker-js/faker';
import { Party, Product, Invoice, InvoiceItem, PurchaseBill, Payment } from '../types';

// Generate mock parties
const createRandomParty = (): Party => ({
    id: faker.string.uuid(),
    name: faker.person.fullName(),
    phone: faker.phone.number(),
    balance: faker.number.int({ min: -50000, max: 50000 }),
    type: faker.helpers.arrayElement(['customer', 'supplier']),
});

export const MOCK_PARTIES: Party[] = faker.helpers.multiple(createRandomParty, {
    count: 30,
});


// Generate mock products
const createRandomProduct = (): Product => ({
    id: faker.string.uuid(),
    name: faker.commerce.productName(),
    sellingPrice: parseFloat(faker.commerce.price({ min: 100, max: 5000 })),
    buyingPrice: parseFloat(faker.commerce.price({ min: 50, max: 4000 })),
    stock: faker.number.int({ min: 0, max: 200 }),
    hsnCode: faker.string.alphanumeric(8).toUpperCase(),
});

export const MOCK_PRODUCTS: Product[] = faker.helpers.multiple(createRandomProduct, {
    count: 50,
});

// Generate mock invoices
const createRandomInvoice = (): Invoice => {
    const party = faker.helpers.arrayElement(MOCK_PARTIES.filter(p => p.type === 'customer'));
    const items: InvoiceItem[] = faker.helpers.multiple(() => {
        const product = faker.helpers.arrayElement(MOCK_PRODUCTS);
        return {
            id: faker.string.uuid(),
            productId: product.id,
            productName: product.name,
            quantity: faker.number.int({ min: 1, max: 5 }),
            rate: product.sellingPrice,
            tax: faker.helpers.arrayElement([0, 5, 12, 18]),
        };
    }, { count: faker.number.int({ min: 1, max: 4 }) });

    const totalAmount = items.reduce((acc, item) => {
        const itemTotal = item.quantity * item.rate;
        return acc + itemTotal + (itemTotal * (item.tax / 100));
    }, 0);

    const invoiceDate = faker.date.past({ years: 1 });
    const dueDate = faker.date.future({ refDate: invoiceDate });

    return {
        id: faker.string.uuid(),
        invoiceNumber: `INV-${faker.string.numeric(5)}`,
        partyId: party.id,
        partyName: party.name,
        invoiceDate: invoiceDate,
        dueDate: dueDate,
        items: items,
        totalAmount: totalAmount,
        status: faker.helpers.arrayElement(['Paid', 'Due', 'Overdue']),
        discount: { type: 'flat', value: 0 },
    };
};

export const MOCK_INVOICES: Invoice[] = faker.helpers.multiple(createRandomInvoice, {
    count: 45,
});

// Generate mock purchase bills
const createRandomPurchaseBill = (): PurchaseBill => {
    const party = faker.helpers.arrayElement(MOCK_PARTIES.filter(p => p.type === 'supplier'));
    const items: InvoiceItem[] = faker.helpers.multiple(() => {
        const product = faker.helpers.arrayElement(MOCK_PRODUCTS);
        return {
            id: faker.string.uuid(),
            productId: product.id,
            productName: product.name,
            quantity: faker.number.int({ min: 1, max: 10 }),
            rate: product.buyingPrice, // Use buying price
            tax: faker.helpers.arrayElement([0, 5, 12, 18]),
        };
    }, { count: faker.number.int({ min: 1, max: 5 }) });

    const totalAmount = items.reduce((acc, item) => {
        const itemTotal = item.quantity * item.rate;
        return acc + itemTotal + (itemTotal * (item.tax / 100));
    }, 0);

    const billDate = faker.date.past({ years: 1 });
    const dueDate = faker.date.future({ refDate: billDate });

    return {
        id: faker.string.uuid(),
        billNumber: `BILL-${faker.string.numeric(6)}`,
        partyId: party.id,
        partyName: party.name,
        billDate: billDate,
        dueDate: dueDate,
        items: items,
        totalAmount: totalAmount,
        status: faker.helpers.arrayElement(['Paid', 'Due', 'Overdue']),
    };
};

export const MOCK_PURCHASE_BILLS: PurchaseBill[] = faker.helpers.multiple(createRandomPurchaseBill, {
    count: 35,
});

// Generate mock payments
const createRandomPayment = (): Payment => {
    const type = faker.helpers.arrayElement(['in', 'out'] as const);
    const party = faker.helpers.arrayElement(
        MOCK_PARTIES.filter(p => (type === 'in' ? p.type === 'customer' : p.type === 'supplier'))
    );

    return {
        id: faker.string.uuid(),
        type: type,
        partyId: party.id,
        partyName: party.name,
        date: faker.date.past({ years: 1 }),
        amount: faker.number.int({ min: 500, max: 20000 }),
        method: faker.helpers.arrayElement(['Cash', 'Bank', 'UPI']),
    };
};

export const MOCK_PAYMENTS: Payment[] = faker.helpers.multiple(createRandomPayment, {
    count: 60,
});
