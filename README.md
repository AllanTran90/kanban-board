# React Kanban Board

A simple Kanban board built with React.  
Users can create tasks, move them between columns, edit them, and delete them.  
Tasks are saved in the browser using localStorage.

## Features

- Create new tasks
- Edit tasks using a modal
- Move tasks between columns with buttons or drag and drop
- Reorder tasks within a column
- Delete tasks
- Tasks persist using localStorage
- Simple and clean Kanban layout

## Tech Stack

- React
- JavaScript
- CSS
- Vite
- [@hello-pangea/dnd](https://github.com/hello-pangea/dnd) (drag and drop)

## Project Structure

```
src/
└── components/
    ├── AddTask.jsx
    ├── Board.jsx
    ├── Column.jsx
    ├── TaskCard.jsx
    └── EditTaskModal.jsx
```

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/AllanTran90/kanban-board.git
   ```

2. Go to the project folder:

   ```bash
   cd kanban-board
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

## Author

Allan Tran  
Web Development Student (WU25)

## License

This project is licensed under the MIT License.