const mongoose = require('mongoose');

// In-memory mock storage for testing without MongoDB
let mockJobs = [];
let mockJobIdCounter = 1;

const NoteSchema = new mongoose.Schema({
  text: { type: String, required: true },
  round: {
    type: String,
    enum: ['General', 'Round 1', 'HR', 'Technical', 'Final'],
    default: 'General',
  },
  createdAt: { type: Date, default: Date.now },
});

const AIResultSchema = new mongoose.Schema({
  matchScore: { type: Number },
  requiredSkills: { type: [String], default: [] },
  missingSkills: { type: [String], default: [] },
  prepTips: { type: [String], default: [] },
  analysedAt: { type: Date },
});

const JobSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    company: { type: String, required: true },
    status: {
      type: String,
      enum: ['Applied', 'Interview', 'Offer', 'Rejected'],
      default: 'Applied',
    },
    jobDescription: { type: String, default: '' },
    jdLink: { type: String, default: '' },
    notes: { type: [NoteSchema], default: [] },
    aiResult: { type: AIResultSchema, default: null },
    appliedDate: { type: Date, default: Date.now },
    interviewDate: { type: Date, default: null },
    deadlineDate: { type: Date, default: null },
    offerExpiryDate: { type: Date, default: null },
  },
  { timestamps: true }
);

// Helper to create chainable query object
class QueryBuilder {
  constructor(promise) {
    this.promise = promise;
  }

  select(fields) {
    // In mock, we just ignore select() for simplicity
    return this;
  }

  sort(sortObj) {
    // Simple sort implementation
    if (this.promise instanceof Promise) {
      return new QueryBuilder(
        this.promise.then(results => {
          if (!Array.isArray(results)) return results;
          const key = Object.keys(sortObj)[0];
          const order = sortObj[key];
          return results.sort((a, b) => {
            if (!a[key] || !b[key]) return 0;
            return order === -1 ? b[key] - a[key] : a[key] - b[key];
          });
        })
      );
    }
    return this;
  }

  then(onFulfilled, onRejected) {
    return this.promise.then(onFulfilled, onRejected);
  }

  catch(onRejected) {
    return this.promise.catch(onRejected);
  }
}

// Mock Model for USE_MOCK_DB mode
class MockJobModel {
  static find(query) {
    const results = mockJobs.filter(job => {
      if (query?.user) return job.user === query.user;
      return true;
    });
    return new QueryBuilder(Promise.resolve(results));
  }

  static async findById(id) {
    return mockJobs.find(j => j._id === id);
  }

  static async findOne(query) {
    return mockJobs.find(job => {
      for (const [key, value] of Object.entries(query || {})) {
        if (job[key] !== value) return false;
      }
      return true;
    });
  }

  static async create(data) {
    const newJob = {
      _id: mockJobIdCounter++,
      ...data,
      notes: data.notes || [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    mockJobs.push(newJob);
    return newJob;
  }

  static findByIdAndUpdate(id, updates, options = {}) {
    const job = mockJobs.find(j => j._id === id);
    if (!job) return new QueryBuilder(Promise.resolve(null));
    
    // Handle MongoDB's $set operator
    const actualUpdates = updates.$set || updates;
    Object.assign(job, actualUpdates, { updatedAt: new Date() });
    return new QueryBuilder(Promise.resolve(job));
  }

  static async findOneAndUpdate(query, updates, options = {}) {
    const job = await MockJobModel.findOne(query);
    if (!job) return null;
    
    const actualUpdates = updates.$set || updates;
    Object.assign(job, actualUpdates, { updatedAt: new Date() });
    return job;
  }

  static async findOneAndDelete(query) {
    const idx = mockJobs.findIndex(job => {
      for (const [key, value] of Object.entries(query || {})) {
        if (job[key] !== value) return false;
      }
      return true;
    });
    if (idx === -1) return null;
    return mockJobs.splice(idx, 1)[0];
  }

  static async findByIdAndDelete(id) {
    const idx = mockJobs.findIndex(j => j._id === id);
    if (idx === -1) return null;
    return mockJobs.splice(idx, 1)[0];
  }
}

// Export real or mock model based on USE_MOCK_DB
if (process.env.USE_MOCK_DB === 'true') {
  module.exports = MockJobModel;
} else {
  module.exports = mongoose.model('Job', JobSchema);
}
