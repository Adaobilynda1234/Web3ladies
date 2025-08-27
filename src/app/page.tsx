"use client";

import type React from "react";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useWriteContract, useReadContract } from "wagmi";
import { abi } from "../abi";
import { Todocontractaddress } from "../constant";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Trash2, Edit2, Plus, Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface Todo {
  id: string;
  description: string;
  completed: boolean;
  createdAt: Date;
}

// type Action = {
//   setTodos:{
//     data:any => void;
//   }
// }

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodoDescription, setNewTodoDescription] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingDescription, setEditingDescription] = useState("");
  // state for contract
  const { data: hash, writeContract } = useWriteContract();
  const { data, isLoading } = useReadContract({
    abi,
    address: Todocontractaddress,
    functionName: "getAllTodos",
  });

  console.log("Contract Read Data:", data);
  // useEffect(()=>{
  // if(data){
  //   setTodos(data)
  // }
  // },[data])

  // }
  // write contract

  // Create task function
  // const createTask = (description: string) => {
  //   if (!description.trim()) return;

  //   const newTodo: Todo = {
  //     id: crypto.randomUUID(),
  //     description: description.trim(),
  //     completed: false,
  //     createdAt: new Date(),
  //   };

  //   setTodos((prev) => [...prev, newTodo]);
  //   setNewTodoDescription("");

  //   // Smart contract integration placeholder
  //   console.log("Smart Contract: Creating task", newTodo);
  // };

  // Edit task function
  const editTask = (id: string, description: string) => {
    if (!description.trim()) return;

    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, description: description.trim() } : todo
      )
    );

    setEditingId(null);
    setEditingDescription("");

    // Smart contract integration placeholder
    console.log("Smart Contract: Editing task", { id, description });
  };

  // Delete task function
  const deleteTask = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));

    // Smart contract integration placeholder
    console.log("Smart Contract: Deleting task", id);
  };

  // Toggle completion status
  const toggleTask = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );

    // Smart contract integration placeholder
    const todo = todos.find((t) => t.id === id);
    console.log("Smart Contract: Toggling task completion", {
      id,
      completed: !todo?.completed,
    });
  };

  // Display all todos (this function returns the todos array)
  const displayAllTodos = () => {
    return todos;
  };

  const startEditing = (todo: Todo) => {
    setEditingId(todo.id);
    setEditingDescription(todo.description);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditingDescription("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // write contract
    writeContract({
      address: Todocontractaddress as `0x${string}`,
      abi,
      functionName: "addItems",
      args: [newTodoDescription],
    });

    //createTask(newTodoDescription);
  };

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      editTask(editingId, editingDescription);
    }
  };

  const allTodos = displayAllTodos();
  const completedCount = allTodos.filter((todo) => todo.completed).length;
  const totalCount = allTodos.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4">
      <div className="max-w-2xl mx-auto space-y-6">
        <ConnectButton />
        <Card className="border-2 border-gradient-to-r from-blue-200 to-purple-200 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardHeader className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-lg">
            <CardTitle className="text-3xl font-bold text-center text-white">
              Smart Contract Todo App
            </CardTitle>
            <p className="text-blue-100 text-center font-medium">
              Manage your tasks with blockchain integration
            </p>
          </CardHeader>
          <CardContent className="space-y-6 p-6">
            <form onSubmit={handleSubmit} className="flex gap-3">
              <Input
                placeholder="Enter a new task..."
                value={newTodoDescription}
                onChange={(e) => setNewTodoDescription(e.target.value)}
                className="flex-1 border-2 border-blue-200 focus:border-blue-400 rounded-lg"
              />
              <Button
                type="submit"
                size="icon"
                className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white shadow-md"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </form>

            {totalCount > 0 && (
              <div className="flex justify-between text-sm bg-gradient-to-r from-emerald-100 to-teal-100 p-4 rounded-xl border border-emerald-200 shadow-sm">
                <div className="text-center">
                  <div className="font-bold text-emerald-700 text-lg">
                    {totalCount}
                  </div>
                  <div className="text-emerald-600 text-xs">Total</div>
                </div>
                <div className="text-center">
                  <div className="font-bold text-teal-700 text-lg">
                    {completedCount}
                  </div>
                  <div className="text-teal-600 text-xs">Completed</div>
                </div>
                <div className="text-center">
                  <div className="font-bold text-blue-700 text-lg">
                    {totalCount - completedCount}
                  </div>
                  <div className="text-blue-600 text-xs">Remaining</div>
                </div>
              </div>
            )}

            {/* Todo List */}
            <div className="space-y-3">
              {allTodos.length === 0 ? (
                <div className="text-center py-12 bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl border-2 border-dashed border-blue-200">
                  <div className="text-blue-400 text-4xl mb-2">📝</div>
                  <div className="text-blue-600 font-medium">No todos yet</div>
                  <div className="text-blue-500 text-sm">
                    Create your first task above!
                  </div>
                </div>
              ) : (
                allTodos.map((todo) => (
                  <Card
                    key={todo.id}
                    className={cn(
                      "transition-all duration-300 hover:shadow-md border-l-4",
                      todo.completed
                        ? "opacity-75 bg-gray-50 border-l-green-400 hover:bg-gray-100"
                        : "bg-white border-l-blue-400 hover:bg-blue-50 hover:border-l-blue-500 shadow-sm"
                    )}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <Checkbox
                          checked={todo.completed}
                          onCheckedChange={() => toggleTask(todo.id)}
                          className="mt-0.5 data-[state=checked]:bg-green-500 data-[state=checked]:border-green-500"
                        />

                        {/* Task Content */}
                        <div className="flex-1">
                          {editingId === todo.id ? (
                            <form
                              onSubmit={handleEditSubmit}
                              className="flex gap-2"
                            >
                              <Input
                                value={editingDescription}
                                onChange={(e) =>
                                  setEditingDescription(e.target.value)
                                }
                                className="flex-1 border-2 border-orange-200 focus:border-orange-400"
                                autoFocus
                              />
                              <Button
                                type="submit"
                                size="sm"
                                className="bg-green-500 hover:bg-green-600 text-white"
                              >
                                <Check className="h-3 w-3" />
                              </Button>
                              <Button
                                type="button"
                                size="sm"
                                className="bg-red-500 hover:bg-red-600 text-white"
                                onClick={cancelEditing}
                              >
                                <X className="h-3 w-3" />
                              </Button>
                            </form>
                          ) : (
                            <div className="space-y-1">
                              <p
                                className={cn(
                                  "text-sm font-medium",
                                  todo.completed
                                    ? "line-through text-gray-500"
                                    : "text-gray-800"
                                )}
                              >
                                {todo.description}
                              </p>
                              <p className="text-xs text-gray-400">
                                Created: {todo.createdAt.toLocaleString()}
                              </p>
                            </div>
                          )}
                        </div>

                        {editingId !== todo.id && (
                          <div className="flex gap-1">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => startEditing(todo)}
                              className="h-8 w-8 p-0 text-blue-500 hover:text-blue-700 hover:bg-blue-100"
                            >
                              <Edit2 className="h-3 w-3" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => deleteTask(todo.id)}
                              className="h-8 w-8 p-0 text-red-500 hover:text-red-700 hover:bg-red-100"
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>

            <div className="mt-6 p-4 bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl border-2 border-purple-200 shadow-sm">
              <div className="flex items-center gap-2">
                <div className="text-lg">🔗</div>
                <p className="text-sm text-purple-700 font-bold">
                  Smart Contract Integration Ready
                </p>
              </div>
              <p className="text-xs text-purple-600 mt-2 leading-relaxed">
                All task operations are logged for blockchain integration. Check
                console for details.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
