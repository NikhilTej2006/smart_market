// Mock Data for the Application

const mockProducts = [
    {
        id: '1',
        name: 'Organic Apples',
        price: 4.99,
        category: 'Fruits',
        stock: 45,
        image: 'fresh red apples',
        inStock: true
    },
    {
        id: '2',
        name: 'Whole Grain Bread',
        price: 3.49,
        category: 'Bakery',
        stock: 12,
        image: 'artisan whole grain bread',
        inStock: true
    },
    {
        id: '3',
        name: 'Greek Yogurt',
        price: 5.99,
        category: 'Dairy',
        stock: 8,
        image: 'greek yogurt bowl',
        inStock: true
    },
    {
        id: '4',
        name: 'Wild Salmon Fillet',
        price: 14.99,
        category: 'Seafood',
        stock: 3,
        image: 'fresh salmon fillet',
        inStock: true
    },
    {
        id: '5',
        name: 'Organic Quinoa',
        price: 7.99,
        category: 'Grains',
        stock: 25,
        image: 'quinoa grains bowl',
        inStock: true
    },
    {
        id: '6',
        name: 'Extra Virgin Olive Oil',
        price: 12.99,
        category: 'Oils',
        stock: 18,
        image: 'olive oil bottle',
        inStock: true
    },
    {
        id: '7',
        name: 'Free Range Eggs',
        price: 6.49,
        category: 'Dairy',
        stock: 32,
        image: 'brown eggs carton',
        inStock: true
    },
    {
        id: '8',
        name: 'Almond Butter',
        price: 9.99,
        category: 'Spreads',
        stock: 2,
        image: 'almond butter jar',
        inStock: true
    },
    {
        id: '9',
        name: 'Fresh Spinach',
        price: 3.99,
        category: 'Vegetables',
        stock: 0,
        image: 'fresh spinach leaves',
        inStock: false
    },
    {
        id: '10',
        name: 'Premium Coffee Beans',
        price: 15.99,
        category: 'Beverages',
        stock: 22,
        image: 'coffee beans bag',
        inStock: true
    }
];

const mockSalesData = [
    { name: 'Mon', sales: 4200 },
    { name: 'Tue', sales: 5100 },
    { name: 'Wed', sales: 4800 },
    { name: 'Thu', sales: 6200 },
    { name: 'Fri', sales: 7500 },
    { name: 'Sat', sales: 8900 },
    { name: 'Sun', sales: 6800 }
];

const mockProductSalesData = [
    { product: 'Apples', sales: 245 },
    { product: 'Bread', sales: 198 },
    { product: 'Yogurt', sales: 167 },
    { product: 'Salmon', sales: 89 },
    { product: 'Coffee', sales: 312 }
];

const mockCategoryData = [
    { name: 'Fruits', value: 28 },
    { name: 'Dairy', value: 22 },
    { name: 'Bakery', value: 18 },
    { name: 'Beverages', value: 15 },
    { name: 'Others', value: 17 }
];

const mockInventory = [
    { id: '1', product: 'Organic Apples', stock: 45, status: 'healthy', category: 'Fruits' },
    { id: '2', product: 'Whole Grain Bread', stock: 12, status: 'low', category: 'Bakery' },
    { id: '3', product: 'Greek Yogurt', stock: 8, status: 'low', category: 'Dairy' },
    { id: '4', product: 'Wild Salmon Fillet', stock: 3, status: 'critical', category: 'Seafood' },
    { id: '5', product: 'Organic Quinoa', stock: 25, status: 'healthy', category: 'Grains' },
    { id: '6', product: 'Extra Virgin Olive Oil', stock: 18, status: 'healthy', category: 'Oils' },
    { id: '7', product: 'Almond Butter', stock: 2, status: 'critical', category: 'Spreads' },
    { id: '8', product: 'Fresh Spinach', stock: 0, status: 'critical', category: 'Vegetables' }
];
