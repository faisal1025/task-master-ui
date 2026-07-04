import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import type { Todo } from '@/types/todo';

const API_BASE_URL = 'https://fast-api-todo-api.onrender.com/api';

export type TodoDraft = {
  title: string;
  description: string;
  dueDate: number | string
};

export type CreateTodoRequest = TodoDraft & {
  completed?: boolean;
};

export type UpdateTodoRequest = Partial<TodoDraft> & {
  id: string;
  completed?: boolean;
};

export const todosApi = createApi({
  reducerPath: 'todosApi',
  baseQuery: fetchBaseQuery({
    baseUrl: API_BASE_URL,
    prepareHeaders: (headers) => {
      headers.set('Content-Type', 'application/json');
      return headers;
    },
  }),
  tagTypes: ['Todos'],
  endpoints: (builder) => ({
    getTodos: builder.query<Todo[], void>({
      query: () => '/todos',
      providesTags: (result) =>
        result
          ? [
              ...result.map((todo) => ({ type: 'Todos' as const, id: todo.id })),
              { type: 'Todos', id: 'LIST' },
            ]
          : [{ type: 'Todos', id: 'LIST' }],
    }),
    createTodo: builder.mutation<Todo, CreateTodoRequest>({
      query: (todo) => ({
        url: '/todos',
        method: 'POST',
        body: {
          ...todo,
          completed: todo.completed ?? false,
        },
      }),
      invalidatesTags: [{ type: 'Todos', id: 'LIST' }],
    }),
    updateTodo: builder.mutation<Todo, UpdateTodoRequest>({
      query: ({ id, ...todo }) => ({
        url: `/todos/${id}`,
        method: 'PUT',
        body: todo,
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: 'Todos', id },
        { type: 'Todos', id: 'LIST' },
      ],
    }),
    deleteTodo: builder.mutation<{ success: boolean }, string>({
      query: (id) => ({
        url: `/todos/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: (_result, _error, id) => [
        { type: 'Todos', id },
        { type: 'Todos', id: 'LIST' },
      ],
    }),
  }),
});

export const {
  useCreateTodoMutation,
  useDeleteTodoMutation,
  useGetTodosQuery,
  useUpdateTodoMutation,
} = todosApi;
