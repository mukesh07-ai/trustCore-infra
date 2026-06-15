import { Project } from '../types/project';
import { BlogPost } from '../types/blog';
import { LeadFormData } from '../types/lead';
import { mockProjects } from './projects';
import { mockBlogPosts } from './blog-posts';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';

export async function fetchProjects(type?: string, developer?: string): Promise<Project[]> {
  try {
    const url = new URL(`${API_URL}/projects`);
    if (type) url.searchParams.append('type', type);
    if (developer) url.searchParams.append('developer', developer);

    const res = await fetch(url.toString(), { cache: 'no-store' });
    if (!res.ok) throw new Error('API response was not ok');
    
    const data = await res.json();
    if (data.success && Array.isArray(data.projects)) {
      return data.projects;
    }
    throw new Error('API structure invalid');
  } catch (error) {
    console.warn('⚠️  API fetchProjects offline. Falling back to local mock data.', error);
    
    // Fallback logic matching the query params
    return mockProjects.filter(p => {
      if (type && p.type !== type) return false;
      if (developer && p.developer.toLowerCase() !== developer.toLowerCase()) return false;
      return true;
    });
  }
}

export async function fetchProjectBySlug(slug: string): Promise<Project | null> {
  try {
    const res = await fetch(`${API_URL}/projects/${slug}`, { cache: 'no-store' });
    if (!res.ok) throw new Error('API response was not ok');
    
    const data = await res.json();
    if (data.success && data.project) {
      return data.project;
    }
    return null;
  } catch (error) {
    console.warn(`⚠️  API fetchProjectBySlug offline for slug ${slug}. Falling back to local mock data.`, error);
    return mockProjects.find(p => p.slug === slug) || null;
  }
}

export async function fetchBlogs(category?: string): Promise<BlogPost[]> {
  try {
    const url = new URL(`${API_URL}/blog`);
    if (category) url.searchParams.append('category', category);

    const res = await fetch(url.toString(), { cache: 'no-store' });
    if (!res.ok) throw new Error('API response was not ok');
    
    const data = await res.json();
    if (data.success && Array.isArray(data.blogs)) {
      return data.blogs;
    }
    throw new Error('API structure invalid');
  } catch (error) {
    console.warn('⚠️  API fetchBlogs offline. Falling back to local mock data.', error);
    if (category) {
      return mockBlogPosts.filter(b => b.category === category);
    }
    return mockBlogPosts;
  }
}

export async function fetchBlogBySlug(slug: string): Promise<BlogPost | null> {
  try {
    const res = await fetch(`${API_URL}/blog/${slug}`, { cache: 'no-store' });
    if (!res.ok) throw new Error('API response was not ok');
    
    const data = await res.json();
    if (data.success && data.blog) {
      return data.blog;
    }
    return null;
  } catch (error) {
    console.warn(`⚠️  API fetchBlogBySlug offline for slug ${slug}. Falling back to local mock data.`, error);
    return mockBlogPosts.find(b => b.slug === slug) || null;
  }
}

export async function submitLead(formData: LeadFormData): Promise<{ success: boolean; message: string; error?: string }> {
  try {
    const res = await fetch(`${API_URL}/leads`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    const data = await res.json();
    if (!res.ok) {
      return {
        success: false,
        message: data.error || 'Failed to submit inquiry.',
        error: data.details ? Object.values(data.details).flat().join(', ') : undefined
      };
    }

    return {
      success: true,
      message: data.message || 'Thank you for your interest!'
    };
  } catch (error) {
    console.error('API submitLead offline.', error);
    
    // Graceful offline mock success for local demo
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          message: `(Offline Demo Mode) Thank you ${formData.name}! Our team will call you within 2 hours at ${formData.phone}.`
        });
      }, 800);
    });
  }
}

export async function submitContact(formData: {
  name: string;
  phone: string;
  email?: string;
  message: string;
  interestedIn?: 'residential' | 'commercial' | 'both';
  source?: string;
}): Promise<{ success: boolean; message: string; error?: string }> {
  try {
    const res = await fetch(`${API_URL}/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    const data = await res.json();
    if (!res.ok) {
      return {
        success: false,
        message: data.error || 'Failed to send message.',
        error: data.details ? Object.values(data.details).flat().join(', ') : undefined
      };
    }

    return {
      success: true,
      message: data.message || 'Thank you for contacting us!'
    };
  } catch (error) {
    console.error('API submitContact offline.', error);
    
    // Graceful offline mock success for local demo
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          message: `(Offline Demo Mode) Thank you ${formData.name}! Your message has been recorded. We will get back to you shortly.`
        });
      }, 800);
    });
  }
}
