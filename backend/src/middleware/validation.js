const mongoose = require('mongoose');

// Middleware pour valider les ObjectId MongoDB
exports.validateObjectId = (req, res, next) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({
      success: false,
      error: 'ID invalide'
    });
  }
  next();
};

// Middleware pour valider les données d'un produit
exports.validateProduct = (req, res, next) => {
  const { name, description, price, inStock } = req.body;

  // Validation des champs pour POST
  if (req.method === 'POST') {
    if (!name || !description || price === undefined || inStock === undefined) {
      return res.status(400).json({
        success: false,
        error: 'Tous les champs sont obligatoires (name, description, price, inStock)'
      });
    }
  }

  // Validation du type de price
  if (price !== undefined) {
    if (typeof price !== 'number' || price < 0) {
      return res.status(400).json({
        success: false,
        error: 'Le prix doit être un nombre positif'
      });
    }
  }

  // Validation du type de inStock
  if (inStock !== undefined) {
    if (typeof inStock !== 'boolean') {
      return res.status(400).json({
        success: false,
        error: 'inStock doit être un booléen'
      });
    }
  }

  next();
};
