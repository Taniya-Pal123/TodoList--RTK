import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";


export const todoApi =createApi({
    reducerPath: 'todoApi',
    baseQuery: fetchBaseQuery({
        baseUrl: 'http://localhost:3000',
    }),

    tagTypes: ['Todo'],
    endpoints: (builder) => ({
        getTodos: builder.query({
            query: ()=> '/todos',
             transformResponse: (response) => response.data, 
            providesTags: ['Todo']
        }),

        addTodo: builder.mutation({
            query: (data) => ({
                url: '/todos',
                method: 'POST',
                body: {todo: data},
            }),
            invalidatesTags:['Todo'],
        }),

        editTodo: builder.mutation({
            query: ({ id, todo }) => ({
               url: `/todos/${id}`,
             method: 'PUT',
               body: { todo }
          }),
           invalidatesTags: ['Todo']
          }),


        deleteTodo: builder.mutation({
      query: (id) => ({
        url: `/todos/${id}`,
        method: 'DELETE',
      }),

      async onQueryStarted(id, { dispatch, queryFulfilled }) {
        const patchResult = dispatch(
          todoApi.util.updateQueryData(
            'getTodos',
            undefined,
            (draft) => draft.filter(todo => todo._id !== id)
          )
        );

        try {
          await queryFulfilled;
        } catch {
          patchResult.undo();
        }
      },
    }),

        toggleTodo: builder.mutation({
        query: (id) => ({
        url: `/todos/toggle/${id}`,
        method: "PATCH",
      }),

      async onQueryStarted(id, { dispatch, queryFulfilled }) {
        const patchResult = dispatch(
          todoApi.util.updateQueryData(
            'getTodos',
            undefined,
            (draft) => {
              const todo = draft.find(t => t._id === id);
              if (todo) {
                todo.isCompleted = !todo.isCompleted;
              }
            }
          )
        );

        try {
          await queryFulfilled;
        } catch {
          patchResult.undo();
        }
      },
    }),
    })
})

export const {
  useGetTodosQuery,
  useAddTodoMutation,
  useEditTodoMutation,
  useDeleteTodoMutation,
  useToggleTodoMutation,
} = todoApi;