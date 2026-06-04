import {createContext, useContext} from "react";

type CardButtonContextType = {
    variant?: "dark" | "light";
};

export const CardButtonContext = createContext<CardButtonContextType>({
    variant: "light"
});

export function useCardButtonContext() {
  return useContext(CardButtonContext);
}

