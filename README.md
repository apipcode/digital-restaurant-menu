# 🍽️ BiteTrack: Digital Menu SaaS

**BiteTrack** is a minimal SaaS solution designed for restaurants to digitize their menus and handle local table orders efficiently. It provides a seamless mobile-first experience for customers and an easy-to-use dashboard for restaurant administrators.

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.0-38B2AC)
![Zustand](https://img.shields.io/badge/State_Management-Zustand-orange)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

-   **📱 Customer Mobile View**: A responsive, appetizer-first interface for customers to browse the menu.
-   **🛒 Global Cart State**: Seamless cart management powered by **Zustand**, persisting across the session.
-   **👨‍💼 Admin Dashboard**: A simple yet powerful interface to add, edit, and remove menu items.
-   **🔍 Smart Filtering & Search**: Quickly find items by category (Food, Drink, Dessert) or name.
-   **🧾 Checkout Simulation**: Generates a digital bill summary for easy order tracking.
-   **🎨 Premium UI**: Designed with a warm, appetizing color palette and smooth micro-interactions.

## 🛠️ Tech Stack

-   **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
-   **Language**: [TypeScript](https://www.typescriptlang.org/)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/) & [Lucide React](https://lucide.dev/) (Icons)
-   **State Management**: [Zustand](https://github.com/pmndrs/zustand)

## 🚀 Installation & Getting Started

Follow these steps to set up the project locally:

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/bitetrack.git
    cd bitetrack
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
    -   Customer View: [http://localhost:3000](http://localhost:3000)
    -   Admin Dashboard: [http://localhost:3000/admin](http://localhost:3000/admin)

## 📂 Project Structure

```
├── app/
│   ├── page.tsx          # Customer View (Menu Grid, Filters)
│   ├── admin/
│   │   └── page.tsx      # Admin Dashboard (Manage Menu)
│   ├── layout.tsx        # Root Layout
│   └── globals.css       # Global Styles & Tailwind
├── components/
│   ├── admin/
│   │   ├── AdminItemForm.tsx # Admin Form Component
│   │   └── AdminMenuList.tsx # Admin List Component
│   ├── MenuCard.tsx      # Reusable Menu Item Component
│   └── CartModal.tsx     # Shopping Cart Modal
├── store/
│   └── cartStore.ts      # Zustand Global Store
├── utils/
│   └── cartUtils.ts      # Utility Functions
├── data/
│   └── menuItems.ts      # Initial Data
├── types/
│   └── index.ts          # TypeScript Definitions
└── public/               # Static Assets
```

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

Made with ❤️ by [Your Name]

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
