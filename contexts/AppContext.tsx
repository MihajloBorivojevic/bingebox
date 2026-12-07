"use client";

import {
  createContext,
  useContext,
} from "react";

type AppContextType = {
  selectedSection: string;
  setSelectedSection: (
    value: string
  ) => void;

  searchTerm: string;
  setSearchTerm: (
    value: string
  ) => void;

  selectedGenre: string;
  setSelectedGenre: (
    value: string
  ) => void;

  selectedRating: string;
  setSelectedRating: (
    value: string
  ) => void;

  sortBy: string;
  setSortBy: (
    value: string
  ) => void;
};

export const AppContext =
  createContext<AppContextType | null>(
    null
  );

export function useAppContext() {
  const context =
    useContext(AppContext);

  if (!context) {
    throw new Error(
      "useAppContext must be used inside AppContext.Provider"
    );
  }

  return context;
}

// "use client";

// import {
//   createContext,
//   useContext,
// } from "react";

// type AppContextType = {
//   selectedSection: string;
//   setSelectedSection: (
//     value: string
//   ) => void;
// };

// export const AppContext =
//   createContext<AppContextType | null>(
//     null
//   );

// export function useAppContext() {
//   const context =
//     useContext(AppContext);

//   if (!context) {
//     throw new Error(
//       "useAppContext must be used inside AppContext.Provider"
//     );
//   }

//   return context;
// }