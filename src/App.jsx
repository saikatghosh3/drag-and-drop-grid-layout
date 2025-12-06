import { useState, useRef } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import Sidebar from './components/Sidebar';
import MainContainer from './components/MainContainer';
import Trash from './components/Trash';
import Modal from './components/Modal';
import LayoutViewer from './components/LayoutViewer';
import { ItemTypes } from './constants';

function App() {
  const [layout, setLayout] = useState([
    {
      type: ItemTypes.ROW,
      id: 'row0',
      children: [
        {
          type: ItemTypes.COLUMN,
          id: 'row0-column0',
          children: [],
        },
      ],
    },
    {
      type: ItemTypes.ROW,
      id: 'row1',
      children: [
        {
          type: ItemTypes.COLUMN,
          id: 'row1-column0',
          children: [
            { type: ItemTypes.COMPONENT, id: 'component0', itemType: ItemTypes.INPUT, label: 'input' },
            { type: ItemTypes.COMPONENT, id: 'component1', itemType: ItemTypes.IMAGE, label: 'image' },
          ],
        },
        {
          type: ItemTypes.COLUMN,
          id: 'row1-column1',
          children: [
            { type: ItemTypes.COMPONENT, id: 'component2', itemType: ItemTypes.IMAGE, label: 'image' },
          ],
        },
      ],
    },
  ]);

  const [sidebarItems, setSidebarItems] = useState(null);
  const mainContainerRef = useRef(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedItemId, setSelectedItemId] = useState(null);

  const handleItemClick = (itemId) => {
    setSelectedItemId(itemId);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedItemId(null);
  };

  
  const handleDeleteComponent = (columnId, itemId) => {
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

 
  const handleDeleteRow = (rowIndex) => {
    setLayout((prevLayout) => {
      return prevLayout.filter((_, index) => index !== rowIndex);
    });
  };


  const handleDeleteSidebarItem = (index) => {
   
  };

 
  const handleTrashDrop = (item) => {
    if (item.id) {
      handleDeleteComponent(item.columnId, item.id);
    }
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="flex h-screen bg-gray-100">
        <Sidebar onDeleteSidebarItem={handleDeleteSidebarItem} />
        <div className="flex-1 flex flex-col">
          <MainContainer
            ref={mainContainerRef}
            layout={layout}
            setLayout={setLayout}
            onItemClick={handleItemClick}
          />

          <Trash
            onDrop={handleTrashDrop}
            onDeleteComponent={handleDeleteComponent}
            onDeleteRow={handleDeleteRow}
            onDeleteSidebarItem={handleDeleteSidebarItem}
          />

          <LayoutViewer layout={layout} />
        </div>
      </div>
      <Modal
        isOpen={modalOpen}
        onClose={handleCloseModal}
        itemId={selectedItemId}
      />
    </DndProvider>
  );
}

export default App;