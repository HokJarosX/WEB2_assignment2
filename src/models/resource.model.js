const fs = require('fs/promises');
const path = require('path');
const crypto = require('crypto');

const dataPath = path.join(__dirname, '../../data/recipes.json');

async function readRecipes() {
    const data = await fs.readFile(dataPath, 'utf-8');
    return JSON.parse(data);
}

async function saveRecipes(recipes) {
    const data = JSON.stringify(recipes, null, 2);
    await fs.writeFile(dataPath, data, 'utf-8');
}

async function getRecipes(difficulty) {
    const recipes = await readRecipes();

    if (!difficulty) {
        return recipes;
    }

    const value = String(difficulty).toLowerCase();

    return recipes.filter(
        recipe => recipe.difficulty.toLowerCase() === value
    );
}

async function getRecipeById(id) {
    const recipes = await readRecipes();

    return recipes.find(recipe => recipe.id === id) || null;
}

async function createRecipe(data) {
    const recipes = await readRecipes();
    const now = new Date().toISOString();

    const newRecipe = {
        id: crypto.randomUUID(),
        name: data.name,
        cuisine: data.cuisine,
        difficulty: data.difficulty,
        cookingTime: data.cookingTime,
        createdAt: now,
        updatedAt: now
    };

    recipes.push(newRecipe);
    await saveRecipes(recipes);

    return newRecipe;
}

async function replaceRecipe(id, data) {
    const recipes = await readRecipes();

    const index = recipes.findIndex(recipe => recipe.id === id);

    if (index === -1) {
        return null;
    }

    const updatedRecipe = {
        id: recipes[index].id,
        name: data.name,
        cuisine: data.cuisine,
        difficulty: data.difficulty,
        cookingTime: data.cookingTime,
        createdAt: recipes[index].createdAt,
        updatedAt: new Date().toISOString()
    };

    recipes[index] = updatedRecipe;
    await saveRecipes(recipes);

    return updatedRecipe;
}

async function updateRecipe(id, data) {
    const recipes = await readRecipes();

    const index = recipes.findIndex(recipe => recipe.id === id);

    if (index === -1) {
        return null;
    }

    const updatedRecipe = {
        ...recipes[index],
        ...data,
        updatedAt: new Date().toISOString()
    };

    recipes[index] = updatedRecipe;
    await saveRecipes(recipes);

    return updatedRecipe;
}

async function deleteRecipe(id) {
    const recipes = await readRecipes();

    const index = recipes.findIndex(recipe => recipe.id === id);

    if (index === -1) {
        return false;
    }

    recipes.splice(index, 1);
    await saveRecipes(recipes);

    return true;
}

function validateRecipe(data, isPartial = false) {
    const errors = [];

    if (!data || typeof data !== 'object' || Array.isArray(data)) {
        return ['Body must be a JSON object'];
    }

    const requiredFields = [
        'name',
        'cuisine',
        'difficulty',
        'cookingTime'
    ];

    for (const field of requiredFields) {
        if (!isPartial && data[field] === undefined) {
            errors.push(`${field} is required`);
        }
    }

    if (
        data.name !== undefined &&
        (typeof data.name !== 'string' || data.name.trim() === '')
    ) {
        errors.push('name must be a non-empty string');
    }

    if (
        data.cuisine !== undefined &&
        (typeof data.cuisine !== 'string' || data.cuisine.trim() === '')
    ) {
        errors.push('cuisine must be a non-empty string');
    }

    if (
        data.difficulty !== undefined &&
        !['easy', 'medium', 'hard'].includes(data.difficulty)
    ) {
        errors.push('difficulty must be easy, medium or hard');
    }

    if (
        data.cookingTime !== undefined &&
        (!Number.isInteger(data.cookingTime) || data.cookingTime <= 0)
    ) {
        errors.push('cookingTime must be a positive integer');
    }

    const allowedFields = [
        'name',
        'cuisine',
        'difficulty',
        'cookingTime'
    ];

    for (const field of Object.keys(data)) {
        if (!allowedFields.includes(field)) {
            errors.push(`${field} is not allowed`);
        }
    }

    return errors;
}

module.exports = {
    getRecipes,
    getRecipeById,
    createRecipe,
    replaceRecipe,
    updateRecipe,
    deleteRecipe,
    validateRecipe
};