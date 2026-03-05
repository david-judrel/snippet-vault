import mongoose from 'mongoose';

const commentSchema = new mongoose.Schema({
  snippet: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Snippet',
    required: true
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  content: {
    type: String,
    required: [true, 'Comment content is required'],
    maxlength: 1000
  }
}, {
  timestamps: true
});

export default mongoose.model('Comment', commentSchema);
