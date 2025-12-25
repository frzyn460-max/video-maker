import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Container, Navbar, Button } from 'react-bootstrap';
import { useProjectStore } from '../store/useProjectStore';
import { useEditorStore } from '../store/useEditorStore';
import { BsArrowLeft, BsSave, BsDownload, BsPlayFill } from 'react-icons/bs';
import Sidebar from '../components/editor/Sidebar';
import Viewport from '../components/editor/Viewport';
import ThemeToggle from '../components/ThemeToggle';

export default function Editor() {
  const { id } = useParams();
  const { currentProject, loadProject, updateProject } = useProjectStore();
  const { scenes, settings, parseText } = useEditorStore();

  useEffect(() => {
    loadProject(id);
  }, [id, loadProject]);

  // بارگذاری صحنه‌های ذخیره شده
  useEffect(() => {
    if (currentProject?.content) {
      parseText(currentProject.content);
    }
  }, [currentProject]);

  // Auto Save هر 30 ثانیه
  useEffect(() => {
    if (!currentProject || scenes.length === 0) return;

    const timer = setInterval(() => {
      handleSave(true);
    }, 30000);

    return () => clearInterval(timer);
  }, [scenes, settings, currentProject]);

  const handleSave = async (isAutoSave = false) => {
    if (!currentProject) return;

    const content = scenes.map(s => 
      `${s.title}:\n${s.content}`
    ).join('\n\n');

    await updateProject(id, {
      content,
      settings,
      updated_at: Date.now()
    });

    if (!isAutoSave) {
      // نمایش notification (می‌تونی از react-toastify استفاده کنی)
      alert('✅ ذخیره شد!');
    }
  };

  const handleExport = () => {
    alert('🎬 در حال آماده‌سازی برای خروجی...\n(این قسمت در فاز بعدی اضافه می‌شود)');
  };

  if (!currentProject) {
    return (
      <div 
        className="min-vh-100 d-flex align-items-center justify-content-center"
        style={{ background: 'var(--bg-primary)' }}
      >
        <div className="text-center">
          <div className="spinner-border text-primary mb-3" />
          <p style={{ color: 'var(--text-primary)' }}>در حال بارگذاری...</p>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="vh-100 d-flex flex-column"
      style={{ background: 'var(--bg-primary)' }}
    >
      {/* Navbar بالا */}
      <Navbar className="shadow-lg rounded-bottom" style={{ borderColor: 'var(--border)' }}>
        <Container fluid className="px-4">
          <Navbar.Brand className="d-flex align-items-center gap-2">
            <BsPlayFill size={28} className="text-primary" />
            <span className="gradient-text fw-bold d-none d-md-inline">
              {currentProject.title}
            </span>
          </Navbar.Brand>
          
          <div className="d-flex align-items-center gap-2 flex-wrap">
            <ThemeToggle />
            
            <Button 
              variant="success" 
              size="sm" 
              onClick={() => handleSave(false)}
              className="d-flex align-items-center gap-2"
            >
              <BsSave />
              <span className="d-none d-md-inline">ذخیره</span>
            </Button>
            
            <Button 
              variant="primary" 
              size="sm" 
              onClick={handleExport}
              className="d-flex align-items-center gap-2"
            >
              <BsDownload />
              <span className="d-none d-md-inline">خروجی</span>
            </Button>
            
            <Button 
              as={Link} 
              to="/dashboard" 
              variant="outline-light" 
              size="sm"
              className="d-flex align-items-center gap-2"
            >
              <BsArrowLeft />
              <span className="d-none d-md-inline">بازگشت</span>
            </Button>
          </div>
        </Container>
      </Navbar>

      {/* محتوای اصلی */}
      <div className="flex-grow-1 overflow-hidden">
        <div className="row g-0 h-100">
          {/* Sidebar راست */}
          <div className="col-12 col-lg-4 col-xl-3 h-100 overflow-auto border-start" style={{ borderColor: 'var(--border)' }}>
            <Sidebar />
          </div>

          {/* Viewport وسط */}
          <div className="col-12 col-lg-8 col-xl-9 h-100">
            <Viewport />
          </div>
        </div>
      </div>
    </div>
  );
}