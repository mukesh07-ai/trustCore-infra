import { Request, Response } from 'express';
import * as projectRepo from '../repositories/project.repository';

export async function getProjects(req: Request, res: Response) {
  try {
    const type = req.query.type as string | undefined;
    const developer = req.query.developer as string | undefined;

    const projects = await projectRepo.getAllProjects(type, developer);

    return res.status(200).json({
      success: true,
      count: projects.length,
      projects,
    });
  } catch (error) {
    console.error('Error fetching projects:', error);
    return res.status(500).json({
      success: false,
      error: 'An internal server error occurred while retrieving projects.',
    });
  }
}

export async function getProjectBySlug(req: Request, res: Response) {
  try {
    const slug = req.params.slug;
    const project = await projectRepo.getProjectBySlug(slug);

    if (!project) {
      return res.status(404).json({
        success: false,
        error: `Property project not found with slug: ${slug}`,
      });
    }

    return res.status(200).json({
      success: true,
      project,
    });
  } catch (error) {
    console.error(`Error fetching project by slug ${req.params.slug}:`, error);
    return res.status(500).json({
      success: false,
      error: 'An internal server error occurred while retrieving the project details.',
    });
  }
}
