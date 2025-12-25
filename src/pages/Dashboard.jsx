import { useEffect } from 'react';
import { Container, Button, Card, Row, Col, Navbar, Nav, Badge } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useProjectStore } from '../store/useProjectStore';
import { BsPlus, BsTrash, BsPencil, BsPlayFill, BsClock } from 'react-icons/bs';
import ThemeToggle from '../components/ThemeToggle';

export default function Dashboard() {
  const navigate = useNavigate();
  const { projects, loadProjects, createProject, deleteProject } = useProjectStore();

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  const handleCreate = async () => {
    const project = await createProject('پروژه جدید');
    navigate(`/editor/${project.id}`);
  };

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (window.confirm('آیا مطمئن هستید؟')) {
      await deleteProject(id);
    }
  };

  return (
    <>
      {/* Navbar */}
      <Navbar className="rounded-bottom shadow-lg mb-0">
        <Container>
          <Navbar.Brand as={Link} to="/" className="d-flex align-items-center gap-2">
            <BsPlayFill size={32} className="text-primary" />
            <span className="gradient-text">Video-Maker</span>
          </Navbar.Brand>
          
          <div className="d-flex align-items-center gap-3">
            <ThemeToggle />
            <Nav.Link as={Link} to="/dashboard" className=" fw-semibold">
              داشبورد
            </Nav.Link>
          </div>
        </Container>
      </Navbar>

      {/* محتوا */}
      <div style={{ background: 'var(--bg-primary)', minHeight: 'calc(100vh - 70px)' }}>
        <Container className="py-5">
          {/* هدر */}
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-5 gap-3 animate-fade-in">
            <div>
              <h2 className="gradient-text fw-bold mb-2" style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)' }}>
                پروژه‌های من
              </h2>
              <div className="d-flex flex-wrap gap-3 align-items-center">
                <Badge bg="primary" className="animate-pulse">
                  {projects.length} پروژه
                </Badge>
                <small style={{ color: 'var(--text-muted)' }}>
                  <BsClock className="me-1" />
                  به‌روز شده امروز
                </small>
              </div>
            </div>
            
            <Button 
              variant="primary" 
              size="lg" 
              onClick={handleCreate}
              className="hover-lift d-flex align-items-center gap-2"
            >
              <BsPlus size={28} />
              <span>پروژه جدید</span>
            </Button>
          </div>

          {/* لیست پروژه‌ها */}
          <Row className="g-4">
            {projects.map((project, index) => (
              <Col key={project.id} xs={12} sm={6} lg={4}>
                <Card 
                  className="h-100 hover-lift animate-fade-in cursor-pointer"
                  style={{ animationDelay: `${index * 0.1}s` }}
                  onClick={() => navigate(`/editor/${project.id}`)}
                >
                  <Card.Body>
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <h5 className="fw-bold mb-0" style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)' }}>
                        {project.title}
                      </h5>
                      <Badge bg="secondary">
                        {project.scenes?.length || 0} صحنه
                      </Badge>
                    </div>
                    
                    <Card.Text style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }} className="mb-3">
                      <BsClock className="me-1" />
                      {new Date(project.created_at).toLocaleDateString('fa-IR', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </Card.Text>

                    {/* پیش‌نمایش */}
                    <div 
                      style={{
                        background: 'var(--bg-tertiary)',
                        borderRadius: '12px',
                        padding: '2rem',
                        minHeight: '100px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                      className="mb-3"
                    >
                      <small style={{ color: 'var(--text-muted)' }}>🎬 پیش‌نمایش</small>
                    </div>
                  </Card.Body>

                  <Card.Footer className="d-flex gap-2">
                    <Button 
                      variant="primary" 
                      size="sm" 
                      className="flex-grow-1 d-flex align-items-center justify-content-center gap-2"
                    >
                      <BsPencil />
                      <span>ویرایش</span>
                    </Button>
                    <Button 
                      variant="outline-danger" 
                      size="sm"
                      onClick={(e) => handleDelete(project.id, e)}
                    >
                      <BsTrash />
                    </Button>
                  </Card.Footer>
                </Card>
              </Col>
            ))}
          </Row>

          {/* Empty State */}
          {projects.length === 0 && (
            <div className="text-center py-5 animate-fade-in">
              <div className="display-1 mb-4 animate-pulse">🎬</div>
              <h3 className="mb-3" style={{ color: 'var(--text-primary)' }}>
                هنوز پروژه‌ای نساختی!
              </h3>
              <p className="mb-4" style={{ color: 'var(--text-muted)' }}>
                اولین پروژه خود را بساز و شروع کن به ساخت ویدیوهای حرفه‌ای
              </p>
              <Button 
                variant="primary" 
                size="lg" 
                onClick={handleCreate}
                className="hover-lift"
              >
                <BsPlus size={24} />
                ساخت اولین پروژه
              </Button>
            </div>
          )}
        </Container>
      </div>
    </>
  );
}