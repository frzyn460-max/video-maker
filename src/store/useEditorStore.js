import { create } from 'zustand';

export const useEditorStore = create((set, get) => ({
  // State
  scenes: [],
  currentScene: 0,
  isPlaying: false,
  isPaused: false,
  
  settings: {
    speed: 1,
    duration: 5,
    transition: 'fade',
    fontSize: 48,
    fontColor: '#ffffff',
    backgroundColor: '#000000',
    typewriter: true,
    kenburns: true,
    vignette: true,
    particles: false,
  },
  
  bgMedia: null,
  bgType: null, // 'image' or 'video'
  audio: null,
  
  // Actions
  
  // تنظیم صحنه‌ها
  setScenes: (scenes) => set({ scenes }),
  
  // اضافه کردن صحنه
  addScene: (scene) => set(state => ({
    scenes: [...state.scenes, {
      id: `scene-${Date.now()}`,
      title: scene.title || '',
      content: scene.content || '',
      duration: scene.duration || 5,
      ...scene
    }]
  })),
  
  // آپدیت صحنه
  updateScene: (index, updates) => set(state => ({
    scenes: state.scenes.map((scene, i) => 
      i === index ? { ...scene, ...updates } : scene
    )
  })),
  
  // حذف صحنه
  deleteScene: (index) => set(state => ({
    scenes: state.scenes.filter((_, i) => i !== index),
    currentScene: state.currentScene >= state.scenes.length - 1 
      ? Math.max(0, state.scenes.length - 2)
      : state.currentScene
  })),
  
  // جابجایی صحنه
  moveScene: (fromIndex, toIndex) => set(state => {
    const scenes = [...state.scenes];
    const [removed] = scenes.splice(fromIndex, 1);
    scenes.splice(toIndex, 0, removed);
    return { scenes };
  }),
  
  // تغییر صحنه فعلی
  setCurrentScene: (index) => set({ currentScene: index }),
  
  // پخش
  play: () => set({ isPlaying: true, isPaused: false }),
  pause: () => set({ isPaused: true }),
  stop: () => set({ isPlaying: false, isPaused: false, currentScene: 0 }),
  
  // تنظیمات
  updateSettings: (updates) => set(state => ({
    settings: { ...state.settings, ...updates }
  })),
  
  // پس‌زمینه
  setBgMedia: (media, type) => set({ bgMedia: media, bgType: type }),
  
  // موسیقی
  setAudio: (audio) => set({ audio }),
  
  // پارس کردن متن به صحنه‌ها
  parseText: (text) => {
    const lines = text.split('\n').filter(l => l.trim());
    const scenes = [];
    let currentScene = null;
    
    lines.forEach(line => {
      if (line.match(/صحنه\s*\d+/i) || line.includes(':')) {
        if (currentScene) scenes.push(currentScene);
        const [title, ...rest] = line.split(':');
        currentScene = {
          id: `scene-${Date.now()}-${scenes.length}`,
          title: title.trim(),
          content: rest.join(':').trim(),
          duration: 5
        };
      } else if (currentScene) {
        currentScene.content += ' ' + line.trim();
      }
    });
    
    if (currentScene) scenes.push(currentScene);
    
    set({ scenes });
    return scenes;
  },
  
  // ریست
  reset: () => set({
    scenes: [],
    currentScene: 0,
    isPlaying: false,
    isPaused: false,
    bgMedia: null,
    bgType: null,
    audio: null,
  })
}));

export default useEditorStore;