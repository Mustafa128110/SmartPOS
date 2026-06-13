# 🛒 SmartPOS – Mobile Point of Sale Application

A React Native (Expo) mobile app built for small shops and businesses to manage product sales efficiently.

---

## 📱 App Idea & Features

SmartPOS simulates a real-world retail billing system. It allows a shop owner or cashier to:

- **Login** securely before accessing the system
- **Browse products** fetched live from a public API
- **Search** products by name in real-time
- **View product details** including description and rating
- **Add/remove items** to/from a cart with quantity controls
- **Generate a bill** with total price calculation
- **Manage stock** visibility with color-coded stock levels

---

## 🗂️ Screens

| Screen | Description |
|---|---|
| Login | Username/password authentication (admin / 1234) |
| Home | Product listing with search bar and Add to Cart |
| Product Detail | Full product info with rating |
| Cart / Billing | Cart items, quantity controls, total & checkout |
| Stock | Stock levels per product with toggle visibility |

---

## ⚙️ How `useEffect` Was Used

`useEffect` is used in two screens to **fetch product data from the Fake Store API** when the screen first loads:

### HomeScreen.tsx
```ts
useEffect(() => {
  fetch('https://fakestoreapi.com/products')
    .then(r => r.json())
    .then((data: Product[]) => {
      setProducts(data);
      setFiltered(data);
      setLoading(false);
    });
}, []); // empty dependency array = runs once on mount
```

### StockScreen.tsx
```ts
useEffect(() => {
  fetch('https://fakestoreapi.com/products')
    .then(r => r.json())
    .then((data: Product[]) => {
      setItems(data.map(p => ({ ...p, stock: Math.floor(Math.random() * 50) + 5, visible: true })));
      setLoading(false);
    });
}, []);
```

A second `useEffect` in HomeScreen handles **live search filtering** whenever the search query or product list changes:

```ts
useEffect(() => {
  const q = search.toLowerCase();
  setFiltered(products.filter(p => p.title.toLowerCase().includes(q)));
}, [search, products]);
```

---

## 🧰 Technologies Used

- React Native (Expo)
- TypeScript
- React Navigation (Stack + Bottom Tabs)
- React Hooks: `useState`, `useEffect`, `useContext`
- Context API for global cart state
- Fake Store API: https://fakestoreapi.com/

---

## 🚀 How to Run

```bash
npm install
npx expo start
```

Scan the QR code with **Expo Go** on your phone.

**Login credentials:** `admin` / `1234`

---

## 👥 Team

- Mustafa Murtaza Ali (2312208)
- Soam Kukreja (2312217)
- Suraksha (2212198)
- Vandna (2312222)

**Submitted to:** Sir Syed Ahsan Abbas