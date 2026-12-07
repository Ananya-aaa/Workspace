const express = require('express');
const mongoose = require('mongoose');

const router = express.Router();

const {
  getProjects,
  getProjectById,
  createProject,
  replaceProject,
  updateProject,
  deleteProject,
} = require('../controllers/projectController');

const validateProjectId = (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({
      message: 'Invalid Project ID',
    });
  }

  next();
};

router.get('/', getProjects);
router.get('/:id', validateProjectId, getProjectById);
router.post('/', createProject);
router.put('/:id', validateProjectId, replaceProject);
router.patch('/:id', validateProjectId, updateProject);
router.delete('/:id', validateProjectId, deleteProject);

module.exports = router;