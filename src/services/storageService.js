import Dexie from 'dexie';

// ساخت دیتابیس
const db = new Dexie('VideoMakerDB');

// تعریف جداول
db.version(1).stores({
  projects: 'id, title, updated_at, created_at',
  media: 'id, project_id, type',
  settings: 'key'
});

// کلاس سرویس
class StorageService {
  // ذخیره پروژه
  async saveProject(project) {
    const timestamp = Date.now();
    const projectData = {
      ...project,
      id: project.id || `project-${timestamp}`,
      updated_at: timestamp,
      created_at: project.created_at || timestamp
    };
    
    await db.projects.put(projectData);
    return projectData;
  }

  // دریافت یک پروژه
  async getProject(id) {
    return await db.projects.get(id);
  }

  // دریافت همه پروژه‌ها
  async getAllProjects() {
    return await db.projects
      .orderBy('updated_at')
      .reverse()
      .toArray();
  }

  // حذف پروژه
  async deleteProject(id) {
    await db.projects.delete(id);
    // حذف مدیای مربوطه
    await db.media.where('project_id').equals(id).delete();
  }

  // کپی پروژه
  async duplicateProject(id) {
    const project = await this.getProject(id);
    if (!project) return null;
    
    return await this.saveProject({
      ...project,
      id: `project-${Date.now()}`,
      title: `${project.title} (کپی)`,
      created_at: Date.now(),
      updated_at: Date.now()
    });
  }

  // ذخیره فایل مدیا
  async saveMedia(file, projectId = null) {
    const base64 = await this.fileToBase64(file);
    
    const mediaData = {
      id: `media-${Date.now()}`,
      project_id: projectId,
      type: file.type.split('/')[0], // image, video, audio
      name: file.name,
      size: file.size,
      data: base64,
      created_at: Date.now()
    };
    
    await db.media.add(mediaData);
    return mediaData;
  }

  // تبدیل فایل به Base64
  fileToBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  // دریافت آمار
  async getStats() {
    const projectsCount = await db.projects.count();
    const mediaCount = await db.media.count();
    
    return {
      projectsCount,
      mediaCount
    };
  }

  // پاک کردن همه چیز
  async clearAll() {
    await db.projects.clear();
    await db.media.clear();
    await db.settings.clear();
  }
}

// Export instance
export const storage = new StorageService();
export default storage;