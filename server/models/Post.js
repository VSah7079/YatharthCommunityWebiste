const mongoose = (() => {
  try { return require('mongoose'); } catch (e) { return null; }
})();

let Post = null;

if (mongoose) {
  const PostSchema = new mongoose.Schema({
    authorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    authorName: { type: String, required: true },
    authorRole: { type: String, required: true },
    authorAvatar: { type: String },
    district: { type: String, required: true },
    tag: { type: String, required: true },
    content: { type: String, required: true },
    likesCount: { type: Number, default: 0 },
    likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    comments: [{
      author: String,
      text: String,
      time: { type: String, default: 'Just now' },
      createdAt: { type: Date, default: Date.now }
    }],
    isReported: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now }
  });

  try { Post = mongoose.model('Post', PostSchema); }
  catch (e) { Post = mongoose.models.Post; }
}

module.exports = Post;
