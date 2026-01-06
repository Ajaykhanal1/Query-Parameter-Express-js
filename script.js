const express = require('express');
const app = express();

app.get('/users',(req,res)=>{
    const age = Number(req.query.age);

    if (req.query.age && isNaN(age)){
        return res.status(400).send(`Age must be a number`);
    }

    res.send(`Age: ${age}`);
});

app.listen(3000)