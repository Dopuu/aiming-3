import ReactModernDrawer from "react-modern-drawer";
import cn from "classnames";

export interface IDrawerProps {
  isOpen: boolean;
  toggleDrawer: () => void;
  children?: React.ReactNode;
  className?: string;
  size?: number | string;
  closeDrawerRef?: React.RefObject<HTMLDivElement>;
  direction?: "left" | "right" | "top" | "bottom";
}

const Drawer = ({
  children,
  isOpen,
  toggleDrawer,
  size,
  className = "",
  direction = "right",
}: IDrawerProps) => {
  return (
    <ReactModernDrawer
      open={isOpen}
      className={cn(className, " !z-[9999] w-full  ")}
      onClose={toggleDrawer}
      size={size}
      direction={direction}
    >
      {children}
    </ReactModernDrawer>
  );
};

export default Drawer;
