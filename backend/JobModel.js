const mongoose = require('mongoose');

const JobSchema = new mongoose.Schema(
  {
    taskName: {
      type: String,
      required: true
    },
    payload: {
      type: Object,
      required: true
    },
    priority: {
      type: String,
      enum: ['Low', 'Medium', 'High'],
      required: true
    },
    status: {
      type: String,
      enum: ['pending', 'running', 'completed'],
      default: 'pending'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Job', JobSchema);
