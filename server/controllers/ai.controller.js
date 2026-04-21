const Job = require('../models/Job');
const User = require('../models/User');
const { analyseJobDescription } = require('../services/gemini.service');

exports.analyseJob = async (req, res) => {
  try {
    const job = await Job.findOne({ _id: req.params.id, user: req.user.id });
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    const jd =
      typeof req.body?.jobDescription === 'string' && req.body.jobDescription.trim()
        ? req.body.jobDescription.trim()
        : job.jobDescription?.trim();

    if (!jd) {
      return res.status(400).json({
        message: 'Add a job description to the application or send jobDescription in the request body',
      });
    }

    if (req.body?.jobDescription) {
      job.jobDescription = jd;
    }

    const user = await User.findById(req.user.id);
    if (!user.skills?.length) {
      return res.status(400).json({ message: 'Please add your skills in Profile first' });
    }

    const aiResult = await analyseJobDescription(jd, user.skills);
    job.aiResult = { ...aiResult, analysedAt: new Date() };
    await job.save();

    res.json({ success: true, aiResult: job.aiResult, job });
  } catch (err) {
    console.error('Gemini error:', err.message);
    res.status(500).json({ message: 'AI analysis failed. Try again.' });
  }
};
