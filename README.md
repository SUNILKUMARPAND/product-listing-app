# Amazon-Style Product Listing & Detail Page

## 1. Project Overview

This is a React.js-based e-commerce application inspired by Amazon's product listing and shopping experience.

The application uses the public DummyJSON Products API to display products, provide filtering options, and show detailed product information.

Users can browse products, filter by category, brand, and price range, navigate through paginated results, and view individual product details.

The main objective is to demonstrate practical knowledge of React.js, reusable components, custom hooks, API integration, state management, filtering logic, and routing.

## 2. Technologies Used

- React.js – Functional components and UI development
- JavaScript (ES6+) – Application logic
- React Router DOM – Client-side routing
- CSS3 – Responsive styling
- Fetch API – API integration
- React Hooks – State and side-effect management
- Vite – Development server and build tool
- DummyJSON API – Product data source

## 3. Project Structure

```text
src/
│
├── components/
│   ├── CheckboxGroup.jsx
│   ├── FilterSidebar.jsx
│   ├── Header.jsx
│   ├── Icons.jsx
│   ├── Layout.jsx
│   ├── Message.jsx
│   ├── Pagination.jsx
│   ├── PriceFilter.jsx
│   ├── ProductCard.jsx
│   └── Rating.jsx
│
├── hooks/
│   ├── useBackToList.js
│   ├── useDraft.js
│   ├── useFilters.js
│   └── useResource.js
│
├── lib/
│   ├── api.js
│   ├── filters.js
│   ├── filters.test.js
│   └── format.js
│
├── pages/
│   ├── NotFoundPage.jsx
│   ├── ProductDetailPage.jsx
│   └── ProductListPage.jsx
│
├── index.css
└── main.jsx

├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## 4. Application Features

### Product Listing Page

- Displays products in a responsive grid layout.
- Shows product images, titles, prices, and ratings.
- Fetches product categories dynamically from the API.
- Supports category-based filtering.
- Supports minimum and maximum price filtering.
- Supports brand-based filtering.
- Allows multiple filters to work together.
- Includes pagination for product navigation.
- Resets pagination when filters change.
- Displays loading, error, and empty-result messages.

### Product Detail Page

- Displays the selected product image.
- Shows product title and description.
- Displays product price and rating.
- Shows brand and category information.
- Supports navigation using product IDs.
- Provides a Back button to return to the listing page.
- Preserves previously selected filters when navigating back.

## 5. API Integration

The application uses the DummyJSON Products API.

**Base API URL:**

https://dummyjson.com/products

### API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/products` | Fetch product list |
| GET | `/products/categories` | Fetch product categories |
| GET | `/products/category/{category}` | Fetch category-based products |
| GET | `/products/{id}` | Fetch individual product details |

### Example API Requests

Fetch products:

```javascript
fetch("https://dummyjson.com/products?limit=12&skip=0");
```

Fetch categories:

```javascript
fetch("https://dummyjson.com/products/categories");
```

Fetch products by category:

```javascript
fetch("https://dummyjson.com/products/category/smartphones");
```

Fetch product details:

```javascript
fetch("https://dummyjson.com/products/1");
```

## 6. Setup Instructions

### Prerequisites

Make sure the following tools are installed:

- Node.js (version 18 or above recommended)
- npm
- Visual Studio Code
- Git

### Step 1: Clone the Repository

```bash
git clone <your-github-repository-url>
```

### Step 2: Navigate to the Project Folder

