const express = require('express');
const app = express()
const port = 3001

app.get('/', (req, res) => {
    res.send('This is Home Page');
});
app.get('/about', (req, res) => {
    res.send('This is About Page');
});
app.get('/products', (req, res) => {
    res.send('This is Products Page');
});
app.use((req, res) => {
    res.status(404).send('<h1>404 - Page Not Found</h1>');
});


app.listen(port, () => {
  console.log(` App listening on port ${port}`)
})