const express = require('express')
const router = express.Router()
const Project = require('../models/Project')

router.get('/', async (req, res) => {
	try {
		const projects = await Project.find().sort({ year: -1, createdAt: -1 }) // newest first
		res.json(projects)
	} catch (error) {
		res.status(500).json({ message: 'Failed to fetch projects' })
	}
})

module.exports = router
