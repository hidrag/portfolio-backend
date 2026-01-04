const mongoose = require('mongoose')

const SkillSchema = new mongoose.Schema({
	category: { type: String, required: true },
	items: [String],
})

module.exports = mongoose.model('Skill', SkillSchema)
