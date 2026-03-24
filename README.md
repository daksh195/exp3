#  React Experiments Project (Experiment 3)

🔗 **Live Demo:**
https://24bcy70020exp-3.netlify.app/

---

#  Overview

This project consists of three React-based experiments demonstrating core frontend development concepts including components, props, state management, and object-oriented programming in JavaScript.

---

# Experiments Included

##  Experiment 3.1 – Product Cards

###  Aim

To create a reusable ProductCard component using React props.

###  Features

* Dynamic product rendering using props
* Stock availability indicator
* Conditional rendering (Buy / Unavailable)
* Responsive UI with Flexbox

---

##  Experiment 3.2 – Library Management System

###  Aim

To build a basic CRUD application using React Hooks.

### Features

* Add new books
* Remove books
* Search functionality
* State management using `useState`

---

##  Experiment 3.3 – Person Class Hierarchy

###  Aim

To demonstrate Object-Oriented Programming using ES6 classes.

### Features

* Base class: Person
* Derived classes: Student, Teacher
* Method overriding (polymorphism)
* Dynamic rendering in UI

---

#  Tech Stack

* ⚛️ React 18
* ⚡ Vite
* 🟨 JavaScript (ES6)
* 🎨 CSS (Flexbox)

---

# Project Structure

```
experiment-app/
│── src/
│   ├── components/
│   │   ├── ProductCard.jsx
│   │   ├── BookManager.jsx
│   │   ├── PersonList.jsx
│   │   ├── Navbar.jsx
│   │
│   ├── pages/
│   │   ├── Experiment31.jsx
│   │   ├── Experiment32.jsx
│   │   ├── Experiment33.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   ├── App.css
│
│── index.html
│── package.json
```

---

#  How to Run Locally

### 1. Clone the repository

```
git clone <your-repo-link>
```

### 2. Navigate to project

```
cd experiment-app
```

### 3. Install dependencies

```
npm install
```

### 4. Start development server

```
npm run dev
```

### 5. Open in browser

```
http://localhost:5173/
```

---

#  Deployment

This project is deployed using **Netlify**.

### Steps followed:

* Build command: `npm run build`
* Publish directory: `dist`
* Auto deploy enabled

---

#  Common Issues & Fixes

| Issue                   | Cause                       | Fix                     |
| ----------------------- | --------------------------- | ----------------------- |
| Build failed on Netlify | Case-sensitive import issue | Match file name exactly |
| Blank screen            | Wrong import paths          | Check file structure    |
| Components not loading  | Wrong folder placement      | Keep inside `src`       |

---

#  Key Concepts Learned

* Component-based architecture
* Props and state management
* Conditional rendering
* React Hooks (`useState`)
* ES6 Classes & Inheritance
* Responsive UI design

---

#  Conclusion

This project provides hands-on experience with modern React development practices and demonstrates how to build interactive, reusable, and scalable UI components.

---

