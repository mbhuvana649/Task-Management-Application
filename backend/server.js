const express = require('express');
const cors = require('cors');
const taskRoutes=require('./routes/taskRoutes');
const authRoutes=require('./routes/authRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/tasks',taskRoutes);
app.use('/api/auth',authRoutes);

app.get('/', (req, res) => {
    res.send('Task Manager Backend is Running!');
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});