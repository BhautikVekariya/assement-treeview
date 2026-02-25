import React, { useState } from "react";
import { TreeNodeModel } from "./tree.types";
import { TreeNode } from "./TreeNode";
import "./tree.css";

interface Props {
  data: TreeNodeModel[];
}

export const TreeView: React.FC<Props> = ({ data }) => {
  const [treeData, setTreeData] = useState<TreeNodeModel[]>(data);

  return (
    <div className="tree-container">
      {treeData.map(node => (
        <TreeNode
          key={node.id}
          node={node}
          treeData={treeData}
          setTreeData={setTreeData}
        />
      ))}
    </div>
  );
};