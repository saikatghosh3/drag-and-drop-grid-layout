import { useState, useRef } from "react";
import { useDrop } from "react-dnd";
import DraggableItem from "./DraggableItem";
import { ItemTypes } from "../constants";

function Column({ column, onDropItem, onItemClick, onRemoveItem, onMoveItem }) {
  const [width, setWidth] = useState(400);
  const [isResizing, setIsResizing] = useState(false);
  const columnRef = useRef(null);

  const [{ isOver }, drop] = useDrop(() => ({
    accept: "DRAGGABLE_ITEM",
    drop: (item, monitor) => {
      if (!monitor.didDrop()) {
        onDropItem(column.id, item);
      }
    },
    collect: (monitor) => ({
      isOver: !!monitor.isOver({ shallow: true }),
    }),
  }));

  const handleMouseDown = (e) => {
    e.preventDefault();
    setIsResizing(true);

    const startX = e.clientX;
    const startWidth = width;

    const handleMouseMove = (moveEvent) => {
      const deltaX = moveEvent.clientX - startX;
      const newWidth = Math.max(120, startWidth + deltaX); 
      setWidth(newWidth);
    };

    const handleMouseUp = () => {
      setIsResizing(false);
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  const handleMoveItem = (columnId, fromIndex, toIndex) => {
    onMoveItem(columnId, fromIndex, toIndex);
  };

  return (
    <div
      ref={(node) => {
        columnRef.current = node;
        drop(node);
      }}
      className={`  bg-linear-to-r from-red-200 to-gray-200  rounded-xl
        border-2 p-2 m-1 relative
        ${isOver ? "border-blue-500 bg-blue-50" : "border-blue-400 bg-white"}
        ${isResizing ? "select-none" : ""}
      `}
      style={{
        width: `${width}px`,
        minHeight: "200px",
        overflow: "auto",
      }}
    >
      <div className="text-xs text-gray-600 mb-2   ">{column.id}</div>

      <div className="space-y-2    ">
        {column.children?.map((child, index) => (
          <div key={child.id}>
            <DraggableItem
              type={child.type}
              label={child.label}
              id={child.id}
              onItemClick={onItemClick}
              columnId={column.id}
              itemIndex={index}
              onMoveItem={handleMoveItem}
            />
          </div>
        ))}
      </div>

      <div
        onMouseDown={handleMouseDown}
        className="absolute top-0 bottom-0 right-0 w-2 cursor-ew-resize bg-blue-300 hover:bg-blue-400"
        style={{ marginRight: "-6px" }}
      />
    </div>
  );
}

export default Column;