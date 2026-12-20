export function TechLogo({ id, size = 32 }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 36 36',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    'aria-hidden': true,
  };

  switch (id) {
    case 'html':
      return (
        <svg {...common}>
          <path d="M6 4h24l-2.2 24.5L18 32l-9.8-3.5L6 4z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M12 11h12l-.5 5H13l.4 5h8.2l-.6 4.5L18 27l-3-1.2-.2-2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'css':
      return (
        <svg {...common}>
          <path d="M6 4h24l-2.2 24.5L18 32l-9.8-3.5L6 4z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M12 11h12l-10 5h9.5l-.8 8-4.7 2-4.6-2-.3-2.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'javascript':
      return (
        <svg {...common}>
          <rect x="4" y="4" width="28" height="28" rx="6" stroke="currentColor" strokeWidth="1.8" />
          <path d="M16 14v10a2.5 2.5 0 0 1-5 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M25.5 16.2c-.5-1.4-1.8-2-3.2-2-1.8 0-3 1-3 2.5 0 1.4 1 2 2.8 2.4 2 .5 3.4 1.2 3.4 3.2 0 1.8-1.4 2.9-3.5 2.9-1.9 0-3.2-.8-3.7-2.2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'react':
      return (
        <svg {...common}>
          <circle cx="18" cy="18" r="2.6" fill="currentColor" />
          <ellipse cx="18" cy="18" rx="13" ry="5.2" stroke="currentColor" strokeWidth="1.7" />
          <ellipse cx="18" cy="18" rx="13" ry="5.2" stroke="currentColor" strokeWidth="1.7" transform="rotate(60 18 18)" />
          <ellipse cx="18" cy="18" rx="13" ry="5.2" stroke="currentColor" strokeWidth="1.7" transform="rotate(120 18 18)" />
        </svg>
      );
    case 'java':
      return (
        <svg {...common}>
          <path d="M9 17h15v5a7.5 7.5 0 0 1-15 0v-5z" stroke="currentColor" strokeWidth="1.8" />
          <path d="M24 18h2.5a3 3 0 0 1 0 6H24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M13 13c0-2 2-2 2-4.5M18 13c0-2 2-2 2-4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M8 31h18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'python':
    case 'python-ai':
      return (
        <svg {...common}>
          <path d="M18 5c-4.5 0-5.5 1.8-5.5 4.2v3.3h9v1.8h-12C6.8 14.3 5 16 5 19.5s1.8 5 4.5 5H12v-3c0-2.5 2-4.5 4.5-4.5h5c2 0 3.5-1.5 3.5-3.5V9.2C25 6.8 22.8 5 18 5z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M18 31c4.5 0 5.5-1.8 5.5-4.2v-3.3h-9v-1.8h12c2.7 0 4.5-1.7 4.5-5s-1.8-5-4.5-5H24v3c0 2.5-2 4.5-4.5 4.5h-5c-2 0-3.5 1.5-3.5 3.5v4.3c0 2.4 2.2 4.2 7 4.2z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <circle cx="15.5" cy="9" r="1.2" fill="currentColor" />
          <circle cx="20.5" cy="27" r="1.2" fill="currentColor" />
        </svg>
      );
    case 'nodejs':
      return (
        <svg {...common}>
          <path d="M18 4l12 7v14l-12 7-12-7V11l12-7z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M14 22v-8l8 8v-8" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'mysql':
      return (
        <svg {...common}>
          <ellipse cx="18" cy="9" rx="11" ry="4" stroke="currentColor" strokeWidth="1.8" />
          <path d="M7 9v18c0 2.2 4.9 4 11 4s11-1.8 11-4V9" stroke="currentColor" strokeWidth="1.8" />
          <path d="M7 18c0 2.2 4.9 4 11 4s11-1.8 11-4" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case 'mongodb':
      return (
        <svg {...common}>
          <path d="M18 4c5 6 8 11 8 17 0 5-3.5 9-8 11-4.5-2-8-6-8-11 0-6 3-11 8-17z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M18 11v21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'aws':
      return (
        <svg {...common}>
          <path d="M10.5 21h15a5 5 0 0 0 .8-9.9 6.5 6.5 0 0 0-12.5-1.5A4.8 4.8 0 0 0 10.5 21z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M8 26c3.5 3.5 16.5 3.5 20 0" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M25.5 25.5l2.8.2-.2 2.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'tensorflow':
      return (
        <svg {...common}>
          <path d="M18 4l12 6.8v4.6l-7-4V16l4 2.3v4.4L23 20.5V31l-5 2-5-2V11.4l-7 4v-4.6L18 4z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );
    case 'figma':
      return (
        <svg {...common}>
          <path d="M14 5h4v8h-4a4 4 0 0 1 0-8zM18 5h4a4 4 0 0 1 0 8h-4V5zM14 13h4v8h-4a4 4 0 0 1 0-8zM14 21h4v5a4 4 0 1 1-4-4v-1z" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="22" cy="17" r="4" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
    case 'adobexd':
      return (
        <svg {...common}>
          <rect x="4" y="4" width="28" height="28" rx="6" stroke="currentColor" strokeWidth="1.8" />
          <path d="M10 12l6 12M16 12l-6 12" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M26 11v13h-3.2a3.3 3.3 0 0 1 0-6.6H26" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <circle cx="18" cy="18" r="12" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
  }
}
