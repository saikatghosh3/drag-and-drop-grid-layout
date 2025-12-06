React Drag and Drop Grid Layout

A dynamic and customizable React-based drag and drop grid layout system built using React DnD and TailwindCSS.
This tool allows users to create rows, insert columns, reorder sidebar items, and update the layout visually in real time.


 Features
✅ 1. Create Empty Rows Anywhere

Users can create empty rows at any position inside the layout — top, middle, or bottom.

✅ 2. Multiple Columns Inside a Row

Each row can contain multiple columns, and columns can be added dynamically.

✅ 3. Drag and Drop Sidebar Items

Items inside the sidebar can be reordered using drag and drop.

✅ 4. Delete Items Inside the Layout

Every item inside the main container (row, column, or element) can be deleted at any time.

✅ 5. Live Layout Preview

Any change made (add, delete, reorder, insert) is instantly reflected in the layout JSON text shown below the editor.


Live Url : https://drag-and-drop-grid-layout.vercel.app/


🎯 How It Works

###✔ Drag and Drop

React DnD handles dragging rows, columns, and sidebar items.

The HTML5Backend enables browser-native drag events.

###✔ Dynamic Layout JSON
Every action updates a layout structure like:


{
  "layout": [
    {
      "type": "Row",
      "columns": [
        {
          "type": "Column",
          "content": []
        }
      ]
    }
  ]
}
