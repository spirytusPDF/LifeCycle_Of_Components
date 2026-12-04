import { useEffect, useState } from "react";

export default function ColorChange()
{
    const [theme, setTheme] = useState(() => {
    return localStorage.getItem('appTheme') || 'light';
    });
    const [textColor, setTextColor] = useState('#1a1a1a');

     useEffect(() => {
    localStorage.setItem('appTheme', theme);

    if (theme === 'dark') {
      setTextColor('#f5f5f5');
    } else {
      setTextColor('#1a1a1a');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const containerStyle = {
    backgroundColor: theme === 'dark' ? '#1e1e1e' : '#ffffff',
    color: textColor,
    padding: '24px',
    borderRadius: '8px',
    border: '1px solid #ccc',
    transition: 'all 0.3s ease',
    textAlign: 'center',
    fontFamily: 'sans-serif',
  };
    return(
     <div style={containerStyle}>
      <h2>Current theme: {theme === 'light' ? 'Light' : 'Dark'}</h2>
      <p>
      Color will change through <code>useEffect</code> and
        will be saved after reloading the page.
      </p>
      <button onClick={toggleTheme} style={{ padding: '8px 16px', cursor: 'pointer' }}>
        Change theme
      </button>
    </div>
    );
}