const express = require('express');
require('dotenv').config();
const app = express();

const PORT = process.env.DB_PORT || 3000;
const routes = require('./Routes/routes');
const cors=require('cors');
app.use(cors());

app.use(express.json());
app.use('/api/jobs', routes);

app.listen(PORT, (err) => {
    console.log(`Server is running on port ${PORT}`);
    if(err) console.log(err);
}); 