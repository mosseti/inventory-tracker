export function PageLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        maxWidth: 960,
        margin: '0 auto',
        padding: '24px',
        fontFamily: 'system-ui, sans-serif',
      }}
    >
      {children}
    </div>
  );
}
