export default function AddButton({
  onOpen,
}: {
  onOpen: (state: boolean) => void;
}) {
  return (
    <button
      className="bg-accent text-surface hover:bg-accent-hover h-fit px-7 py-2 rounded-xl font-bold"
      onClick={() => {
        onOpen(true);
      }}
    >
      Добавить отклик
    </button>
  );
}
