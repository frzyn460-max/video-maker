import { create } from 'zustand';
import { storage } from '../services/storageService';

export const useProjectStore = create((set, get) => ({
  // State
  projects: [],
  currentProject: null,
  loading: false,
  error: null,

  // بارگذاری همه پروژه‌ها
  loadProjects: async () => {
    set({ loading: true, error: null });
    try {
      const projects = await storage.getAllProjects();
      set({ projects, loading: false });
    } catch (error) {
      set({ error: 'خطا در بارگذاری', loading: false });
    }
  },

  // ساخت پروژه جدید
  createProject: async (title) => {
    set({ loading: true });
    try {
      const project = await storage.saveProject({
        title: title || 'پروژه جدید',
        description: '',
        scenes: [],
        settings: {
          speed: 1,
          duration: 5,
          transition: 'fade'
        }
      });
      
      set(state => ({
        projects: [project, ...state.projects],
        currentProject: project,
        loading: false
      }));
      
      return project;
    } catch (error) {
      set({ error: 'خطا در ساخت پروژه', loading: false });
      throw error;
    }
  },

  // بارگذاری یک پروژه
  loadProject: async (id) => {
    set({ loading: true });
    try {
      const project = await storage.getProject(id);
      set({ currentProject: project, loading: false });
      return project;
    } catch (error) {
      set({ error: 'پروژه پیدا نشد', loading: false });
      throw error;
    }
  },

  // آپدیت پروژه
  updateProject: async (id, updates) => {
    try {
      const project = await storage.getProject(id);
      const updated = await storage.saveProject({
        ...project,
        ...updates
      });
      
      set(state => ({
        projects: state.projects.map(p => p.id === id ? updated : p),
        currentProject: state.currentProject?.id === id ? updated : state.currentProject
      }));
      
      return updated;
    } catch (error) {
      console.error('خطا در آپدیت:', error);
      throw error;
    }
  },

  // حذف پروژه
  deleteProject: async (id) => {
    try {
      await storage.deleteProject(id);
      set(state => ({
        projects: state.projects.filter(p => p.id !== id),
        currentProject: state.currentProject?.id === id ? null : state.currentProject
      }));
    } catch (error) {
      console.error('خطا در حذف:', error);
      throw error;
    }
  },

  // کپی پروژه
  duplicateProject: async (id) => {
    set({ loading: true });
    try {
      const newProject = await storage.duplicateProject(id);
      set(state => ({
        projects: [newProject, ...state.projects],
        loading: false
      }));
      return newProject;
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  // پاک کردن پروژه فعلی
  clearCurrentProject: () => {
    set({ currentProject: null });
  }
}));

export default useProjectStore;