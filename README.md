# 🛒 E-Commerce Backend API

A RESTful backend for an online store, built with **Node.js, Express and MongoDB**. It handles user accounts, products, a shopping cart, delivery addresses, and order placement with automatic stock deduction.

![Node.js](https://img.shields.io/badge/Node.js-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white)
![Mongoose](https://img.shields.io/badge/Mongoose-880000)

## ✨ Features

- **Authentication:** user signup and login
- **Products:** full CRUD (create, read, update, delete) with stock tracking
- **Cart:** add items, remove items, update quantity, view cart
- **Addresses:** save and retrieve delivery addresses per user
- **Orders (Cash on Delivery):**
  - Builds the order from the user's cart
  - Calculates the total amount automatically
  - Deducts stock for every purchased product
  - Clears the cart after a successful order
  - Returns clear errors, for example an empty cart gives a `400`

## 🧰 Tech Stack

| Area | Technology |
|------|------------|
| Runtime | Node.js (ES Modules) |
| Framework | Express.js |
| Database | MongoDB with Mongoose ODM |
| Config | dotenv |
| Other | CORS |
| Testing | Postman |

## 📁 Project Structure

```
backend/
├── config/          # Database connection
├── controllers/     # Business logic (auth, cart, product, address, order)
├── models/          # Mongoose schemas (User, Product, Cart, Address, Order)
├── routes/          # API route definitions
└── server.js        # App entry point
```

## 🗃️ Data Models

- **User:** name, email (unique), password
- **Product:** name, description, price, category, image, stock
- **Cart:** userId, items (productId, quantity)
- **Address:** userId, fullName, phone, addressLine, city, province, postalcode
- **Order:** userId, items, address, totalAmount, paymentMethod (default COD), status (default "placed")

## 🚀 Getting Started

### Prerequisites
- Node.js v18 or higher
- A MongoDB database (local or MongoDB Atlas)

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/HussainAlam2007/ecommerce-backend.git
   cd ecommerce-backend
   ```
2. Install dependencies
   ```bash
   npm install
   ```
3. Create a `.env` file in the project root
   ```env
   PORT=3000
   MONGO_URI=your_mongodb_connection_string
   ```
4. Start the server
   ```bash
   node server.js
   ```

The API runs at `http://localhost:3000`.

## 📡 API Reference

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Register a new user |
| POST | `/api/auth/login` | Log in |

### Products
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/products/add` | Create a product |
| GET | `/api/products/` | Get all products |
| PUT | `/api/products/update/:id` | Update a product |
| DELETE | `/api/products/delete/:id` | Delete a product |

### Cart
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/cart/add` | Add an item to the cart |
| POST | `/api/cart/remove` | Remove an item |
| POST | `/api/cart/update` | Update item quantity |
| GET | `/api/cart/show/:id` | View a user's cart |

### Address
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/address/add` | Save a delivery address |
| GET | `/api/address/:userId` | Get a user's addresses |

### Orders
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/order/place` | Place an order from the cart |

### Example: Place an order

**Request** `POST /api/order/place`

```json
{
  "userId": "6b04209e5d2e7416860e9419",
  "address": {
    "fullname": "John Doe",
    "phone": "03001234567",
    "addressLine": "Street 1",
    "city": "Lahore",
    "province": "Punjab",
    "postalcode": "54000"
  }
}
```

**Success response** `201 Created`

```json
{
  "message": "order placed successfully",
  "order": { "...": "order details" }
}
```

**Error response** `400 Bad Request`

```json
{ "message": "cart is empty" }
```

## 🧠 What I Learned

- Designing a REST API with the MVC pattern
- Modeling relational data in MongoDB with Mongoose `ref` and `populate`
- Debugging real issues: ES module imports, model name mismatches, schema validation
- Using Git and GitHub for version control

## 🔮 Planned Improvements

- JWT authentication and protected routes
- Password hashing with bcrypt
- Input validation
- Online payment integration
- Deployment on Render

## 👤 Author

**Hussain Alam**
GitHub: [@HussainAlam2007](https://github.com/HussainAlam2007)
