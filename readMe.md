# Pocket Ledger API 💰

**A Production-Grade Expense Tracker Backend**

## 🎯 Project Aim
To build a resilient **REST API** for personal finance tracking that focuses on engineering hygiene: Automated Testing, Continuous Integration (CI), and Continuous Deployment (CD).

## 🛠 Tech Stack
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB Atlas (Cloud)
- **Testing:** Jest & Supertest
- **DevOps:** GitHub Actions (CI) + Render (CD)

---

## 🚀 Features (The "Product")

### 1. Core Transactions
- **Create:** Add income or expenses with validation (no negative numbers allowed).
- **Read:** View history with filters (e.g., `?category=Food`, `?date=2025-12`).
- **Update/Delete:** Modify or remove records.

### 2. Analytics
- **Summary Endpoint:** Server-side aggregation to calculate:
  - Total Income
  - Total Expenses
  - Current Balance

### 3. Resilience
- **Data Persistence:** Connected to a cloud database (MongoDB) to survive restarts.
- **Error Handling:** Standardized error responses (400 for bad input, 500 for server errors).

---

## ⚙️ Engineering Workflow (The "DevOps" Pipeline)

We follow the **Red-Green-Refactor** cycle to ensure quality.

### 1. Test Driven Development (TDD) 🧪
- **Tool:** Jest
- **Process:** Tests are written for both "Happy Paths" (Success) and "Sad Paths" (Validation Errors).
- **Goal:** 80%+ Code Coverage.

### 2. Continuous Integration (CI) 🤖
- **Tool:** GitHub Actions
- **Workflow:**
  - Every push to `main` triggers a virtual runner.
  - Dependencies are installed.
  - Test suite (`npm test`) is executed.
  - **Rule:** If tests fail, the merge is blocked.

### 3. Continuous Deployment (CD) 🚀
- **Tool:** Render / Railway
- **Workflow:**
  - If CI passes (✅), the code is automatically deployed to the live server.
  - Live URL: `[LINK_TO_YOUR_LIVE_APP]`

---

## ✅ Definition of Done Checklist

**Backend Logic**
- [ ] `POST /transactions` validates inputs correctly.
- [ ] `GET /summary` returns accurate math.
- [ ] Database connection is secure and stable.

**Quality Assurance**
- [ ] Test suite passes (`npm test`).
- [ ] Critical paths (Money calculations) are covered by tests.

**DevOps**
- [ ] GitHub Actions workflow file (`.github/workflows/node.js.yml`) is active.
- [ ] CI pipeline shows green ✅ on GitHub.
- [ ] Live URL is accessible.

---

## 🏃‍♂️ How to Run Locally

1. **Install Dependencies:**
   ```bash
   npm install