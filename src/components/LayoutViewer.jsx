function LayoutViewer({ layout }) {
  const formatLayout = () => {
    const formattedLayout = {
      layout: layout.map((row) => ({
        type: row.type,
        id: row.id,
        children: row.children.map((column) => ({
          type: column.type,
          id: column.id,
          children: column.children.map((component) => ({
            type: component.type,
            id: component.id,
          })),
        })),
      })),
    };
    return JSON.stringify(formattedLayout, null, 2);
  };

  return (
   <div className="py-10 mt-6 border-t border-gray-300">
  <h3 className="text-base font-semibold mb-3 text-gray-700 tracking-wide">
    Layout Structure
  </h3>

  <textarea
    readOnly
    value={formatLayout()}
    className="
      w-full  h-56  p-3  border border-gray-300  rounded-xl  font-mono  text-sm  bg-white shadow-sm focus:outline-none focus:ring-2  focus:ring-blue-400 transition"
    style={{ resize: 'vertical' }}
  />
</div>




  );
}

export default LayoutViewer;
