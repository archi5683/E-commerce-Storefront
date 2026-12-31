# ShopSphere – E-Commerce Storefront

ShopSphere is a React-based e-commerce storefront where users can browse products, explore categories, view product details, add items to their cart and complete a demo checkout process.

The project uses the Fake Store API to fetch product information and React Context API to manage the shopping cart.

## Features

- **Home Page:** Introduction banner and product categories.
- **Product Listing:** Displays products with images, titles, prices and ratings.
- **Category Filtering:** Browse products by category.
- **Search:** Search products by title.
- **Sorting:** Sort products by price (low to high and high to low).
- **Product Details:** View individual product information and descriptions.
- **Shopping Cart:** Add products, update quantities and remove items.
- **Cart Summary:** Displays subtotal, shipping and total amount.
- **Cart Persistence:** Cart items are saved using localStorage.
- **Checkout:** Demo checkout form with order confirmation.
- **Responsive Design:** Layout adapts to different screen sizes.
- **Navigation:** React Router for page navigation and a custom 404 page.

## Technologies Used

- React.js
- JavaScript
- HTML5
- CSS3
- React Router DOM
- Context API
- Fake Store API
- Vite
- Git and GitHub

## API Used

Product data is fetched from the [Fake Store API](https://fakestoreapi.com/).

API endpoints:

- All Products: `https://fakestoreapi.com/products`
- Single Product: `https://fakestoreapi.com/products/1`
- Product Categories: `https://fakestoreapi.com/products/categories`
- Products by Category: `https://fakestoreapi.com/products/category/electronics`

## Project Setup

### Prerequisites

- Node.js
- npm
- Git

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/archi5683/E-commerce-Storefront.git
   ```

2. Navigate to the project directory:

   ```bash
   cd E-commerce-Storefront
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in the terminal.

## Project Structure

```text
src/
├── components/
│   ├── Navbar.jsx
│   └── Navbar.css
├── context/
│   └── CartContext.jsx
├── pages/
│   ├── Home.jsx
│   ├── Products.jsx
│   ├── ProductDetails.jsx
│   ├── Cart.jsx
│   ├── Checkout.jsx
│   └── NotFound.jsx
├── App.jsx
├── App.css
├── index.css
└── main.jsx

public/
└── images/
```

## Checkout Note

The checkout feature is implemented for demonstration purposes. It displays an order confirmation but does not process real payments or connect to a payment gateway.

## AI Usage Acknowledgement

AI tools were used for learning support, debugging assistance, understanding React concepts and improving parts of the project during development. The project implementation was tested and reviewed during development.

## Repository

GitHub: https://github.com/archi5683/E-commerce-Storefront
