import { useState, useRef } from 'react';
import { useDrop } from 'react-dnd';
import Row from './Row';
import { ItemTypes } from '../constants';

function MainContainer({ layout, setLayout, onItemClick }) {
  const componentCounterRef = useRef(3);
  const [dropPosition, setDropPosition] = useState(null);
  const containerRef = useRef(null);

  const [{ isOver }, drop] = useDrop(() => ({
    accept: ['DRAGGABLE_ITEM', 'ROW_ITEM'],
    drop: (item, monitor) => {
      if (!monitor.didDrop()) {
        if (item.itemType === ItemTypes.ROW && item.isSidebarItem) {
          const clientOffset = monitor.getClientOffset();
          const containerRect = containerRef.current?.getBoundingClientRect();
          
          if (clientOffset && containerRect) {
            const relativeY = clientOffset.y - containerRect.top;
            const isTop = relativeY < containerRect.height / 2;
            
            if (isTop) {
              addRow('top');
            } else {
              addRow('bottom');
            }
          }
          setDropPosition(null);
        }
      }
    },
    collect: (monitor) => ({
      isOver: !!monitor.isOver({ shallow: true }),
    }),
  }));

  const addRow = (position = 'bottom') => {
    const newRowId = `row${layout.length}`;
    const newRow = {
      type: ItemTypes.ROW,
      id: newRowId,
      children: [
        {
          type: ItemTypes.COLUMN,
          id: `${newRowId}-column0`,
          children: [],
        },
      ],
    };
    
    if (position === 'top') {
      setLayout([newRow, ...layout]);
    } else {
      setLayout([...layout, newRow]);
    }
  };

  const addColumn = (rowId) => {
    setLayout((prevLayout) => {
      return prevLayout.map((row) => {
        if (row.id === rowId) {
          const newColumnId = `${rowId}-column${row.children.length}`;
          return {
            ...row,
            children: [
              ...row.children,
              {
                type: ItemTypes.COLUMN,
                id: newColumnId,
                children: [],
              },
            ],
          };
        }
        return row;
      });
    });
  };

  const getUniqueComponentId = () => {
    const newId = `component${componentCounterRef.current}`;
    componentCounterRef.current += 1;
    return newId;
  };

  const handleDropItem = (columnId, item) => {
    if (item.isSidebarItem && item.itemType !== ItemTypes.ROW && item.itemType !== ItemTypes.COLUMN) {
      const newComponent = {
        type: ItemTypes.COMPONENT,
        id: getUniqueComponentId(),
        itemType: item.itemType,
        label: item.label,
      };

      setLayout((prevLayout) => {
        return prevLayout.map((row) => {
          return {
            ...row,
            children: row.children.map((column) => {
              if (column.id === columnId) {
                return {
                  ...column,
                  children: [...(column.children || []), newComponent],
                };
              }
              return column;
            }),
          };
        });
      });
    }
  };

  const handleRemoveItem = (columnId, itemId) => {
    setLayout((prevLayout) => {
      return prevLayout.map((row) => {
        return {
          ...row,
          children: row.children.map((column) => {
            if (column.id === columnId) {
              return {
                ...column,
                children: column.children.filter((child) => child.id !== itemId),
              };
            }
            return column;
          }),
        };
      });
    });
  };

  const handleMoveItem = (columnId, fromIndex, toIndex) => {
    setLayout((prevLayout) => {
      return prevLayout.map((row) => {
        return {
          ...row,
          children: row.children.map((column) => {
            if (column.id === columnId) {
              const newChildren = [...column.children];
              const item = newChildren[fromIndex];
              newChildren.splice(fromIndex, 1);
              newChildren.splice(toIndex, 0, item);
              return {
                ...column,
                children: newChildren,
              };
            }
            return column;
          }),
        };
      });
    });
  };

  const moveRow = (fromIndex, toIndex) => {
    const newLayout = [...layout];
    const draggedRow = newLayout[fromIndex];
    newLayout.splice(fromIndex, 1);
    newLayout.splice(toIndex, 0, draggedRow);
    setLayout(newLayout);
  };

  const handleDeleteComponent = (columnId, itemId) => {
    handleRemoveItem(columnId, itemId);
  };

  const handleDeleteRow = (rowIndex) => {
    setLayout((prevLayout) => {
      return prevLayout.filter((_, index) => index !== rowIndex);
    });
  };

  return (
    <div
      ref={(node) => {
        containerRef.current = node;
        drop(node);
      }}
      className={`
        flex-1 p-4 border-2 m-2 overflow-y-auto
        ${isOver ? 'border-green-500 bg-green-50' : 'border-green-600'}
      `}
      style={{ minHeight: '650px' }}
    >
      {layout.map((row, index) => (
        <Row
          key={row.id}
          row={row}
          rowIndex={index}
          onDropItem={handleDropItem}
          onItemClick={onItemClick}
          onRemoveItem={handleRemoveItem}
          onAddColumn={addColumn}
          onMoveRow={moveRow}
          onMoveItem={handleMoveItem}
          totalRows={layout.length}
        />
      ))}
    </div>
  );
}

export default MainContainer;