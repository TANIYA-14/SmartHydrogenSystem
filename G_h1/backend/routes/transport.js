const express = require('express')
const router = express.Router()
const { calculateRoute } = require('../controllers/transportController')

router.post('/route', calculateRoute)

module.exports = router