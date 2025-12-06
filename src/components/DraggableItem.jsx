import { useDrag, useDrop } from 'react-dnd';

function DraggableItem({ 
  type, 
  label, 
  isSidebarItem = false, 
  id, 
  onItemClick,
  columnId,
  itemIndex,
  onMoveItem
}) {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'DRAGGABLE_ITEM',
    item: { 
      itemType: type, 
      id, 
      isSidebarItem,
      columnId,
      itemIndex
    },
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  }));

  const [{ isOver }, drop] = useDrop(
    () => ({
      accept: 'DRAGGABLE_ITEM',
      drop: (draggedItem) => {
        
        if (!draggedItem.isSidebarItem && columnId && itemIndex !== undefined) {
          if (draggedItem.columnId === columnId && draggedItem.itemIndex !== itemIndex) {
            onMoveItem(columnId, draggedItem.itemIndex, itemIndex);
          }
        }
      },
      collect: (monitor) => ({
        isOver: !!monitor.isOver(),
      }),
    }),
    [itemIndex, columnId, onMoveItem]
  );

  const handleClick = () => {
    if (onItemClick && id) {
      onItemClick(id);
    }
  };

  return (
    <div
      ref={(node) => drag(drop(node))}
      onClick={handleClick}
      className={`
        p-2 bg-blue-300 border-2 rounded cursor-move text-xs transition-all
        ${isDragging ? 'opacity-40 scale-95 border-gray-300' : 'opacity-100 border-gray-400'}
        ${isOver ? 'border-blue-500 bg-blue-50' : ''}
        ${!isSidebarItem ? 'hover:border-blue-500' : ''}
      `}
      style={{ userSelect: 'none' }}
    >
      {label || id || type}
    </div>
  );
}

export default DraggableItem;