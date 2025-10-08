# Sprint 1 Challenge 4: Non-Relational Databases for Storing JSON Data: Technical report

Report made by Johan Alejandro Gloria González  

NAO ID: 3346

Date: 07/10/2025

In-Mexico Program Backend

Table of Contents

# Project description

This Project Pretend to make a REST API for the Tatler, a restaurant directory, into a modern application that provides personalized user experiences using up-to-date data and personal preferences.

To achieve this, the team will use MongoDB as the non-relational database and Express.js to develop a REST API that allows dynamic interaction with the application.

# MongoDB

MongoDB is like a "smart and flexible storage system" for organizing information in your digital applications, such as a restaurant API. Imagine it as shelves with drawers of different sizes and shapes, where you can store photos, notes, and various details without worrying about a strict format. It was created in 2009 and is very popular today for web and mobile apps because it's fast and adapts easily to changes.

### **How It Works in Simple Terms**

- **Storage in "Documents"**: Instead of fixed tables with columns (like in Excel or a planner), MongoDB stores data in "documents" similar to JSON files (a lightweight format like a digital sticky note). For example, for a restaurant, one document might include the name, hours, phone, and rating all in one place. If you want to add "customer reviews" later, no problem! It doesn't force every restaurant to have the exact same fields.
- **NoSQL vs. SQL (For Comparison)**: Traditional databases (SQL, like MySQL) are like a perfectly organized spreadsheet with rows and columns – great for predictable data, but tricky if you change your mind. MongoDB is "NoSQL," meaning "not only SQL": it's more free-form and handles unstructured data (like social media or e-commerce) without rigid rules.
- **Collections Instead of Tables**: Think of "collections" as themed folders. A "restaurants" collection could hold hundreds of documents (one per restaurant), and you can easily search by city or cuisine type.

### **Why Use It in the REST API project**

- **Easy for Beginners and Teams**: If you're building an app with Node.js and Express (like yours), MongoDB integrates seamlessly with libraries like Mongoose, which acts as a "translator" to handle data without hassle. For example, you can import the restaurant CSV I provided and store it directly in MongoDB so your API serves it via endpoints (e.g., "/restaurants?city=NewYork").
- **Practical Advantages**:
    - **Scalability**: It handles millions of users or growing data without crashing (used by companies like Netflix or eBay).
    - **Speed**: Ideal for real-time apps, like searching restaurants by location with Google Maps.
    - **Free and Accessible**: The basic version is free (MongoDB Community), and you can use it locally on your Mac or in the cloud (Atlas, like a Google Drive for databases – free for small projects).
    - **Security and Flexibility**: Protects sensitive data (e.g., phone numbers) and lets you add new fields without rewriting everything.
- **Simple Disadvantages**: If your data is very structured and predictable (like banking finances), a SQL database might be better. MongoDB shines in dynamic projects like yours.

### **How to Get Started**

1. **Installation**: Download from **mongodb.com** (choose macOS). Or use MongoDB Atlas in the cloud: Create a free account, and in minutes, you have a ready database without installing anything.
2. **User -Friendly Tools**: Use MongoDB Compass (a graphical app like a file explorer) to view and edit data visually, no code needed.
3. **In Your Project**: With Node.js, install **`npm install mongoose`**, connect in your code (e.g., **`mongoose.connect('mongodb://localhost/restaurants')`**), and save CSV data as documents.
4. **Relatable Example**: For restaurants, a document would be like: **`{ "name": "Pizza Palace", "hours": "11:00-22:00", "rating": "4.2/5" }`**. Easy to read and update!
5. Once you download Mongodb, use it on the Command line or GUI like MongoDB Compass, the initial look is like this:

![image.png](assets/image.png)

1. then, click on “create free cluster” and  redirect you to MongoDB Atlas.
2. you have a project by default using Mongo like Project0 but if you want to create an specific project you can do it.

![image.png](assets/image%201.png)

1. then select create free cluster

![image.png](assets/image%202.png)

1. you choose your deploy for your cluster like the plan and provider

![image.png](assets/image%203.png)

1. then, shows up a connection for screen to connect your cluster, keep the username and password, then use the connection link in the second poin to and add it into MongoDB compass.

![image.png](assets/image%204.png)

1. using mongo compass, to make the connection 

![image.png](assets/image%205.png)

1. and put the URI proposed by Mongo Atlas here, then click save and connect.

1. Once you connect the cluster , you need to create a database and a collection name.

1. import the data you want to use, like a CSV file.

![image.png](assets/image%206.png)

1. you can see what you want to import the database and unselect the fields you don’t want to use

![image.png](assets/image%207.png)

1. After you ended the import, you can see how Mongo configures them. and you can edit, copy, clone and eliminate them.

![image.png](assets/image%208.png)

to make a backup about the local database use the command line using this command.

![image.png](assets/image%209.png)

# Express.js

**Express.js** is a **streamlined framework** for Node.js that provides structure and tools to build web applications faster and more efficiently.

In technical terms, **Express.js is a minimal, unopinionated web framework for Node.js** used primarily to build:

- **RESTful APIs:** Backend systems that communicate with frontends (React, Angular, Vue) and mobile apps.
- **Web Applications:** Where the server generates and delivers HTML pages to browsers.

### Key Advantages of Express

While Node.js can create servers on its own, Express offers crucial benefits:

1. **Clean Routing:**
    - **Without Express:** You'd need complex if/else statements to handle different URLs.
    - **With Express:** Define routes by connecting URLs and HTTP methods to specific functions.
2. `<i>// GET request to the homepage</i>
app.get('/', (req, res) => { res.send('Welcome to the homepage!');
});
<i>// POST request to create a new user</i>
app.post('/users', (req, res) => { <i>// Logic to create a user...</i>
});`
3. **Middleware:**Functions that run between request and response. **Middleware processes incoming requests** with access to req, res, and next() to continue the chain.Request → [Middleware 1] → [Middleware 2] → [Route Handler] → ResponseCommon middleware tasks:
    - **Authentication checks**
    - **Request logging**
    - **Parsing request data**
    - **Error handling**
    - **Serving static files**
4. **Flexibility:**Express doesn't dictate project structure or technology choices, giving you freedom to organize as needed.
5. **Rich Ecosystem:**Access a vast collection of ready-made middleware packages for common tasks from authentication to file uploads.

### "Hello, World!" Example

Basic Express server responding with "Hello, World!":

1. **Install:** npm install express
2. **Code (app.js):**

```jsx
// 1. Import Express
const express = require('express');
const app = express();
const port = 3000;

// 2. Define a route
app.get('/', (req, res) => {
  res.send('Hello, World!');
});

// 3. Start the server
app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});

```

Run with node app.js and visit [http://localhost:3000](http://localhost:3000) to see your message.

**Express enhances Node.js** by simplifying its networking capabilities, allowing you to build applications quickly and efficiently. It's the standard foundation for most Node.js backend projects.

##