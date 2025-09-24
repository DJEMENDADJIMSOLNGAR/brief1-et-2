// controllers/postController.js
exports.getPosts = (req, res) => {
  res.json([{ id: 'post123', title: 'Titre', content: 'Contenu' }]);
};

exports.createPost = (req, res) => {
  const { title, content } = req.body;
  if (!title) return res.status(400).json({ error: 'Title is required' });
  res.status(201).json({ id: 'post123', title, content });
};
