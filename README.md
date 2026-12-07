# DAWNBIRD — Winter Apparel E-Commerce

A modern, responsive e-commerce landing page for winter fashion built with **React**, **Vite**, and **Tailwind CSS**. Migrated from a static HTML/CSS prototype into a modular component-based architecture.

## ✨ Features

- **Responsive Multi-Device Layout:** Tailored breakpoints for Mobile (`< 600px`), Tablet (`600px`), and Desktop (`1366px`).
- **Modular React Components:** Clean separation of concerns (`Navbar`, `Hero`, `NewCollections`, `GenderCollections`, `ProductCarousel`, `WinterEssentials`, `EditorialSocial`, and `Footer`).
- **Interactive Product Carousels:** Smooth horizontal snap-scrolling with custom navigation controls using React `useRef`.
- **Mobile Navigation Drawer:** State-driven responsive hamburger menu using React `useState`.
- **Data-Driven Product Catalog:** Centralized product management in `src/data/products.js`.

## 🛠️ Tech Stack

- **Framework:** React 18
- **Build Tool:** Vite
- **Styling:** Tailwind CSS v3
- **Font:** Google Fonts (Inter)

## 📁 Project Structure

```text
dawnbird-react/
├── public/
│   └── assets/          # Static images, banners, product photos, and icons
├── src/
│   ├── components/      # Reusable UI sections
│   ├── data/            # Product arrays (New Collections & Best Sellers)
│   ├── App.jsx          # Main layout assembly
│   ├── index.css        # Tailwind directives & custom utilities
│   └── main.jsx         # Application entry point
├── index.html
└── tailwind.config.js
```
