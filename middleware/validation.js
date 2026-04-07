
const validateItem = (req, res, next) => {
    const { name, category, quantity, price } = req.body;


    if (!name || !category || quantity === undefined || price === undefined) {
        return res.status(400).json({
            success: false,
            message: "Validation Error: name, category, quantity, and price are all required."
        });
    }

  
    if (isNaN(quantity) || isNaN(price)) {
        return res.status(400).json({
            success: false,
            message: "Validation Error: Quantity and Price must be numbers."
        });
    }


    next();
};

module.exports = validateItem;
