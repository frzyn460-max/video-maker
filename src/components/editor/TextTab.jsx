import { useState, useEffect } from 'react';
import { Form, Button, Badge } from 'react-bootstrap';
import { useEditorStore } from '../../store/useEditorStore';
import { BsPlus, BsLightning } from 'react-icons/bs';

export default function TextTab() {
  const { scenes, parseText, addScene } = useEditorStore();
  const [text, setText] = useState('');

  useEffect(() => {
    if (scenes.length > 0) {
      const textContent = scenes.map((s, i) => 
        `صحنه ${i + 1}: ${s.title}\n${s.content}`
      ).join('\n\n');
      setText(textContent);
    }
  }, [scenes]);

  const handleParse = () => {
    parseText(text);
  };

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const charCount = text.length;

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h6 className="mb-0 fw-bold" style={{ color: 'var(--text-primary)' }}>
          📝 متن صحنه‌ها
        </h6>
        <Badge 
          bg="primary"
          style={{
            borderRadius: '12px',
            padding: '8px 16px'
          }}
        >
          {scenes.length} صحنه
        </Badge>
      </div>

      <Form.Group className="mb-3">
        <Form.Control
          as="textarea"
          rows={12}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="صحنه اول: شروع داستان
متن صحنه اول اینجا...

صحنه دوم: ادامه
متن صحنه دوم اینجا..."
          style={{
            borderRadius: '16px',
            fontSize: '14px',
            fontFamily: 'Vazirmatn',
            resize: 'vertical'
          }}
        />
        <div className="d-flex justify-content-between align-items-center mt-2">
          <Form.Text style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
            {wordCount} کلمه • {charCount} حرف
          </Form.Text>
        </div>
      </Form.Group>

      <div className="d-grid gap-2">
        <Button 
          variant="primary" 
          onClick={handleParse}
          className="d-flex align-items-center justify-content-center gap-2"
          style={{ borderRadius: '12px', padding: '12px' }}
        >
          <BsLightning />
          تبدیل به صحنه‌ها
        </Button>
        
        <Button 
          variant="outline-primary" 
          onClick={() => addScene({ title: 'صحنه جدید', content: '' })}
          className="d-flex align-items-center justify-content-center gap-2"
          style={{ borderRadius: '12px', padding: '12px' }}
        >
          <BsPlus size={20} />
          صحنه جدید
        </Button>
      </div>

      {/* قالب‌های آماده */}
      <div 
        className="mt-4 p-3 rounded-3"
        style={{
          background: 'var(--bg-tertiary)',
          border: '1px solid var(--border)'
        }}
      >
        <small 
          className="d-block mb-2 fw-semibold"
          style={{ color: 'var(--text-muted)' }}
        >
          ✨ قالب‌های آماده:
        </small>
        <div className="d-grid gap-2">
          <Button 
            size="sm" 
            variant="outline-primary"
            onClick={() => setText(`صحنه اول: شروع سفر
جاده‌ای بی‌پایان به سوی افق

صحنه دوم: آرامش
صدای باران و قدم‌های آرام`)}
            style={{ borderRadius: '10px' }}
          >
            🎬 سینمایی
          </Button>
          <Button 
            size="sm" 
            variant="outline-primary"
            onClick={() => setText(`صحنه اول: معرفی محصول
بهترین راه‌حل برای شما

صحنه دوم: ویژگی‌ها
سریع، قدرتمند، آسان`)}
            style={{ borderRadius: '10px' }}
          >
            📢 تبلیغاتی
          </Button>
        </div>
      </div>
    </div>
  );
}