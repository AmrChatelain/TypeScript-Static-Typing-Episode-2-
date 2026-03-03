# 🎬 Beginner Programming Series – Episode 2  
# 🔷 TypeScript Basics – Static Typing Explained  

## 📌 About The Project  
Welcome to Episode 2 of my Beginner Programming Series 🚀  

⚠️ **Important Note**  
I’m currently reviewing and strengthening my fundamentals across different programming languages.  
That means each week might focus on a different language 💡  

This series is:
- Helping me grow as a developer  
- Helping beginners understand core concepts  
- Designed so you can follow only the language you care about  

If you only want to learn one language — that’s totally fine.  
Each README is written to stand on its own and guide you clearly 🤝  

---

## 🧠 What Is TypeScript?  

TypeScript expands the existing JavaScript syntax by adding new features and capabilities.

You can even write plain JavaScript inside a TypeScript file, and it will still work ✅  

The main feature we focus on in this episode is:  

👉 **Static Typing**

---

## 🔍 The Problem in JavaScript  

In JavaScript:

- A variable can hold a number  
- Then later hold a string  
- And the program won’t complain  

This flexibility is powerful — but it can create hidden bugs.  
Most errors only appear at **runtime** (when the program is executed).  

That makes them harder to debug 😬  

---

## 💡 The TypeScript Solution – Static Typing  

TypeScript allows you to define the **type** of variables while writing code.

This means:
- Errors are caught early  
- Your code becomes more reliable  
- You avoid unexpected runtime surprises  
- Development becomes safer and cleaner  

---

## 🧪 Example From This Episode  

```ts
function TotalPrice(price: number, taxes: number){
  console.log(price + taxes);
}

TotalPrice(5, 10);     // ✅ Works normally

TotalPrice('5','10');  // ❌ Error
```

### What Happens?

✔ `TotalPrice(5, 10)` runs correctly  

❌ `TotalPrice('5','10')` gives this error:

```
Type 'string' is not assignable to parameter of type 'number'.
```

And the error happens **before running the program** 🔥  

That’s the power of static typing.

---

## 🛠 Built With  

- TypeScript  

---

## 🎯 What You’ll Learn  

- What static typing means  
- The difference between JavaScript and TypeScript  
- How to define parameter types  
- How TypeScript catches errors during development  
- Why type safety matters  

---

## 📂 Project Structure  

```
typescript-basics/
│
└── index.ts
```

---

## ⚙️ Getting Started  

1️⃣ Install TypeScript globally (if you haven’t):

```
npm install -g typescript
```

2️⃣ Compile the file:

```
tsc index.ts
```

3️⃣ Run the generated JavaScript file:

```
node index.js
```

Done 🎉  

---

## 🚀 What’s Coming Next?  

This is Episode 2.  

More languages.  
More fundamentals.  
More beginner-friendly explanations.  

Stay tuned 👀  

---

## 🤝 Contributing  

This series is made for beginners.  

If you're learning, feel free to:

- Fork the project  
- Add more examples  
- Improve explanations  
- Suggest ideas for future episodes  

Let’s grow together 🌱  

---

## 📬 Connect With Me  

I'm a junior developer reviewing fundamentals in public while helping others learn along the way.  

Follow the series and join the journey 🚀  

[achatelain.eu](https://achatelain.eu/)

https://www.linkedin.com/in/amr-chatelain-webdeveloper/
