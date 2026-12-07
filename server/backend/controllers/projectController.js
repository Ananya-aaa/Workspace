const Project = require('../models/Project');

// GET all projects
const getProjects = async (req, res) => {
  try {
    const projects = await Project.find();

    res.json({
      message: 'Projects retrieved successfully!',
      projects,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to retrieve projects',
      error: error.message,
    });
  }
};

// GET one project
const getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        message: 'Project not found',
      });
    }

    res.json({
      message: 'Project retrieved successfully!',
      project,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to retrieve project',
      error: error.message,
    });
  }
};

// POST a new project
const createProject = async (req, res) => {
  try {
    const newProject = new Project(req.body);
    const savedProject = await newProject.save();

    res.status(201).json({
      message: 'Project created successfully!',
      project: savedProject,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        message: 'Validation failed',
        error: error.message,
      });
    }

    res.status(500).json({
      message: 'Failed to create project',
      error: error.message,
    });
  }
};

// PUT - replace project fields
const replaceProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        message: 'Project not found',
      });
    }

    project.name = req.body.name;
    project.description = req.body.description;
    project.status = req.body.status;

    const updatedProject = await project.save();

    res.json({
      message: 'Project replaced successfully!',
      project: updatedProject,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        message: 'Validation failed',
        error: error.message,
      });
    }

    res.status(500).json({
      message: 'Failed to replace project',
      error: error.message,
    });
  }
};

// PATCH - update selected fields
const updateProject = async (req, res) => {
  try {
    const updatedProject = await Project.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedProject) {
      return res.status(404).json({
        message: 'Project not found',
      });
    }

    res.json({
      message: 'Project updated successfully!',
      project: updatedProject,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        message: 'Validation failed',
        error: error.message,
      });
    }

    res.status(500).json({
      message: 'Failed to update project',
      error: error.message,
    });
  }
};

// DELETE a project
const deleteProject = async (req, res) => {
  try {
    const deletedProject = await Project.findByIdAndDelete(req.params.id);

    if (!deletedProject) {
      return res.status(404).json({
        message: 'Project not found',
      });
    }

    res.json({
      message: 'Project deleted successfully!',
      project: deletedProject,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to delete project',
      error: error.message,
    });
  }
};

module.exports = {
  getProjects,
  getProjectById,
  createProject,
  replaceProject,
  updateProject,
  deleteProject,
};