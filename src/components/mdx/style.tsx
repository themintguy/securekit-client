interface Props {
  text: string;
}

export function MyHighlight({ text }: Props) {
  return (
    <div className="p-4 bg-blue-50 border-l-4 border-blue-500 rounded">
      {text}
    </div>
  );
}
