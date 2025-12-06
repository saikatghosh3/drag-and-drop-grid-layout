import { useState } from 'react';
import { useDrag, useDrop } from 'react-dnd';
import { SIDEBAR_ITEMS } from '../constants';

function DraggableSidebarItem({ item, index, onMoveSidebarItem }) {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'DRAGGABLE_ITEM',
    item: {
      index,
      item,
      itemType: item.type,
      label: item.label,
      isSidebarItem: true,
    },
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  }));

  const [{ isOver }, drop] = useDrop(() => ({
    accept: 'DRAGGABLE_ITEM',
    drop: (draggedItem) => {
      
      if (draggedItem.isSidebarItem && draggedItem.index !== index) {
        onMoveSidebarItem(draggedItem.index, index);
      }
    },
    collect: (monitor) => ({
      isOver: !!monitor.isOver(),
    }),
  }));

  return (
    <div
      ref={(node) => drag(drop(node))}
      className={`
        p-2 bg-white border-2 rounded cursor-move text-xs font-medium
        transition-all duration-200
        ${isDragging ? 'opacity-30 scale-95 border-gray-300' : 'opacity-100 border-gray-400'}
        ${isOver ? 'border-blue-500 bg-blue-50' : 'hover:border-blue-500'}
      `}
      style={{ userSelect: 'none' }}
    >
      {item.label}
    </div>
  );
}

function Sidebar({ onDeleteSidebarItem }) {
  const [sidebarItems, setSidebarItems] = useState(SIDEBAR_ITEMS);

  const moveSidebarItem = (fromIndex, toIndex) => {
    const newItems = [...sidebarItems];
    const draggedItem = newItems[fromIndex];
    newItems.splice(fromIndex, 1);
    newItems.splice(toIndex, 0, draggedItem);
    setSidebarItems(newItems);
  };

  const handleDeleteItem = (index) => {
    setSidebarItems((prevItems) => {
      return prevItems.filter((_, i) => i !== index);
    });
    onDeleteSidebarItem(index);
  };

  return (
    <div className="w-[200px] bg-gray-400 p-2 border-r-2 border-gray-300 rounded-lg flex flex-col">
      <h3 className="flex items-center justify-center text-lg font-semibold mb-4 text-gray-700">
        Sidebar
      </h3>
      <div className="space-y-2 flex-1 overflow-y-auto">
        {sidebarItems.map((item, index) => (
          <div key={`${item.type}-${index}`} className="relative group">
            <DraggableSidebarItem
              item={item}
              index={index}
              onMoveSidebarItem={moveSidebarItem}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Sidebar;



