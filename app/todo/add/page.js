import { saveNewTodo } from '@/lib/actions/todoActions';
import Link from 'next/link';

export default function AddTodoPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg p-8 shadow-md w-full max-w-md">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Add New Task</h1>
          <p className="text-gray-600">Create a new task for your list</p>
        </div>

        <form action={saveNewTodo} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Task Title
            </label>
            <input
              name="title"
              type="text"
              required
              className="w-full p-3 border border-gray-300 rounded-md focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors duration-200"
              placeholder="Enter task title..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Your Name
            </label>
            <input
              name="author"
              type="text"
              required
              className="w-full p-3 border border-gray-300 rounded-md focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors duration-200"
              placeholder="Enter your name..."
            />
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-4 rounded-md transition-colors duration-200"
          >
            Add Task
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link
            href="/todo"
            className="text-indigo-600 hover:text-indigo-800 transition-colors duration-200"
          >
            ← Back to Tasks
          </Link>
        </div>
      </div>
    </div>
  );
}