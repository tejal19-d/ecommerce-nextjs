#  E-Commerce Dashboard – Next.js Assignment

A simple and dynamic **E-Commerce Management System** built using **Next.js (App Router)**.  
This project includes product listing, admin management, an interactive dashboard, and a working cart system.

---

##  How to Run the Project

```bash
npm install
npm run dev
Then open http://localhost:3000 in your browser.

 Rendering Strategy
Page	Rendering Type	Reason
/ (Home)	Client-Side Rendering (CSR)	Enables live cart updates and interactivity
/products/[slug]	CSR	Fetches product data dynamically for details
/admin	CSR	Allows adding/deleting products in real time
/dashboard	CSR	Displays updated stats from backend instantly

 Data Handling
Product data stored in: data/products.json

APIs handled via: /app/api/products/route.ts

Supports full CRUD operations:

GET – Fetch all products

POST – Add new product

PUT – Update product

DELETE – Remove product

Cart state managed globally using React Context API

 Database Setup
No external database is required.
The application reads and writes data from the data/products.json file, simulating a local database.

 Features
Product listing with image and description

Add, edit, and delete products (Admin Panel)

Dynamic cart with item counter and “Buy Now” option

Interactive dashboard showing stats and revenue

Dark mode modern UI design

Author
Tejal Deshmukh
B.E. Computer Science and Engineering
