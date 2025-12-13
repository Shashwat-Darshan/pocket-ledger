const request = require('supertest');
const app = require('../app');
const mongoose = require('mongoose');
const Transaction = require('../models/Transaction');

// BEFORE ALL TESTS: Connect to the database
beforeAll(async () => {
    // We connect to the SAME database (or a test one if you prefer)
    // For now, we use the existing connection logic in app.js
});

// AFTER ALL TESTS: Close connection so the test script stops
afterAll(async () => {
    await mongoose.connection.close();
});

describe('GET /transactions', () => {
    it('should return all transactions', async () => {
        const res = await request(app).get('/transactions');
        
        expect(res.statusCode).toBe(200);
        expect(res.body.count).toBeDefined(); // Checks if "count" exists
    });
});

describe('POST /transactions', () => {
    it('should create a new transaction', async () => {
        const res = await request(app).post('/transactions').send({
            description: "Test Money",
            amount: 100,
            category: "Food",
            type: "expense"
        });

        expect(res.statusCode).toBe(201);
        expect(res.body.data.description).toBe("Test Money");
    });
});