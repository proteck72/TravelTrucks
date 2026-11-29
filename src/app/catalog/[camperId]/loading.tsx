export default function LoadingCamperDetails() {
  return (
    <main className="details-page">
      <div className="loader-state" role="status">
        <span aria-hidden="true" className="spinner" />
        <span>Loading camper details…</span>
      </div>
    </main>
  );
}