```bash
cd product-listing-app
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Start the Development Server

```bash
npm run dev
```

### Step 5: Open the Application

Open the local URL displayed in your terminal.

For Vite, the default development URL is:

http://localhost:5173

## 7. Assumptions Made

The following assumptions were considered while developing the application:

1. DummyJSON is used as the primary source of product information.
2. Products are fetched dynamically from the public API.
3. The application displays a limited number of products per page.
4. Category options are loaded dynamically from the categories endpoint.
5. Brand options are extracted from available product data.
6. Products without a brand are handled gracefully.
7. Minimum and maximum price filters are applied using product prices.
8. Category, brand, and price filters work together.
9. Pagination resets to the first page whenever a filter changes.
10. Product details are fetched using the selected product ID.
11. Previously selected filters are preserved when returning to the listing page.
12. Loading and error messages are displayed during API operations.
13. An appropriate message is displayed when no products match the selected filters.

## 8. Architectural Decisions

### Component-Based Architecture

The application follows a component-based architecture to improve code reusability, readability, and maintainability.

**Components folder:**

- `Header.jsx` – Displays the application header.
- `FilterSidebar.jsx` – Handles product filtering options.
- `CheckboxGroup.jsx` – Provides reusable checkbox functionality.
- `PriceFilter.jsx` – Handles minimum and maximum price inputs.
- `ProductCard.jsx` – Displays individual product information.
- `Pagination.jsx` – Manages product pagination.
- `Rating.jsx` – Displays product ratings.
- `Layout.jsx` – Provides the common application layout.
- `Message.jsx` – Displays messages such as loading, errors, and empty results.
- `Icons.jsx` – Contains reusable icon components.

### Custom Hooks

Custom hooks separate reusable application logic from UI components.

- `useResource.js` – Provides reusable resource-related logic.
- `useFilters.js` – Manages product filtering logic.
- `useDraft.js` – Manages draft filter values.
- `useBackToList.js` – Handles returning to the product listing page.

### Lib Folder

The lib folder contains reusable utility and API-related functionality.

- `api.js` – Handles API communication.
- `filters.js` – Contains product filtering functions.
- `filters.test.js` – Contains tests for filtering functionality.
- `format.js` – Contains reusable formatting utilities.

### Pages Folder

The pages folder contains the main application screens.

- `ProductListPage.jsx` – Displays the product listing, filters, and pagination.
- `ProductDetailPage.jsx` – Displays complete information about an individual product.
- `NotFoundPage.jsx` – Handles invalid routes and unavailable pages.

### State Management

React Hooks and custom hooks are used to organize application state and reusable logic.

The implementation separates filter handling, resource fetching, and navigation-related functionality to make the application easier to maintain.

### Routing Strategy

React Router DOM handles navigation between the main screens.

- `/` – Product Listing Page
- `/product/:id` – Product Detail Page
- `*` – Not Found Page

The listing state is preserved during navigation so users can return to their previous product results.

### Styling Approach

CSS3 is used for the application layout and responsive design.

CSS Grid and Flexbox help create a responsive product listing layout and filter sidebar.

## 9. Improvements If Given More Time

The following improvements could make the application more scalable and user-friendly:

1. **Shopping Cart:** Allow users to add products and manage quantities.
2. **Wishlist:** Allow users to save their favorite products.
3. **Search Functionality:** Add product searching by title and brand.
4. **Sorting:** Add sorting by price, rating, and product name.
5. **Advanced Filters:** Add stock availability, discount, and rating filters.
6. **API Caching:** Reduce unnecessary API requests.
7. **Performance Optimization:** Implement lazy loading and image optimization.
8. **Unit Testing:** Add more test cases for components, custom hooks, and filtering logic.
9. **Accessibility:** Improve keyboard navigation and ARIA attributes.
10. **Responsive Improvements:** Further optimize the experience for mobile and tablet devices.
11. **TypeScript:** Introduce TypeScript for better type safety.
12. **Authentication:** Add login and registration functionality.

## 10. Testing

The project includes a filtering test file:

`src/lib/filters.test.js`

With additional development time, I would expand the test coverage to include:

- Category filtering.
- Brand filtering.
- Minimum and maximum price filtering.
- Combined filter conditions.
- Pagination behavior.
- API loading and error states.
- Product detail page navigation.

## 11. Conclusion

This project demonstrates my practical understanding of React.js development, reusable components, custom hooks, REST API integration, state management, filtering, pagination, and routing.

The application is structured with separate components, hooks, utility functions, and pages to maintain clean and organized code.

It provides a foundation for developing more advanced e-commerce applications.

## 12. Project Links

- **GitHub Repository:** - https://github.com/SUNILKUMARPAND/product-listing-app
- **Live Demo:** - https://cart-products-app.netlify.app

## 13. Developer Information

**Developer:** Sunil Kumar Panda

**Role:** React.js / Frontend Developer

**Experience:** 2 Years 10 months
