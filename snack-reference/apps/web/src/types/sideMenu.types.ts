export interface SideMenuItem {
  id: string;
  label: string;
  isActive?: boolean;
  href?: string;
  className?: string;
}

export interface SideMenuProps {
  items: SideMenuItem[];
  isOpen: boolean;
  currentPath?: string;
  onItemClick?: (item: SideMenuItem) => void;
  onClose?: () => void;
  className?: string;
}
