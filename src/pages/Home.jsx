import { Container, Button, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { BsPlayFill, BsStars, BsLightning, BsDownload, BsArrowLeft } from 'react-icons/bs';
import ThemeToggle from '../components/ThemeToggle';

export default function Home() {
  return (
    <div 
      className="min-vh-100"
      style={{ background: 'var(--bg-primary)' }}
    >
      {/* نوار بالا */}
      <nav className="p-4">
        <Container>
          <div className="d-flex justify-content-between align-items-center">
            <div className="d-flex align-items-center gap-2">
              <BsPlayFill size={40} className="text-primary" />
              <span className="fs-3 fw-bold gradient-text">ویدیومیکر</span>
            </div>
            
            <div className="d-flex align-items-center gap-3">
              <ThemeToggle />
              <Button 
                as={Link} 
                to="/dashboard" 
                variant="outline-primary"
                className="hover-lift d-flex align-items-center gap-2"
              >
                <span>شروع کنید</span>
                <BsArrowLeft />
              </Button>
            </div>
          </div>
        </Container>
      </nav>

      {/* Hero Section */}
      <Container className="py-5">
        <Row className="align-items-center" style={{ minHeight: '70vh' }}>
          <Col lg={6} className="animate-fade-in">
            <div 
              className="badge mb-4 animate-pulse"
              style={{
                background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                color: 'white',
                padding: '8px 16px',
                borderRadius: '12px'
              }}
            >
              🎉 نسخه جدید منتشر شد
            </div>
            
            <h1 
              className="fw-black mb-4"
              style={{ 
                fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                color: 'var(--text-primary)',
                lineHeight: '1.2'
              }}
            >
              متن خود را به
              <span className="gradient-text d-block">
                ویدیوی حرفه‌ای
              </span>
              تبدیل کنید
            </h1>
            
            <p 
              className="lead mb-5"
              style={{ 
                color: 'var(--text-secondary)',
                fontSize: 'clamp(1rem, 2vw, 1.25rem)'
              }}
            >
              ساخت ویدیوهای سینمایی با افکت‌های خیره‌کننده، 
              بدون نیاز به مهارت ویرایش یا نرم‌افزار پیچیده
            </p>

            <div className="d-flex gap-3 flex-wrap">
              <Button 
                as={Link}
                to="/dashboard"
                variant="primary" 
                size="lg"
                className="hover-lift d-flex align-items-center gap-2"
                style={{ padding: '1rem 2rem', borderRadius: '12px' }}
              >
                <BsPlayFill size={24} />
                <span>شروع رایگان</span>
              </Button>
              <Button 
                variant="outline-primary" 
                size="lg"
                className="hover-lift"
                style={{ padding: '1rem 2rem', borderRadius: '12px' }}
              >
                مشاهده نمونه‌ها
              </Button>
            </div>
          </Col>

          <Col lg={6} className="animate-slide-in mt-5 mt-lg-0">
            <div 
              className="card shadow-lg"
              style={{ borderRadius: '30px', overflow: 'hidden' }}
            >
              <div 
                className="p-5 text-center"
                style={{ 
                  background: 'var(--bg-tertiary)',
                  minHeight: '400px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <div className="display-1 mb-3">🎬</div>
                <p style={{ color: 'var(--text-muted)' }}>پیش‌نمایش ویدیو</p>
              </div>
            </div>
          </Col>
        </Row>

        {/* Features */}
        <Row className="g-4 mt-5 animate-fade-in">
          <Col md={4}>
            <div 
              className="card h-100 hover-lift text-center p-4"
              style={{ borderRadius: '20px' }}
            >
              <div className="display-4 mb-3 text-primary">
                <BsStars />
              </div>
              <h4 className="fw-bold mb-3" style={{ color: 'var(--text-primary)' }}>
                افکت‌های سینمایی
              </h4>
              <p style={{ color: 'var(--text-muted)' }}>
                دهها افکت حرفه‌ای برای جذاب‌تر کردن ویدیوهای شما
              </p>
            </div>
          </Col>

          <Col md={4}>
            <div 
              className="card h-100 hover-lift text-center p-4"
              style={{ borderRadius: '20px' }}
            >
              <div className="display-4 mb-3 text-warning">
                <BsLightning />
              </div>
              <h4 className="fw-bold mb-3" style={{ color: 'var(--text-primary)' }}>
                ساخت سریع
              </h4>
              <p style={{ color: 'var(--text-muted)' }}>
                تنها در چند دقیقه ویدیوی حرفه‌ای خود را بسازید
              </p>
            </div>
          </Col>

          <Col md={4}>
            <div 
              className="card h-100 hover-lift text-center p-4"
              style={{ borderRadius: '20px' }}
            >
              <div className="display-4 mb-3 text-success">
                <BsDownload />
              </div>
              <h4 className="fw-bold mb-3" style={{ color: 'var(--text-primary)' }}>
                دانلود با کیفیت
              </h4>
              <p style={{ color: 'var(--text-muted)' }}>
                خروجی با کیفیت Full HD و 4K
              </p>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}