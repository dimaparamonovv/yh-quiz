import { store } from "@/app/AppStore";

import type { TypedUseSelectorHook } from "react-redux";

import { useSelector } from "react-redux";

type RootState = ReturnType<typeof store.getState>;

export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
