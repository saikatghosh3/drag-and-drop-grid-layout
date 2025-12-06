
import { useDrop } from 'react-dnd';

function Trash({ onDrop, onDeleteComponent, onDeleteRow, onDeleteSidebarItem }) {
  const [{ isOver, canDrop }, drop] = useDrop(() => ({
    accept: ['DRAGGABLE_ITEM', 'ROW_ITEM'],
    drop: (item) => {
      
      if (item.isSidebarItem && item.index !== undefined) {
        onDeleteSidebarItem(item.index);
        return;
      }

      
      if (!item.isSidebarItem && item.id && item.columnId && item.itemIndex !== undefined) {
        onDeleteComponent(item.columnId, item.id);
        return;
      }

      
      if (item.type === 'ROW_ITEM' && item.rowIndex !== undefined) {
        onDeleteRow(item.rowIndex);
        return;
      }

      
      if (!item.isSidebarItem) {
        onDrop(item);
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver({ shallow: true }),
      canDrop: monitor.canDrop(),
    }),
  }));

  return (
    <div
      ref={drop}
      className={`
        w-32 min-h-[120px] flex items-center justify-center mx-auto my-4
        border-2 rounded-lg transition-all cursor-pointer
        ${isOver && canDrop ? 'border-red-600 bg-red-200 scale-105' : 'border-red-400 bg-red-500'}
      `}
      style={{ height: 'auto', minHeight: '120px' }}
    >
      <div className="text-center">
        <span className="text-2xl">🗑️</span>
        <span className="text-sm font-semibold text-white block mt-1">TRASH</span>
      </div>
    </div>
  );
}

export default Trash;