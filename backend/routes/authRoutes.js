const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const users = require('../models/User');

const JWT_SECRET = process.env.JWT_SECRET || 'development-secret-change-before-deployment';

// User Registration
router.post('/register', async (req, res) => {
    try {
        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({
                message: 'All fields are required'
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: 'Password must be at least 8 characters'
            });
        }

        const existingUser = users.find(
            user => user.email === email.trim().toLowerCase()
        );

        if (existingUser) {
            return res.status(409).json({
                message: 'Email already registered'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = {
            id: Date.now(),
            username: username.trim(),
            email: email.trim().toLowerCase(),
            password: hashedPassword
        };

        users.push(newUser);

        res.status(201).json({
            message: 'Registration successful'
        });

    } catch (error) {
        res.status(500).json({
            message: 'Registration failed'
        });
    }
});

// User Login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: 'Email and password are required'
            });
        }

        const user = users.find(
            user => user.email === email.trim().toLowerCase()
        );

        if (!user) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        const isPasswordValid = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        const token = jwt.sign(
            { id: user.id, email: user.email },
            JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.json({
            message: 'Login successful',
            token,
            username: user.username
        });

    } catch (error) {
        res.status(500).json({
            message: 'Login failed'
        });
    }
});

module.exports = router;