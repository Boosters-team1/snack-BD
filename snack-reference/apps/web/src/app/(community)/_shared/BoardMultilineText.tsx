interface Props {
  text: string;
  className?: string;
}

/** 줄바꿈(\\n)을 화면에 그대로 반영 */
export default function BoardMultilineText({ text, className }: Props) {
  const lines = text.split('\n');
  return (
    <div className={className}>
      {lines.map((line, index) => (
        <span key={index}>
          {index > 0 ? <br /> : null}
          {line}
        </span>
      ))}
    </div>
  );
}
