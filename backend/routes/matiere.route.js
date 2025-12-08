const express = require('express')
const { getCountController, getByIdFiliere } = require('../controllers/controller.matiere')
const route = express.Router()

route.get('/count',getCountController)
route.get('/:id',getByIdFiliere)
module.exports = route