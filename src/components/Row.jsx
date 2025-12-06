
import { useDrag, useDrop } from 'react-dnd';
import Column from './Column';
import { ItemTypes } from '../constants';

function Row({ 
  row, 
  rowIndex, 
  onDropItem, 
  onItemClick, 
  onRemoveItem, 
  onAddColumn, 
  onMoveRow, 
  onMoveItem,
  totalRows 
}) {
  const [{ isOver }, drop] = useDrop(() => ({
    accept: ['DRAGGABLE_ITEM', 'ROW_ITEM'],
    drop: (item, monitor) => {
     
      if (item.type === 'ROW_ITEM' && item.rowIndex !== rowIndex) {
        onMoveRow(item.rowIndex, rowIndex);
        return;
      }

      
      if (!monitor.didDrop()) {
        if (item.itemType === ItemTypes.COLUMN && item.isSidebarItem) {
          onAddColumn(row.id);
        }
      }
    },
    collect: (monitor) => ({
      isOver: !!monitor.isOver({ shallow: true }),
    }),
  }));

  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'ROW_ITEM',
    item: { type: 'ROW_ITEM', rowIndex, rowId: row.id },
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  }));

  return (
    <div
      ref={(node) => drag(drop(node))}
      className={`
        border-2 p-2 mb-2 cursor-move transition-all bg-linear-to-r from-red-500 to-gray-500 rounded-xl
        ${isDragging ? 'opacity-40 scale-95' : 'opacity-100'}
        ${isOver ? 'border-red-500 bg-red-50' : 'border-red-400 bg-white'}
      `}
    >
      <div className="flex items-center justify-between mb-2  ">
        <div className="text-xs text-gray-600">{row.id}</div>
       
      </div>
      <div className="flex">
        {row.children && row.children.map((column) => (
          <Column
            key={column.id}
            column={column}
            onDropItem={onDropItem}
            onItemClick={onItemClick}
            onRemoveItem={onRemoveItem}
            onMoveItem={onMoveItem}
          />
        ))}
      </div>
    </div>
  );
}

export default Row;