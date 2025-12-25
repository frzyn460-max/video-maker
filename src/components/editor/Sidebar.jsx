import { useState } from 'react';
import { Nav } from 'react-bootstrap';
import { BsPencil, BsStars, BsImage, BsRobot } from 'react-icons/bs';
import TextTab from './TextTab';
import EffectsTab from './EffectsTab';

export default function Sidebar() {
  const [activeTab, setActiveTab] = useState('text');

  return (
    <div 
      className="h-100 d-flex flex-column"
      style={{ background: 'var(--bg-secondary)' }}
    >
      {/* تب‌ها */}
      <Nav 
        variant="pills" 
        className="rounded-bottom flex-row justify-content-around p-2"
        style={{ 
          borderColor: 'var(--border)',
          background: 'var(--bg-tertiary)'
        }}
      >
        <Nav.Item className="flex-fill">
          <Nav.Link 
            active={activeTab === 'text'}
            onClick={() => setActiveTab('text')}
            className="text-center py-3 rounded-3 d-flex flex-column align-items-center gap-1"
            style={{
              background: activeTab === 'text' ? 'linear-gradient(135deg, var(--primary), var(--secondary))' : 'transparent',
              color: activeTab === 'text' ? 'white' : 'var(--text-muted)'
            }}
          >
            <BsPencil size={20} />
            <small className="fw-semibold">متن</small>
          </Nav.Link>
        </Nav.Item>
        
        <Nav.Item className="flex-fill">
          <Nav.Link 
            active={activeTab === 'effects'}
            onClick={() => setActiveTab('effects')}
            className="text-center py-3 rounded-3 d-flex flex-column align-items-center gap-1"
            style={{
              background: activeTab === 'effects' ? 'linear-gradient(135deg, var(--primary), var(--secondary))' : 'transparent',
              color: activeTab === 'effects' ? 'white' : 'var(--text-muted)'
            }}
          >
            <BsStars size={20} />
            <small className="fw-semibold">افکت</small>
          </Nav.Link>
        </Nav.Item>
        
        <Nav.Item className="flex-fill">
          <Nav.Link 
            active={activeTab === 'media'}
            onClick={() => setActiveTab('media')}
            className="text-center py-3 rounded-3 d-flex flex-column align-items-center gap-1"
            style={{
              background: activeTab === 'media' ? 'linear-gradient(135deg, var(--primary), var(--secondary))' : 'transparent',
              color: activeTab === 'media' ? 'white' : 'var(--text-muted)'
            }}
          >
            <BsImage size={20} />
            <small className="fw-semibold">مدیا</small>
          </Nav.Link>
        </Nav.Item>
        
        <Nav.Item className="flex-fill">
          <Nav.Link 
            active={activeTab === 'ai'}
            onClick={() => setActiveTab('ai')}
            className="text-center py-3 rounded-3 d-flex flex-column align-items-center gap-1"
            style={{
              background: activeTab === 'ai' ? 'linear-gradient(135deg, var(--primary), var(--secondary))' : 'transparent',
              color: activeTab === 'ai' ? 'white' : 'var(--text-muted)'
            }}
          >
            <BsRobot size={20} />
            <small className="fw-semibold">AI</small>
          </Nav.Link>
        </Nav.Item>
      </Nav>

      {/* محتوای تب‌ها */}
      <div className="flex-grow-1 overflow-auto p-3">
        {activeTab === 'text' && <TextTab />}
        {activeTab === 'effects' && <EffectsTab />}
        {activeTab === 'media' && (
          <div className="text-center py-5" style={{ color: 'var(--text-muted)' }}>
            <BsImage size={48} className="mb-3" />
            <p>بخش مدیا (به زودی)</p>
          </div>
        )}
        {activeTab === 'ai' && (
          <div className="text-center py-5" style={{ color: 'var(--text-muted)' }}>
            <BsRobot size={48} className="mb-3" />
            <p>دستیار AI (به زودی)</p>
          </div>
        )}
      </div>
    </div>
  );
}