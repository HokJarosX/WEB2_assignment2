const express = require('express');

const recipesController = require('../controllers/recipes.controller');
const validate = require('../middleware/validate');
const methodNotAllowed = require('../middleware/methodNotAllowed');

const { validateRecipe } = require('../models/recipes.model');

const router = express.Router();

router.route('/')
    .head(methodNotAllowed('GET, POST'))
    .get(recipesController.getRecipes)
    .post(
        validate(validateRecipe),
        recipesController.createRecipe
    )
    .all(methodNotAllowed('GET, POST'));

router.route('/:id')
    .head(methodNotAllowed('GET, PUT, PATCH, DELETE'))
    .get(recipesController.getRecipe)
    .put(
        validate(validateRecipe),
        recipesController.replaceRecipe
    )
    .patch(
        validate(validateRecipe, true),
        recipesController.updateRecipe
    )
    .delete(recipesController.deleteRecipe)
    .all(methodNotAllowed('GET, PUT, PATCH, DELETE'));

module.exports = router;