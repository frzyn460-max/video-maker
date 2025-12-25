import { Button } from 'react-bootstrap';
import { BsSun, BsMoon } from 'react-icons/bs';
import { useTheme } from '../context/ThemeContext';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button
      variant="outline-primary"
      onClick={toggleTheme}
      className="d-flex align-items-center gap-2"
      style={{
        minWidth: '100px',
        justifyContent: 'center'
      }}
    >
      {theme === 'dark' ? (
        <>
          <BsSun size={18} />
          <span className="d-none d-md-inline">روشن</span>
        </>
      ) : (
        <>
          <BsMoon size={18} />
          <span className="d-none d-md-inline">تاریک</span>
        </>
      )}
    </Button>
  );
}