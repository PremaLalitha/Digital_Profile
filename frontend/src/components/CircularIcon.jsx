import React from 'react';

const CircularIcon = ({ icon, href, title, hoverColor, size = 'medium' }) => {
  const handleClick = (e) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <a
      href={href}
      className={`circular-icon ${size}`}
      title={title}
      onClick={handleClick}
    >
      <i className={icon}></i>
    </a>
  );
};

export default CircularIcon;
