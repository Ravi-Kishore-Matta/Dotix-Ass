const express = require('express');
const axios = require('axios');
const Job = require('./JobModel');

const router = express.Router();

/* CREATE JOB */
router.post('/jobs', async (req, res) => {
  try {
    const job = await Job.create(req.body);
    res.status(201).json(job);
  } catch (err) {
    res.status(500).json(err);
  }
});

/* LIST JOBS */
router.get('/jobs', async (req, res) => {
  const jobs = await Job.find().sort({ createdAt: -1 });
  res.json(jobs);
});

/* JOB DETAIL */
router.get('/jobs/:id', async (req, res) => {
  const job = await Job.findById(req.params.id);
  res.json(job);
});

/* RUN JOB */
router.post('/run-job/:id', async (req, res) => {
  const jobId = req.params.id;

  await Job.findByIdAndUpdate(jobId, { status: 'running' });

  setTimeout(async () => {
    const job = await Job.findByIdAndUpdate(
      jobId,
      { status: 'completed' },
      { new: true }
    );

    await axios.post(process.env.WEBHOOK_URL, {
      jobId: job._id,
      taskName: job.taskName,
      priority: job.priority,
      payload: job.payload,
      completedAt: new Date()
    });

    console.log('Webhook sent');
  }, 3000);

  res.json({ message: 'Job started' });
});

module.exports = router;
