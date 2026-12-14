import { Button } from "./ui/button";
interface SelectionBarProps {
  count: number;
  onDelete: () => void;
}

export function SelectionBar({ count, onDelete }: SelectionBarProps) {
  return (
    <div className="mb-4 flex items-center justify-between rounded-lg bg-muted p-3">
      <p>Selected: {count}</p>
      <Button className="bg-red-600 text-white hover:bg-red-700" onClick={onDelete}>
        Delete selected
      </Button>
    </div>
  );
}
