export function ThemeScript() {
  const script = `(() => {
    const mode = localStorage.getItem('bb-theme');
    if (mode === 'dark') document.documentElement.classList.add('dark');
  })();`;
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
