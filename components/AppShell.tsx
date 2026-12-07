"use client";

import { useState } from "react";
import Sidebar from "./Sidebar";
import { AppContext } from "@/contexts/AppContext";

export default function AppShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const [selectedSection, setSelectedSection] =
    useState("home");

  const [searchTerm, setSearchTerm] =
    useState("");

  const [selectedGenre, setSelectedGenre] =
    useState("All");

  const [selectedRating, setSelectedRating] =
    useState("All");

  const [sortBy, setSortBy] =
    useState("default");

  return (
    <AppContext.Provider
      value={{
        selectedSection,
        setSelectedSection,

        searchTerm,
        setSearchTerm,

        selectedGenre,
        setSelectedGenre,

        selectedRating,
        setSelectedRating,

        sortBy,
        setSortBy,
      }}
    >
      <div className="app">
        <Sidebar />

        <div className="main">
          {children}
        </div>
      </div>
    </AppContext.Provider>
  );
}

// "use client";

// import { useState } from "react";
// import Sidebar from "./Sidebar";
// import { AppContext } from "@/contexts/AppContext";

// export default function AppShell({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   const [selectedSection, setSelectedSection] =
//     useState("home");

//   return (
//     <AppContext.Provider
//         value={{
//         selectedSection,
//         setSelectedSection,
//         }}
//     >
//         <div className="app">
//             <Sidebar
//                 selectedSection={selectedSection}
//                 setSelectedSection={setSelectedSection}
//             />

//             <div className="main">
//                 {children}
//             </div>
//         </div>
//     </AppContext.Provider>
//     );
// }