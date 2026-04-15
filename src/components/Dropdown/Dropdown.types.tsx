export interface DropdownProps {
  options?: string[];
  backgroundColor?: string;
  disabled?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}
