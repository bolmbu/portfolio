type PlaceholderProps = {
  label: string;
  ratio?: "portrait" | "landscape" | "wide" | "square";
  className?: string;
};

export default function Placeholder({
  label,
  ratio = "landscape",
  className = ""
}: PlaceholderProps) {
  return (
    <div className={`image-placeholder placeholder-${ratio} ${className}`}>
      <div className="placeholder-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" role="img">
          <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5v-13Z" />
          <path d="m5 17 4.3-4.3a1 1 0 0 1 1.4 0l2.1 2.1 1.3-1.3a1 1 0 0 1 1.4 0L20 18" />
          <circle cx="15.5" cy="8.5" r="1.5" />
        </svg>
      </div>
      <strong>{label}</strong>
      <span>เปลี่ยนเป็นรูปจริงภายหลัง</span>
    </div>
  );
}
