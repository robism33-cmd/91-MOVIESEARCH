export default function LoadingState({ text, light = false }) {
  return (
    <div className={`text-center py-5 ${light ? "text-white" : ""}`}>
      <div
        className={`spinner-border mb-3 ${light ? "text-light" : ""}`}
        role="status"
      ></div>
      <p className="mb-0">{text}</p>
    </div>
  );
}
