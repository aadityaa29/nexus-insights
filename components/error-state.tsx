interface Props {
  message: string;
}

export default function ErrorState({
  message,
}: Props) {
  return (
    <div className="border border-red-500 rounded-xl p-4">
      {message}
    </div>
  );
}