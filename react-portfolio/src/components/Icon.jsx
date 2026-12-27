const paths = {
  home: 'M3 9.5 10 4l7 5.5M5 8.5V16h10V8.5',
  web: 'M2.5 4.5h15v11h-15zM2.5 8h15',
  devops: 'M3 3.5h14v5.500H3zM3 11h14v5.500H3zM6 6.250h.01M6 13.750h.01M9 6.250h5M9 13.750h5',
  game: 'M6 6.5h8a4 4 0 0 1 4 4c0 5-3 5-4.500 2h-7C5 15.500 2 15.500 2 10.500a4 4 0 0 1 4-4zM6.500 8.500v3M5 10h3M13.500 10h.01',
  mail: 'M2.500 4.500h15v11h-15zM3 5l7 6 7-6',
  tool: 'M5 2.500h10v15H5zM7.500 5.500h5M7.500 9.500h.01M10 9.500h.01M12.500 9.500h.01M7.500 13h.01M10 13h.01M12.500 13h.01',
  external: 'M8 4.500H4.500v11h11V12M11.500 4h4.500v4.500M16 4l-7 7',
  search: 'M8.500 3.500a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12.200 12.200l4.300 4.300',
  menu: 'M3 5.500h14M3 10h14M3 14.500h14',
  sun: 'M10 6.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7zM10 2v1.500M10 16.500V18M2 10h1.500M16.500 10H18M4.300 4.300l1.100 1.100M14.600 14.600l1.100 1.100M4.300 15.700l1.100-1.100M14.600 5.400l1.100-1.100',
  moon: 'M16.500 11.800A7 7 0 0 1 8.200 3.500a7 7 0 1 0 8.300 8.300z',
  back: 'M12 4.500 6.500 10l5.500 5.500',
};

function Icon({ name, size = 20 }) {
  return (
    <svg
      className="icon"
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}

export default Icon;
