const express = require('express');
const fs = require('fs');
const cors = require('cors');
const bodyParser = require('body-parser');


const app = express();
const PORT = 5000;
const DATA_FILE = './items.json';


app.use(cors());
app.use(bodyParser.json());


// Get all items
app.get('/api/items', (req, res) => {
const data = JSON.parse(fs.readFileSync(DATA_FILE));
res.json(data);
});


// Add a new item
app.post('/api/items', (req, res) => {
const items = JSON.parse(fs.readFileSync(DATA_FILE));
const newItem = req.body;
newItem.id = items.length ? items[items.length - 1].id + 1 : 1;
items.push(newItem);
fs.writeFileSync(DATA_FILE, JSON.stringify(items, null, 2));
res.json({ message: 'Item added successfully', item: newItem });
});


// Delete an item
app.delete('/api/items/:id', (req, res) => {
const items = JSON.parse(fs.readFileSync(DATA_FILE));
const id = parseInt(req.params.id);
const updatedItems = items.filter(item => item.id !== id);
fs.writeFileSync(DATA_FILE, JSON.stringify(updatedItems, null, 2));
res.json({ message: 'Item deleted successfully' });
});


app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));