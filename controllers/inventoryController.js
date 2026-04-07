const inventory = require('../model/inventoryData');


exports.getAllItems = (req, res) => {
    let results = [...inventory];
    const { category, name } = req.query;

    if (category) {
        results = results.filter(item => item.category.toLowerCase() === category.toLowerCase());
    }
    if (name) {
        results = results.filter(item => item.name.toLowerCase().includes(name.toLowerCase()));
    }
    res.json(results);
};


exports.addItem = (req, res) => {
    const newItem = { id: Date.now(), ...req.body };
    inventory.push(newItem);
    res.status(201).json(newItem);
};


exports.updateItem = (req, res) => {
    const { id } = req.params;
    const index = inventory.findIndex(item => item.id == id);
    if (index !== -1) {
        inventory[index] = { ...inventory[index], ...req.body };
        res.json(inventory[index]);
    } else {
        res.status(404).json({ message: "Item not found" });
    }
};


exports.deleteItem = (req, res) => {
    const { id } = req.params;
    const index = inventory.findIndex(item => item.id == id);
    if (index !== -1) {
        inventory.splice(index, 1);
        res.json({ message: "Item deleted successfully" });
    } else {
        res.status(404).json({ message: "Item not found" });
    }
};
