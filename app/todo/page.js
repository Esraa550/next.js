import Link from 'next/link';
import { dbConnection } from '@/lib/dbConnection';
import { Todo } from '@/lib/models/todos';
import { deleteTodo } from '@/lib/actions/todoActions';

async function fetchTodos() {
  await dbConnection();
  const todos = await Todo.find({}).lean();
  return todos.map(todo => ({ ...todo, _id: todo._id.toString() }));
}

//
export const dynamic = "force-dynamic";

export default async function TodoPage() {
  const todos = await fetchTodos();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50">
      <div className="max-w-4xl mx-auto py-12 px-6">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-800 mb-3">
            My Tasks
          </h1>
          <p className="text-lg text-gray-600">Keep track of your daily tasks</p>
        </div>

        <div className="flex justify-center mb-8">
          <Link
            href="/todo/add"
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 shadow-md"
          >
            + Add New Task
          </Link>
        </div>

        {todos.length === 0 ? (
          <div className="text-center bg-white rounded-lg p-12 shadow-md">
            <div className="text-6xl mb-4">📋</div>
            <h2 className="text-2xl font-semibold text-gray-700 mb-3">No tasks yet</h2>
            <p className="text-gray-500">Create your first task to get started</p>
          </div>
        ) : (
          <div className="space-y-4">
            {todos.map((todo) => (
              <div
                key={todo._id}
                className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow duration-200"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">{todo.title}</h3>
                    <p className="text-gray-600">Created by: {todo.author}</p>
                  </div>

                  <div className="flex gap-3 ml-4">
                    <Link
                      href={`/todo/edit/${todo._id}`}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition-colors duration-200 text-sm font-medium"
                    >
                      Edit
                    </Link>

                    <form action={deleteTodo} className="inline">
                      <input type="hidden" name="id" value={todo._id} />
                      <button
                        type="submit"
                        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition-colors duration-200 text-sm font-medium"
                      >
                        Delete
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}