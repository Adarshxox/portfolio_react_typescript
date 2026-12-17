import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} Adarsh B. All rights reserved.</span>
        <span>Built with React &amp; TypeScript · Featuring Horizon Portal</span>
      </div>
    </footer>
  );
};

export default Footer;
