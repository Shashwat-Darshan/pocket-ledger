const request = require('supertest');
const app = require('../app');
const mongoose = require('mongoose');
const Transaction = require('../models/Transaction');

// Variable to store the ID of the transaction we create
let transactionId;

// 1. SETUP
beforeAll(async () => {
    await mongoose.disconnect();
    const testURI = process.env.MONGO_URI || "mongodb+srv://1111:1111@pocketledgercluster.ql6rqkx.mongodb.net/pocket-ledger-test?retryWrites=true&w=majority";
    await mongoose.connect(testURI);
});

// 2. CLEANUP (Safety Net)
afterAll(async () => {
    await Transaction.deleteMany({});
    await mongoose.connection.close();
});

describe('Pocket Ledger API Tests', () => {
    
    // Test 1: POST (Create)
    it('should create a new transaction', async () => {
        const res = await request(app).post('/transactions').send({
            description: "Test Money to Delete",
            amount: 500,
            category: "Bills",
            type: "expense"
        });

        expect(res.statusCode).toBe(201);
        
        // SAVE THE ID so we can use it in the next test
        transactionId = res.body.data._id;
    });

    // Test 2: GET (Read)
    it('should show the transaction we just created', async () => {
        const res = await request(app).get('/transactions');
        expect(res.statusCode).toBe(200);
        expect(res.body.count).toBeGreaterThan(0);
    });

    // Test 3: DELETE (The new part!)
    it('should delete the transaction by ID', async () => {
        // We use the ID we saved in Test 1
        const res = await request(app).delete(`/transactions/${transactionId}`);
        
        expect(res.statusCode).toBe(200);
        expect(res.body.success).toBe(true);
    });

    // Test 4: Verify Deletion
    it('should return 404 if we try to find it again', async () => {
        const res = await request(app).get(`/transactions/${transactionId}`);
        expect(res.statusCode).toBe(404);
    });
});