import express from 'express';
import { body, validationResult } from 'express-validator';
import Snippet from '../models/Snippet.js';
import Comment from '../models/Comment.js';
import User from '../models/User.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 12;
  const skip = (page - 1) * limit;

  try {
    const query = { isPublic: true };
    
    if (req.query.language) {
      query.language = req.query.language;
    }
    if (req.query.tag) {
      query.tags = req.query.tag;
    }

    const [snippets, total] = await Promise.all([
      Snippet.find(query)
        .populate('author', 'username avatar')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Snippet.countDocuments(query)
    ]);

    res.json({
      snippets,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/trending', async (req, res) => {
  try {
    const snippets = await Snippet.find({ isPublic: true })
      .populate('author', 'username avatar')
      .sort({ likesCount: -1, commentsCount: -1 })
      .limit(10);
    res.json(snippets);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/user/:username', async (req, res) => {
  try {
    const user = await User.findOne({ username: req.params.username });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const snippets = await Snippet.find({ author: user._id, isPublic: true })
      .populate('author', 'username avatar')
      .sort({ createdAt: -1 });

    res.json(snippets);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const snippet = await Snippet.findById(req.params.id)
      .populate('author', 'username avatar bio');
    
    if (!snippet) {
      return res.status(404).json({ message: 'Snippet not found' });
    }

    res.json(snippet);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/', protect, [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('code').trim().notEmpty().withMessage('Code is required'),
  body('language').notEmpty().withMessage('Language is required')
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { title, description, code, language, tags, isPublic } = req.body;

  try {
    const snippet = await Snippet.create({
      title,
      description,
      code,
      language,
      tags: tags || [],
      author: req.user._id,
      isPublic: isPublic !== false
    });

    await User.findByIdAndUpdate(req.user._id, { $inc: { snippetsCount: 1 } });

    const populatedSnippet = await Snippet.findById(snippet._id)
      .populate('author', 'username avatar');

    res.status(201).json(populatedSnippet);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.put('/:id', protect, async (req, res) => {
  try {
    let snippet = await Snippet.findById(req.params.id);
    
    if (!snippet) {
      return res.status(404).json({ message: 'Snippet not found' });
    }

    if (snippet.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const { title, description, code, language, tags, isPublic } = req.body;
    
    snippet = await Snippet.findByIdAndUpdate(
      req.params.id,
      { title, description, code, language, tags, isPublic },
      { new: true, runValidators: true }
    ).populate('author', 'username avatar');

    res.json(snippet);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/:id', protect, async (req, res) => {
  try {
    const snippet = await Snippet.findById(req.params.id);
    
    if (!snippet) {
      return res.status(404).json({ message: 'Snippet not found' });
    }

    if (snippet.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await Snippet.findByIdAndDelete(req.params.id);
    await Comment.deleteMany({ snippet: req.params.id });
    await User.findByIdAndUpdate(req.user._id, { $inc: { snippetsCount: -1 } });

    res.json({ message: 'Snippet deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/:id/like', protect, async (req, res) => {
  try {
    const snippet = await Snippet.findById(req.params.id);
    
    if (!snippet) {
      return res.status(404).json({ message: 'Snippet not found' });
    }

    const likeIndex = snippet.likes.indexOf(req.user._id);
    
    if (likeIndex > -1) {
      snippet.likes.splice(likeIndex, 1);
      snippet.likesCount = Math.max(0, snippet.likesCount - 1);
    } else {
      snippet.likes.push(req.user._id);
      snippet.likesCount += 1;
      await User.findByIdAndUpdate(snippet.author, { $inc: { likesReceived: 1 } });
    }

    await snippet.save();
    res.json({ likesCount: snippet.likesCount, liked: likeIndex === -1 });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/:id/comments', async (req, res) => {
  try {
    const comments = await Comment.find({ snippet: req.params.id })
      .populate('author', 'username avatar')
      .sort({ createdAt: -1 });
    res.json(comments);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/:id/comments', protect, [
  body('content').trim().notEmpty().withMessage('Comment content is required')
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const snippet = await Snippet.findById(req.params.id);
    
    if (!snippet) {
      return res.status(404).json({ message: 'Snippet not found' });
    }

    const comment = await Comment.create({
      snippet: req.params.id,
      author: req.user._id,
      content: req.body.content
    });

    await Snippet.findByIdAndUpdate(req.params.id, { $inc: { commentsCount: 1 } });

    const populatedComment = await Comment.findById(comment._id)
      .populate('author', 'username avatar');

    res.status(201).json(populatedComment);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/comments/:id', protect, async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);
    
    if (!comment) {
      return res.status(404).json({ message: 'Comment not found' });
    }

    if (comment.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await Comment.findByIdAndDelete(req.params.id);
    await Snippet.findByIdAndUpdate(comment.snippet, { $inc: { commentsCount: -1 } });

    res.json({ message: 'Comment deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
