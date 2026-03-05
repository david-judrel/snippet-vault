import express from 'express';
import Snippet from '../models/Snippet.js';
import User from '../models/User.js';

const router = express.Router();

router.get('/', async (req, res) => {
  const { q, language, tags, page = 1, limit = 20 } = req.query;
  
  try {
    const query = { isPublic: true };
    
    if (q) {
      query.$text = { $search: q };
    }
    
    if (language) {
      query.language = language;
    }
    
    if (tags) {
      const tagArray = tags.split(',').map(t => t.trim());
      query.tags = { $in: tagArray };
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [snippets, total] = await Promise.all([
      Snippet.find(query)
        .populate('author', 'username avatar')
        .sort(q ? { score: { $meta: 'textScore' } } : { createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit)),
      Snippet.countDocuments(query)
    ]);

    res.json({
      snippets,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/tags', async (req, res) => {
  try {
    const tags = await Snippet.aggregate([
      { $match: { isPublic: true } },
      { $unwind: '$tags' },
      { $group: { _id: '$tags', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 20 }
    ]);
    res.json(tags);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/languages', async (req, res) => {
  try {
    const languages = await Snippet.aggregate([
      { $match: { isPublic: true } },
      { $group: { _id: '$language', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);
    res.json(languages);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
