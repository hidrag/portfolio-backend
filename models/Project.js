const mongoose = require('mongoose')

const ProjectSchema = new mongoose.Schema(
	{
		title: {
			type: String,
			required: true,
		},

		year: {
			type: Number,
			required: true,
		},

		description: {
			type: String,
			required: true,
		},

		tech: {
			type: [String],
			default: [],
		},

		// Your role in the project
		role: {
			type: String,
			required: true,
		},

		// cms | engineering
		projectType: {
			type: String,
			enum: ['cms', 'engineering'],
			required: true,
		},

		// Live project URL (mainly CMS)
		live: {
			type: String,
			default: null,
		},

		// Featured image (card thumbnail)
		image: {
			type: String,
			default: null,
		},

		// Additional screenshots (gallery)
		screenshots: {
			type: [String],
			default: [],
		},

		// GitHub repo (engineering projects)
		github: {
			type: String,
			default: null,
		},
	},
	{ timestamps: true }
)

module.exports = mongoose.model('Project', ProjectSchema)
