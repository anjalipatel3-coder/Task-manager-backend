const express = require('express');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const User = require('./models/User');
const Resource = require('./models/Resource'); // Day 4 ka naya Model

const app = express();
app.use(express.json());

// --- 1. DATABASE CONNECTION ---
mongoose.connect('mongodb+srv://patelanjali3_user:Anjali03@cluster0.jgjp78n.mongodb.net/taskmanager=Cluster0')
    .then(() => console.log('MongoDB Connected Successfully'))
    .catch(err => console.log('Connection Error:', err));


// --- HELPER: Security Guard (Token Checker) ---
const auth = (req, res, next) => {
    const token = req.header('x-auth-token');
    if (!token) return res.status(401).json({ message: "No Token, Access Denied" });

    try {
        const decoded = jwt.verify(token, "secretkey123");
        req.user = decoded; 
        next();
    } catch (err) {
        res.status(400).json({ message: "Invalid Token" });
    }
};


// --- 2. AUTH ROUTES (Register & Login) ---
app.post('/register', async (req, res) => {
    const { name, email, password } = req.body;
    try {
        if (!name || !email || !password) return res.status(400).json({ message: "All fields required" });
        const newUser = new User({ name, email, password });
        await newUser.save();
        res.status(201).json({ message: "User Registered Successfully" });
    } catch (err) { res.status(500).json({ message: "Server Error" }); }
});

app.post('/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: "User not found" });
        if (password !== user.password) return res.status(400).json({ message: "Invalid Password" });
        
        const token = jwt.sign({ id: user._id }, "secretkey123", { expiresIn: "1h" });
        res.json({ message: "Login Successful", token: token });
    } catch (err) { res.status(500).json({ message: "Server Error" }); }
});


// --- 3. CRUD ROUTES (Day 4 Task Complete) ---

// A. Create (Naya Resource banana)
app.post('/resources', auth, async (req, res) => {
    const { title, description, category, amount } = req.body;
    try {
        const newResource = new Resource({
            title, description, category, amount,
            createdBy: req.user.id
        });
        await newResource.save();
        res.status(201).json(newResource);
    } catch (err) { res.status(500).json({ message: "Server Error" }); }
});

// B. Get All (Saare resources dekhna)
app.get('/resources', auth, async (req, res) => {
    try {
        const resources = await Resource.find({ createdBy: req.user.id });
        res.json(resources);
    } catch (err) { res.status(500).json({ message: "Server Error" }); }
});

// C. Get Single (Ek specific resource dekhna)
app.get('/resources/:id', auth, async (req, res) => {
    try {
        const resource = await Resource.findById(req.params.id);
        if(!resource) return res.status(404).json({ message: "Resource not found" });
        res.json(resource);
    } catch (err) { res.status(500).json({ message: "Server Error" }); }
});

// D. Update (Resource change karna)
app.put('/resources/:id', auth, async (req, res) => {
    try {
        const updatedResource = await Resource.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedResource);
    } catch (err) { res.status(500).json({ message: "Server Error" }); }
});

// E. Delete (Resource uda dena)
app.delete('/resources/:id', auth, async (req, res) => {
    try {
        await Resource.findByIdAndDelete(req.params.id);
        res.json({ message: "Resource Deleted" });
    } catch (err) { res.status(500).json({ message: "Server Error" }); }
});


// --- SERVER START ---
app.listen(5000, () => console.log('Server is running on port 5000'));