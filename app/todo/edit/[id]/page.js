// app/todo/edit/[id]/page.js
import { updateTodo } from '@/lib/actions/todoActions';
import { dbConnection } from '@/lib/dbConnection';
import { Todo } from '@/lib/models/todos';
import Link from 'next/link';
import { notFound } from 'next/navigation';

async function fetchTodo(id) {
    await dbConnection();
    const todo = await Todo.findById(id).lean();
    if (!todo) notFound();
    return { ...todo, _id: todo._id.toString() };
}

export default async function EditTodoPage({ params }) {
    const { id } = await params;
    const todo = await fetchTodo(id);

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg p-8 shadow-md w-full max-w-md">
                <div className="text-center mb-6">
                    <h1 className="text-2xl font-bold text-gray-800 mb-2">Edit Task</h1>
                    <p className="text-gray-600">Update your task details</p>
                </div>

                <form action={updateTodo} className="space-y-4">
                    <input type="hidden" name="id" value={id} />

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Task Title
                        </label>
                        <input
                            name="title"
                            type="text"
                            defaultValue={todo.title}
                            required
                            className="w-full p-3 border border-gray-300 rounded-md focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors duration-200"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Your Name
                        </label>
                        <input
                            name="author"
                            type="text"
                            defaultValue={todo.author}
                            required
                            className="w-full p-3 border border-gray-300 rounded-md focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors duration-200"
                        />
                    </div>

                    <div className="flex gap-3">
                        <button
                            type="submit"
                            className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-4 rounded-md transition-colors duration-200"
                        >
                            Save Changes
                        </button>
                        <Link
                            href="/todo"
                            className="flex-1 bg-gray-500 hover:bg-gray-600 text-white font-medium py-3 px-4 rounded-md transition-colors duration-200 text-center"
                        >
                            Cancel
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
}