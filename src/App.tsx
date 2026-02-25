import React from "react";
import { TreeView } from "./components/TreeView/TreeView";
import { initialTreeData } from "./data/mockData";

function App() {
  return <TreeView data={initialTreeData} />;
}

export default App;