export default function NotFound() {
  return (
    <section className="empty-wall grain" data-tone="light">
      <div className="empty-lamp" aria-hidden="true" />
      <div className="frame empty-frame" aria-hidden="true">
        <div className="mat" />
      </div>
      <div className="empty-copy">
        <p className="t-placard">404 · Gallery unknown</p>
        <h1 className="t-display">
          This wall is
          <br />
          <em>still empty.</em>
        </h1>
        <p>Whatever hung here has been taken down, or was never put up.</p>
        <a href="/" className="btn-paper">
          Back to the entrance
        </a>
      </div>
    </section>
  );
}
