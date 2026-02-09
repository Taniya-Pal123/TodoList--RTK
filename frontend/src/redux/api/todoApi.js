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
            query:(id)=> ({
                url: `/todos/${id}`,
                method:'DELETE'
            }),
            invalidatesTags:['Todo']
        }),

        toggleTodo: builder.mutation({
            query: (id) =>({
                url: `/todos/toggle/${id}`,
                method: "PUT"
            }),
            invalidatesTags:['Todo']
        })
    })
})

export const {
  useGetTodosQuery,
  useAddTodoMutation,
  useEditTodoMutation,
  useDeleteTodoMutation,
  useToggleTodoMutation,
} = todoApi;