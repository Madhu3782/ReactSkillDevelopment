import React from 'react';

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer>
      <div style={{ maxWidth: 960, margin: '0 auto', padding: '0 20px' }}>
        <p style={{ margin: 0 }}>
          © {year} Madhu — Built with React. All rights reserved.
        </p>
        <p style={{ margin: '6px 0 0', fontSize: 14 }}>
          Follow: <a href="https://github.com" target="_blank" rel="noreferrer">GitHub</a> · <a href="#contact">Contact</a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
