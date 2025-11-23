# Classifieds Web Application

A full-stack MERN (MongoDB, Express.js, React.js, Node.js) classifieds application for buying and selling used products, similar to OLX or Facebook Marketplace.

## Features

### User Authentication
- User registration and login with JWT authentication
- Password hashing with bcrypt
- Role-based access (buyer/seller/admin)

### Product Management
- Create, read, update, delete products
- Product attributes: title, description, price, category, images, condition, location
- Multiple image upload support
- Product search and filtering

### User Dashboard
- Sellers can manage their listings
- Buyers can view saved/interested items
- Profile management

### Communication
- Message system between buyers and sellers
- Contact seller functionality

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Multer** - File upload handling

### Frontend
- **React.js** - UI library
- **React Router** - Client-side routing
- **Material-UI (MUI)** - UI component library
- **Axios** - HTTP client
- **React Toastify** - Notifications

## Project Structure

```
classifieds-app/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── auth.js
│   │   ├── products.js
│   │   ├── users.js
│   │   └── messages.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   └── Message.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── products.js
│   │   ├── users.js
│   │   └── messages.js
│   ├── server.js
│   ├── package.json
│   ├── .env.example
│   └── seeder.js
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── ProductCard.js
│   │   │   └── ProductForm.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── pages/
│   │   │   ├── HomePage.js
│   │   │   ├── LoginPage.js
│   │   │   ├── RegisterPage.js
│   │   │   ├── ProductDetailsPage.js
│   │   │   ├── AddProductPage.js
│   │   │   ├── EditProductPage.js
│   │   │   ├── DashboardPage.js
│   │   │   ├── ProfilePage.js
│   │   │   └── SavedProductsPage.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
├── package.json
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the backend directory and add your environment variables:
   ```env
   NODE_ENV=development
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/classifieds
   JWT_SECRET=your_jwt_secret_here
   JWT_EXPIRE=30d
   FILE_UPLOAD_PATH=./public/uploads
   MAX_FILE_SIZE=1000000
   ```

4. Start the backend server:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the frontend development server:
   ```bash
   npm start
   ```

### Running Both Servers Concurrently

From the root directory, you can run both servers with:
```bash
npm start
```

This uses `concurrently` to run both backend and frontend simultaneously.

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Products
- `GET /api/products` - Get all products (with filtering/pagination)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create new product (seller only)
- `PUT /api/products/:id` - Update product (seller only)
- `DELETE /api/products/:id` - Delete product (seller only)
- `PUT /api/products/:id/images` - Upload product images (seller only)

### Users
- `GET /api/users` - Get all users (admin only)
- `GET /api/users/:id` - Get single user
- `PUT /api/users/:id` - Update user profile

### Messages
- `GET /api/messages` - Get all messages for user
- `GET /api/messages/:productId` - Get messages for specific product
- `POST /api/messages` - Send new message
- `PUT /api/messages/:id/read` - Mark message as read

## Database Models

### User
- name, email, password, role, avatar, phone, location

### Product
- title, description, price, category, condition, location, images, seller, isActive

### Message
- sender, receiver, product, content, isRead

## Seeding Data

To populate the database with sample data:

```bash
cd backend
node seeder.js
```

To delete all data:

```bash
node seeder.js -d
```

## Deployment

### Environment Variables
Make sure to set the following environment variables for production:

- `NODE_ENV=production`
- `MONGO_URI` - Your MongoDB connection string
- `JWT_SECRET` - A strong secret for JWT tokens
- `JWT_EXPIRE` - Token expiration time
- `FILE_UPLOAD_PATH` - Path for file uploads
- `MAX_FILE_SIZE` - Maximum file size for uploads

### Building for Production

1. Build the frontend:
   ```bash
   cd frontend
   npm run build
   ```

2. The built files will be in `frontend/build/`

3. Set up your production server to serve the built frontend files and run the backend.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the ISC License.
