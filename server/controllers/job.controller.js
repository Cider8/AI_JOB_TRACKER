const Job = require('../models/Job');

exports.getAllJobs = async (req, res) => {
  const jobs = await Job.find({ user: req.user.id }).sort({ updatedAt: -1 });
  res.json(jobs);
};

exports.getJobById = async (req, res) => {
  const job = await Job.findOne({ _id: req.params.id, user: req.user.id });
  if (!job) {
    return res.status(404).json({ message: 'Job not found' });
  }
  res.json(job);
};

exports.createJob = async (req, res) => {
  const {
    title,
    company,
    status,
    jobDescription,
    jdLink,
    notes,
    appliedDate,
    interviewDate,
    deadlineDate,
    offerExpiryDate,
  } = req.body;
  if (!title?.trim() || !company?.trim()) {
    return res.status(400).json({ message: 'Title and company are required' });
  }
  const job = await Job.create({
    user: req.user.id,
    title: title.trim(),
    company: company.trim(),
    status: status || 'Applied',
    jobDescription: jobDescription ?? '',
    jdLink: jdLink ?? '',
    notes: Array.isArray(notes) ? notes : [],
    appliedDate: appliedDate ? new Date(appliedDate) : new Date(),
    interviewDate: interviewDate ? new Date(interviewDate) : null,
    deadlineDate: deadlineDate ? new Date(deadlineDate) : null,
    offerExpiryDate: offerExpiryDate ? new Date(offerExpiryDate) : null,
  });
  res.status(201).json(job);
};

exports.updateJob = async (req, res) => {
  const allowed = [
    'title',
    'company',
    'status',
    'jobDescription',
    'jdLink',
    'notes',
    'appliedDate',
    'interviewDate',
    'deadlineDate',
    'offerExpiryDate',
  ];
  const updates = {};
  for (const key of allowed) {
    if (key in req.body) {
      if (key.endsWith('Date') && req.body[key] !== null && req.body[key] !== '') {
        updates[key] = new Date(req.body[key]);
      } else {
        updates[key] = req.body[key];
      }
    }
  }
  const job = await Job.findOneAndUpdate(
    { _id: req.params.id, user: req.user.id },
    { $set: updates },
    { new: true, runValidators: true }
  );
  if (!job) {
    return res.status(404).json({ message: 'Job not found' });
  }
  res.json(job);
};

exports.deleteJob = async (req, res) => {
  const job = await Job.findOneAndDelete({ _id: req.params.id, user: req.user.id });
  if (!job) {
    return res.status(404).json({ message: 'Job not found' });
  }
  res.json({ success: true });
};

exports.addNote = async (req, res) => {
  const { text, round } = req.body;
  if (!text?.trim()) {
    return res.status(400).json({ message: 'Note text is required' });
  }
  const job = await Job.findOne({ _id: req.params.id, user: req.user.id });
  if (!job) {
    return res.status(404).json({ message: 'Job not found' });
  }
  const rounds = ['General', 'Round 1', 'HR', 'Technical', 'Final'];
  const r = rounds.includes(round) ? round : 'General';
  job.notes.push({ text: text.trim(), round: r });
  await job.save();
  res.json(job);
};
