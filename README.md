# Assignment 2 - Recipes API

## Student information

- Name: Yaroslav Samonov
- Group: SE-2530
- Last digit of student ID: 3
- Variant: 3 - Recipes

## Installation and running

Install dependencies:

```bash
npm install
Start the server in watch mode:
npm run dev


The server uses port 3000 by default.
Endpoints
Method	Path	Description
GET	/	API information
GET	/api/recipes	Get all recipes
GET	/api/recipes?difficulty=easy	Filter recipes
GET	/api/recipes/:id	Get one recipe
POST	/api/recipes	Create a recipe
PUT	/api/recipes/:id	Replace a recipe
PATCH	/api/recipes/:id	Update selected fields
DELETE	/api/recipes/:id	Delete a recipe
Architecture
A request first passes through the request ID middleware
and the logger middleware. Express JSON middleware parses
the request body, and the router sends the request to the
matching route.

The controller reads request data, calls the model and
sends the JSON response. The model reads and writes recipe
records in data/recipes.json and contains the validation
rules.

Unknown paths and errors are handled by the not-found
middleware and the centralized error handler.
