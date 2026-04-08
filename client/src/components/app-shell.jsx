export function AppShell({ children, sidebar }) {
  return (
    <div className="app-shell">
      <div className="ambient ambient-left" />
      <div className="ambient ambient-right" />
      <header className="hero">
        <p className="eyebrow">NPC Forge</p>
      </header>
      <main className="layout">
        <section className="panel panel-main">{children}</section>
        <aside className="panel panel-side">{sidebar}</aside>
      </main>
    </div>
  );
}
