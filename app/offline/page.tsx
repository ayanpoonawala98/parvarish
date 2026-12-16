export const metadata = { title: 'Offline' };

export default function OfflinePage() {
  return (
    <div className="wrap">
      <section className="hero">
        <h1>You are offline</h1>
        <p className="lead">
          This page is cached, but the one you asked for is not. Reconnect, or go back to a page you have
          already opened.
        </p>
        <p className="small muted">
          Pages you have visited keep working without a signal. Nothing you saved is lost.
        </p>
      </section>
    </div>
  );
}
