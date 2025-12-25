import { Form, Badge } from 'react-bootstrap';
import { useEditorStore } from '../../store/useEditorStore';

export default function EffectsTab() {
  const { settings, updateSettings } = useEditorStore();

  return (
    <div>
      <h6 className="mb-3 fw-bold" style={{ color: 'var(--text-primary)' }}>
        ⚡ افکت‌ها و تنظیمات
      </h6>

      {/* سرعت */}
      <Form.Group className="mb-4">
        <div className="d-flex justify-content-between mb-2">
          <Form.Label className="small mb-0 fw-semibold" style={{ color: 'var(--text-primary)' }}>
            سرعت پخش
          </Form.Label>
          <Badge bg="primary" style={{ borderRadius: '8px' }}>
            {settings.speed}×
          </Badge>
        </div>
        <Form.Range
          value={settings.speed}
          onChange={(e) => updateSettings({ speed: parseFloat(e.target.value) })}
          min="0.25"
          max="3"
          step="0.25"
        />
      </Form.Group>

      {/* مدت نمایش */}
      <Form.Group className="mb-4">
        <div className="d-flex justify-content-between mb-2">
          <Form.Label className="small mb-0 fw-semibold" style={{ color: 'var(--text-primary)' }}>
            مدت نمایش
          </Form.Label>
          <Badge bg="primary" style={{ borderRadius: '8px' }}>
            {settings.duration}s
          </Badge>
        </div>
        <Form.Range
          value={settings.duration}
          onChange={(e) => updateSettings({ duration: parseFloat(e.target.value) })}
          min="1"
          max="30"
          step="0.5"
        />
      </Form.Group>

      {/* نوع انتقال */}
      <Form.Group className="mb-4">
        <Form.Label className="small fw-semibold" style={{ color: 'var(--text-primary)' }}>
          نوع انتقال
        </Form.Label>
        <Form.Select
          value={settings.transition}
          onChange={(e) => updateSettings({ transition: e.target.value })}
          size="sm"
          style={{ borderRadius: '12px' }}
        >
          <option value="fade">محو (Fade)</option>
          <option value="slide">اسلاید (Slide)</option>
          <option value="zoom">زوم (Zoom)</option>
          <option value="blur">تاری (Blur)</option>
        </Form.Select>
      </Form.Group>

      {/* اندازه فونت */}
      <Form.Group className="mb-4">
        <div className="d-flex justify-content-between mb-2">
          <Form.Label className="small mb-0 fw-semibold" style={{ color: 'var(--text-primary)' }}>
            اندازه فونت
          </Form.Label>
          <Badge bg="primary" style={{ borderRadius: '8px' }}>
            {settings.fontSize}px
          </Badge>
        </div>
        <Form.Range
          value={settings.fontSize}
          onChange={(e) => updateSettings({ fontSize: parseInt(e.target.value) })}
          min="20"
          max="120"
          step="4"
        />
      </Form.Group>

      <hr style={{ borderColor: 'var(--border)', margin: '1.5rem 0' }} />

      {/* افکت‌های ویژه */}
      <h6 className="mb-3 small fw-bold" style={{ color: 'var(--text-primary)' }}>
        ✨ افکت‌های ویژه
      </h6>

      <div className="d-flex flex-column gap-2">
        <Form.Check
          type="switch"
          id="typewriter"
          label="افکت تایپ‌نویس"
          checked={settings.typewriter}
          onChange={(e) => updateSettings({ typewriter: e.target.checked })}
        />

        <Form.Check
          type="switch"
          id="kenburns"
          label="Ken Burns (زوم تصویر)"
          checked={settings.kenburns}
          onChange={(e) => updateSettings({ kenburns: e.target.checked })}
        />

        <Form.Check
          type="switch"
          id="vignette"
          label="وینیت (تاریکی گوشه‌ها)"
          checked={settings.vignette}
          onChange={(e) => updateSettings({ vignette: e.target.checked })}
        />

        <Form.Check
          type="switch"
          id="particles"
          label="ذرات شناور"
          checked={settings.particles}
          onChange={(e) => updateSettings({ particles: e.target.checked })}
        />
      </div>
    </div>
  );
}