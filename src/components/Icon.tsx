const paths = {
  heart:
    'M12 20.5s-8.500-5.200-8.500-11.300A4.700 4.700 0 0 1 12 6.400a4.700 4.700 0 0 1 8.500 2.800c0 6.100-8.500 11.300-8.500 11.300z',
  star: 'm12 3 2.700 5.800 6.300.7-4.700 4.3 1.3 6.2-5.6-3.2L6.400 20l1.300-6.200L3 9.500l6.300-.7z',
  book: 'M3 5h6a3 3 0 0 1 3 3v12a3 3 0 0 0-3-2H3zm18 0h-6a3 3 0 0 0-3 3v12a3 3 0 0 1 3-2h6z',
  close: 'M6 6l12 12M18 6 6 18',
  eye: 'M2 12s3.500-7 10-7 10 7 10 7-3.500 7-10 7S2 12 2 12zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  eyeOff:
    'M2 12s3.500-7 10-7 10 7 10 7-3.500 7-10 7S2 12 2 12zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 3l18 18',
  login: 'M15 3h5v18h-5M3 12h12m-4-4 4 4-4 4',
};

export const Icon = ({
  name,
  size = 20,
}: {
  name: keyof typeof paths;
  size?: number;
}) => (
  <svg
    className={`icon icon-${name}`}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={paths[name]} />
  </svg>
);
