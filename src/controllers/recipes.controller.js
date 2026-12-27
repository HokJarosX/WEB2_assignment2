const recipesModel = require('../models/recipes.model');

async function getRecipes(req, res) {
    const recipes = await recipesModel.getRecipes(req.query.difficulty);

    res.status(200).json({
        count: recipes.length,
        data: recipes
    });
}

async function getRecipe(req, res) {
    const recipe = await recipesModel.getRecipeById(req.params.id);

    if (!recipe) {
        return res.status(404).json({
            error: {
                status: 404,
                message: 'Recipe not found'
            }
        });
    }

    res.status(200).json({
        data: recipe
    });
}

async function createRecipe(req, res) {
    const recipe = await recipesModel.createRecipe(req.body);

    res.set('Location', `/api/recipes/${recipe.id}`);

    res.status(201).json({
        data: recipe
    });
}

async function replaceRecipe(req, res) {
    const recipe = await recipesModel.replaceRecipe(
        req.params.id,
        req.body
    );

    if (!recipe) {
        return res.status(404).json({
            error: {
                status: 404,
                message: 'Recipe not found'
            }
        });
    }

    res.status(200).json({
        data: recipe
    });
}

async function updateRecipe(req, res) {
    const recipe = await recipesModel.updateRecipe(
        req.params.id,
        req.body
    );

    if (!recipe) {
        return res.status(404).json({
            error: {
                status: 404,
                message: 'Recipe not found'
            }
        });
    }

    res.status(200).json({
        data: recipe
    });
}

async function deleteRecipe(req, res) {
    const deleted = await recipesModel.deleteRecipe(req.params.id);

    if (!deleted) {
        return res.status(404).json({
            error: {
                status: 404,
                message: 'Recipe not found'
            }
        });
    }

    res.status(204).end();
}

module.exports = {
    getRecipes,
    getRecipe,
    createRecipe,
    replaceRecipe,
    updateRecipe,
    deleteRecipe
};