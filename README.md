# 🍽️ BiteTrack: Digital Menu SaaS

**BiteTrack** is a minimal SaaS solution designed for restaurants to digitize their menus and handle local table orders efficiently. It provides a seamless mobile-first experience for customers and an easy-to-use dashboard for restaurant administrators.

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC)
![Zustand](https://img.shields.io/badge/State_Management-Zustand-orange)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

-   **🏠 Professional Landing Page**: A modern hero section with feature highlights and call-to-action buttons.
-   **📱 Customer Menu View**: A responsive, interface for customers to browse the menu, filter by category, and search for items.
-   **🛒 Global Cart State**: Seamless cart management powered by **Zustand**, persisting across the session.
-   **👨‍💼 Admin Dashboard**: A simple yet powerful interface to add, edit, and remove menu items dynamically.
-   **🔍 Smart Filtering & Search**: Quickly find items by category (Food, Drink, Dessert) or name.
-   **🧾 Checkout Simulation**: Generates a digital JSON bill summary for easy order tracking simulation.
-   **🎨 Premium UI**: Designed with a warm, appetizing orange color palette (`tailwind v4`) and smooth micro-interactions.

## 🛠️ Tech Stack

-   **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
-   **Language**: [TypeScript](https://www.typescriptlang.org/)
-   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) & [Lucide React](https://lucide.dev/) (Icons)
-   **State Management**: [Zustand](https://github.com/pmndrs/zustand)

## 🚀 Installation & Getting Started

Follow these steps to set up the project locally:

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/apipcode/digital-restaurant-menu.git
    cd digital-restaurant-menu
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

4.  **Open the application:**
    -   Landing Page: [http://localhost:3000](http://localhost:3000)
    -   Customer Menu: [http://localhost:3000/menu](http://localhost:3000/menu)
    -   Admin Dashboard: [http://localhost:3000/admin](http://localhost:3000/admin)

## 📖 Pages Overview

### 1. Landing Page (`/`)
The entry point of the application. It features:
-   **Hero Section**: Attractive food imagery and a clear value proposition.
-   **Navigation**: Direct links to the Menu for customers and Admin panel for staff.
-   **Features Grid**: Highlights the key benefits of using BiteTrack.

### 2. Menu Page (`/menu`)
The primary interface for customers.
-   **Category Filter**: Switch between Food, Drinks, and Desserts.
-   **Search Bar**: Real-time filtering of menu items.
-   **Menu Grid**: Displays item cards with images, prices, and descriptions.
-   **Cart Modal**: A floating cart button opens a modal to review orders and checkout.

### 3. Admin Dashboard (`/admin`)
The management interface for restaurant staff.
-   **Add Items**: A form to add new menu items with image URLs.
-   **Manage Inventory**: Edit prices, descriptions, or delete items entirely.
-   **Real-time Updates**: Changes made here immediately reflect on the customer menu.

## 📂 Project Structure

```
├── app/
│   ├── page.tsx          # Landing Page
│   ├── menu/
│   │   └── page.tsx      # Customer Menu View (Grid, Cart, Filtering)
│   ├── admin/
│   │   └── page.tsx      # Admin Dashboard (Manage Menu)
│   ├── layout.tsx        # Root Layout
│   └── globals.css       # Tailwind v4 Theme & Styles
├── components/
│   ├── admin/
│   │   ├── AdminItemForm.tsx # Admin: Add/Edit Form
│   │   └── AdminMenuList.tsx # Admin: Item List Table
│   ├── MenuCard.tsx      # Shared: Menu Item Card
│   └── CartModal.tsx     # Shared: Shopping Cart Modal
├── store/
│   └── cartStore.ts      # Zustand: Global State Management
├── utils/
│   └── cartUtils.ts      # Logic: Cart Calculations & Formatting
├── data/
│   └── menuItems.ts      # Initial Mock Data
├── types/
│   └── index.ts          # TypeScript Interfaces
└── public/               # Static Assets
```

## 🚀 Deployment

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new).

### Quick Deploy with Vercel CLI

1.  **Install Vercel CLI** (optional, but recommended):
    ```bash
    npm i -g vercel
    ```
2.  **Deploy**:
    ```bash
    npx vercel
    ```
3.  Follow the prompts to log in and link your project.
4.  **Production Deployment**:
    ```bash
    npx vercel --prod
    ```

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

Made with ❤️ by [Apip Code](https://github.com/apipcode)
