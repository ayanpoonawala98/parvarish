// Small drawn illustrations for the tile layout. One stroke weight, one
// palette, all of it currentColor so dark mode follows. Nothing is loaded from
// outside and no icon font is needed.

export type ArtName =
  | 'baby'
  | 'toddler'
  | 'child'
  | 'ball'
  | 'blocks'
  | 'book'
  | 'question'
  | 'sun'
  | 'moon'
  | 'star'
  | 'hand'
  | 'dice'
  | 'pencil'
  | 'shield'
  | 'mind'
  | 'phone'
  | 'spoon'
  | 'shoe';

export function Art({ name, size = 40 }: { name: ArtName; size?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 48 48',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };

  switch (name) {
    case 'baby':
      return (
        <svg {...common}>
          <circle cx="24" cy="18" r="10" />
          <path d="M17 17.5h.01M31 17.5h.01" strokeWidth="2.6" />
          <path d="M20 23q4 3 8 0" />
          <path d="M12 34q12 10 24 0" />
        </svg>
      );
    case 'toddler':
      return (
        <svg {...common}>
          <circle cx="24" cy="13" r="6.5" />
          <path d="M24 20v10M24 30l-5 9M24 30l5 9M18 24l-6 4M30 24l6 4" />
        </svg>
      );
    case 'child':
      return (
        <svg {...common}>
          <circle cx="19" cy="13" r="6" />
          <path d="M19 19v11M19 30l-4 9M19 30l5 9M14 23l-5 3M24 23l7 2" />
          <circle cx="34" cy="32" r="6" />
        </svg>
      );
    case 'ball':
      return (
        <svg {...common}>
          <circle cx="24" cy="24" r="13" />
          <path d="M13 17q11 4 22 0M13 31q11-4 22 0" />
        </svg>
      );
    case 'blocks':
      return (
        <svg {...common}>
          <rect x="9" y="24" width="14" height="14" rx="3" />
          <rect x="25" y="24" width="14" height="14" rx="3" />
          <rect x="17" y="9" width="14" height="14" rx="3" />
        </svg>
      );
    case 'book':
      return (
        <svg {...common}>
          <path d="M24 15q-7-4-13-2v21q6-2 13 2 7-4 13-2V13q-6-2-13 2Z" />
          <path d="M24 15v21" />
        </svg>
      );
    case 'question':
      return (
        <svg {...common}>
          <circle cx="24" cy="24" r="14" />
          <path d="M19 19a5 5 0 1 1 7 4.6c-1.4.7-2 1.6-2 3.4" />
          <path d="M24 33h.01" strokeWidth="2.8" />
        </svg>
      );
    case 'sun':
      return (
        <svg {...common}>
          <circle cx="24" cy="24" r="8" />
          <path d="M24 8v4M24 36v4M8 24h4M36 24h4M13 13l3 3M32 32l3 3M35 13l-3 3M16 32l-3 3" />
        </svg>
      );
    case 'moon':
      return (
        <svg {...common}>
          <path d="M29 12a13 13 0 1 0 7 21 14 14 0 0 1-7-21Z" />
        </svg>
      );
    case 'star':
      return (
        <svg {...common}>
          <path d="M24 10l4.2 9 9.8 1.3-7.1 6.9 1.8 9.7L24 32.3 15.3 37l1.8-9.7L10 20.3 19.8 19Z" />
        </svg>
      );
    case 'hand':
      return (
        <svg {...common}>
          <path d="M17 27V14a3 3 0 0 1 6 0v10M23 24V12a3 3 0 0 1 6 0v12M29 24v-7a3 3 0 0 1 6 0v13a10 10 0 0 1-10 10h-3a10 10 0 0 1-9-6l-3-6a3 3 0 0 1 5-3l3 4" />
        </svg>
      );
    case 'dice':
      return (
        <svg {...common}>
          <rect x="11" y="11" width="26" height="26" rx="6" />
          <path d="M18 18h.01M30 18h.01M24 24h.01M18 30h.01M30 30h.01" strokeWidth="3" />
        </svg>
      );
    case 'pencil':
      return (
        <svg {...common}>
          <path d="M33 11l4 4-19 19-6 2 2-6Z" />
          <path d="M28 16l4 4" />
        </svg>
      );
    case 'shield':
      return (
        <svg {...common}>
          <path d="M24 9l13 5v11c0 8-6 12-13 15-7-3-13-7-13-15V14Z" />
          <path d="M18 24l4 4 8-9" />
        </svg>
      );
    case 'mind':
      return (
        <svg {...common}>
          <path d="M24 9c8 0 13 5 13 12 0 8-6 12-13 12S11 29 11 21C11 14 16 9 24 9Z" />
          <path d="M20 22c0-4 6-4 6 0s-6 4-6 0" />
          <path d="M24 33v6" />
        </svg>
      );
    case 'phone':
      return (
        <svg {...common}>
          <rect x="16" y="8" width="16" height="32" rx="4" />
          <path d="M22 36h4" />
        </svg>
      );
    case 'spoon':
      return (
        <svg {...common}>
          <ellipse cx="24" cy="15" rx="6" ry="8" />
          <path d="M24 23v17" />
        </svg>
      );
    case 'shoe':
      return (
        <svg {...common}>
          <path d="M9 30h18l8 4a4 4 0 0 1-2 7H13a4 4 0 0 1-4-4Z" />
          <path d="M17 30v-6M23 30v-8" />
        </svg>
      );
    default:
      return null;
  }
}
