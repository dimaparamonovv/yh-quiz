import { configureStore } from "@reduxjs/toolkit";

import { baseApi } from "@/shared/config/api/baseApi.ts";
import { quizReducer } from "@/entities/quiz";
import { skillsReducer } from "@/entities/skill";

export const store = configureStore({
  reducer: {
    [baseApi.reducerPath]: baseApi.reducer,
    quiz: quizReducer,
    skills: skillsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(baseApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
