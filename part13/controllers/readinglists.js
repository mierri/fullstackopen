const router = require('express').Router()
const { ReadingList, Blog, User } = require('../models')
const { tokenExtractor } = require('../util/middleware')

router.post('/', async (req, res, next) => {
  try {
    const { blogId, userId } = req.body
    if (!blogId || !userId) {
      return res.status(400).json({ error: 'blogId and userId are required' })
    }

    const blog = await Blog.findByPk(blogId)
    if (!blog) {
      return res.status(404).json({ error: 'blog not found' })
    }

    const user = await User.findByPk(userId)
    if (!user) {
      return res.status(404).json({ error: 'user not found' })
    }

    const entry = await ReadingList.create({
      blogId,
      userId,
      read: false,
    })

    return res.json(entry)
  } catch (error) {
    return next(error)
  }
})

router.put('/:id', tokenExtractor, async (req, res, next) => {
  try {
    const entry = await ReadingList.findByPk(req.params.id)
    if (!entry) {
      return res.status(404).end()
    }

    if (entry.userId !== req.decodedToken.id) {
      return res.status(401).json({ error: 'only the owner can update reading status' })
    }

    entry.read = req.body.read
    await entry.save()
    return res.json(entry)
  } catch (error) {
    return next(error)
  }
})

module.exports = router
