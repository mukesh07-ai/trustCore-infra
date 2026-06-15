import { Request, Response } from 'express';
import * as blogRepo from '../repositories/blog.repository';

export async function getBlogs(req: Request, res: Response) {
  try {
    const category = req.query.category as string | undefined;
    const blogs = await blogRepo.getAllBlogs(category);

    return res.status(200).json({
      success: true,
      count: blogs.length,
      blogs,
    });
  } catch (error) {
    console.error('Error fetching blogs:', error);
    return res.status(500).json({
      success: false,
      error: 'An internal server error occurred while retrieving blog posts.',
    });
  }
}

export async function getBlogBySlug(req: Request, res: Response) {
  try {
    const slug = req.params.slug;
    const blog = await blogRepo.getBlogBySlug(slug);

    if (!blog) {
      return res.status(404).json({
        success: false,
        error: `Blog article not found with slug: ${slug}`,
      });
    }

    return res.status(200).json({
      success: true,
      blog,
    });
  } catch (error) {
    console.error(`Error fetching blog by slug ${req.params.slug}:`, error);
    return res.status(500).json({
      success: false,
      error: 'An internal server error occurred while retrieving the blog article.',
    });
  }
}
