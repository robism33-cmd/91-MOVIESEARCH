export default function ErrorState({ message, variant = "warning" }) {
  return <div className={`alert alert-${variant} mb-0`}>{message}</div>;
}
