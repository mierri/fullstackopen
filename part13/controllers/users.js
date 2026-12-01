const router = require('express').Router()
const { User, Blog } = require('../models')

router.get('/', async (req, res) => {
  const users = await User.findAll({
    include: {
      model: Blog,
      attributes: { exclude: ['userId'] },
    },
  })
  res.json(users)
})

router.post('/', async (req, res, next) => {
  try {
    const { username, name } = req.body
    const user = await User.create({ username, name })
    return res.json(user)
  } catch (error) {
    return next(error)
  }
})

router.get('/:id', async (req, res) => {
  const throughWhere = {}
  if (req.query.read === 'true') {
    throughWhere.read = true
  } else if (req.query.read === 'false') {
    throughWhere.read = false
  }

  const user = await User.findByPk(req.params.id, {
    attributes: ['name', 'username'],
    include: [
      {
        model: Blog,
        as: 'readings',
        attributes: { exclude: ['userId', 'createdAt', 'updatedAt'] },
        through: {
          attributes: ['read', 'id'],
          where: throughWhere,
        },
      },
    ],
  })

  if (user) {
    return res.json(user)
  }
  return res.status(404).end()
})

router.put('/:username', async (req, res, next) => {
  try {
    const user = await User.findOne({ where: { username: req.params.username } })
    if (!user) {
      return res.status(404).end()
    }
    user.name = req.body.name
    await user.save()
    return res.json(user)
  } catch (error) {
    return next(error)
  }
})

module.exports = router
