const mongoose = require('mongoose');

// In-memory mock storage for testing without MongoDB
let mockUsers = [];
let mockIdCounter = 1;

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    skills: { type: [String], default: [] },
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

  then(onFulfilled, onRejected) {
    return this.promise.then(onFulfilled, onRejected);
  }

  catch(onRejected) {
    return this.promise.catch(onRejected);
  }
}

// Mock Model for USE_MOCK_DB mode
class MockUserModel {
  static async findOne(query) {
    const email = query?.email?.toLowerCase?.() || query?.email;
    return mockUsers.find(u => 
      email ? u.email === email : 
      query?._id ? u._id === query._id : false
    );
  }

  static findById(id) {
    const user = mockUsers.find(u => u._id === id);
    return new QueryBuilder(Promise.resolve(user));
  }

  static async create(data) {
    const newUser = {
      _id: mockIdCounter++,
      ...data,
      email: data.email.toLowerCase(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    mockUsers.push(newUser);
    return newUser;
  }

  static findByIdAndUpdate(id, updates, options = {}) {
    const job = mockUsers.find(u => u._id === id);
    if (!job) return new QueryBuilder(Promise.resolve(null));
    
    Object.assign(job, updates, { updatedAt: new Date() });
    return new QueryBuilder(Promise.resolve(job));
  }
}

// Export real or mock model based on USE_MOCK_DB
if (process.env.USE_MOCK_DB === 'true') {
  module.exports = MockUserModel;
} else {
  module.exports = mongoose.model('User', UserSchema);
}
