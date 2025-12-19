    const express = require('express');
    const app = express()
    const port = 4242

    let data = ['james']

    //middleware (expect json)
    app.use(express.json())
    
    // Website enpoints (these endpoints are for sending back html)
    app.get('/', (req, res) => {
        res.send(`
            <body
            style="background:black;
            color:pink;">
            <h1>DATA:</h1>
                <p>${JSON.stringify(data)}</p>
                <a href="/dashboard">Dashboard</a>
            </body>
            `)
    })

    app.get('/dashboard', (req, res) => {
        res.send(`
            <body>
            <a href="/">Homepage</a>
            </body>
            <h1>Dashboard</h1>
            `)
    })

    // API endpoints
    app.get('/api/data', (req, res) => {
        console.log('This one was for data')
        res.send(data)
    })

    app.post('/api/data', (req, res) => {
        // someone wants to create a usr (for example when singing up)
        const newData = req.body
        console.log(newData)
        data.push(newData.name)
        res.sendStatus(201)
    })

    app.delete('/api/data', (req, res) => {
        data.pop()
        console.log('We deleted the element off the end of the array')
        res.sendStatus(203)
    })
    
    app.listen(port, () => console.log(`Server running on port: ${port}`))