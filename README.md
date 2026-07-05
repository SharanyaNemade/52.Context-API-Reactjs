# Context API in React (Simple Explanation)

Imagine you have a family. Everyone in the family drinks water from the **same water tank**.

Instead of giving a water bottle to each person one by one, everyone can directly use the water from the tank.

**Context API works in the same way.**

* The **water tank** = Context
* The **family members** = React components
* The **water** = Data (like user, theme, language, etc.)

Instead of passing data through every component, all components can get it directly from the Context.

---

# Why do we need Context API?

Suppose you have this component structure:

```text
App
 ├── Header
 ├── Home
 │     └── Profile
 │           └── UserInfo
 └── Footer
```

The user data is stored in `App`.

```jsx
const user = {
  name: "Sharanya",
  age: 25
}
```

You want to show the user's name inside `UserInfo`.

Without Context API, you have to pass the data like this:

```jsx
<App user={user}>
```

↓

```jsx
<Home user={user}>
```

↓

```jsx
<Profile user={user}>
```

↓

```jsx
<UserInfo user={user}>
```

This is called **Prop Drilling**.

Even if `Home` and `Profile` don't use `user`, they still have to pass it along.

---

# What is Prop Drilling?

Passing the same data from one component to another through many levels.

```text
App
  ↓
Home
  ↓
Profile
  ↓
UserInfo
```

This becomes difficult to manage in large applications.

---

# How Context API solves this

With Context API:

```text
App (Context Provider)
      │
      │
      ▼
Header
Home
Profile
UserInfo
Footer
```

Any component can directly get the data.

No need to pass props through every level.

---

# Steps to use Context API

There are **3 simple steps**.

---

## Step 1: Create Context

```jsx
import { createContext } from "react";

const UserContext = createContext();
```

This creates a shared data container.

---

## Step 2: Provide the Data

Wrap your components with the Provider.

```jsx
<UserContext.Provider value={{ name: "Sharanya" }}>
    <App />
</UserContext.Provider>
```

Here,

```jsx
value={{ name: "Sharanya" }}
```

is the data you want to share.

---

## Step 3: Consume the Data

Inside any child component:

```jsx
import { useContext } from "react";

const user = useContext(UserContext);

return <h1>{user.name}</h1>;
```

Output:

```
Sharanya
```

No props needed.

---

# Visual Diagram

```text
          UserContext
              │
              │
      Provider (Stores Data)
              │
    -------------------------
    │          │            │
 Header      Home        Footer
               │
           Profile
               │
           UserInfo
```

Every component inside the Provider can access the shared data.

---

# Real-Life Examples

Context API is commonly used for:

* 🌙 Dark/Light Theme
* 👤 Logged-in User Information
* 🌐 Language (English, Hindi, etc.)
* 🛒 Shopping Cart
* 🔐 Authentication Status

---

# Advantages

* No prop drilling.
* Easier to share common data.
* Cleaner code.
* Built into React (no extra library needed).

---

# Limitations

Context API is great for **shared application data**, but it is **not a complete replacement for state management libraries** in very large applications.

For complex state management (many updates, advanced logic, debugging), libraries like **Redux** or **Zustand** may be a better choice.

---

# Easy Interview Definition

> **Context API is a React feature that allows us to share data between components without passing props manually through every level of the component tree. It helps avoid prop drilling and makes state sharing easier.**

---

## Memory Trick

Think of **Context API as a "Wi-Fi router."**

* **Provider** = Wi-Fi router (shares the internet/data).
* **Components** = Devices (phones, laptops).
* **`useContext()`** = Connecting a device to the Wi-Fi.

Once connected, any component inside the Provider can access the shared data directly, without needing every intermediate component to pass it along.
