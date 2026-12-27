const express = require('express');

const requestId = require('./middleware/requestId');
const logger = require('./middleware/logger');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const recipesRouter = require('./routes/recipes.routes');

const app = express();

app.use(requestId);
app.use(logger);
app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).json({
        name: 'Iaroslav Samonov',
        group: 'SE-2530',
        variant: 3,
        resource: 'Recipes',
        endpoints: [
            'GET /api/recipes',
            'GET /api/recipes/:id',
            'POST /api/recipes',
            'PUT /api/recipes/:id',
            'PATCH /api/recipes/:id',
            'DELETE /api/recipes/:id'
        ]
    });
});

app.use('/api/recipes', recipesRouter);

app.use(notFound);
app.use(errorHandler);

module.exports = app;