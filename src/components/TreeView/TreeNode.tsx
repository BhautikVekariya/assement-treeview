import React, { useState } from "react";
import { TreeNodeModel } from "./tree.types";
import { updateNode } from "./tree.utils";

interface Props {
  node: TreeNodeModel;
  treeData: TreeNodeModel[];
  setTreeData: React.Dispatch<React.SetStateAction<TreeNodeModel[]>>;
}

export const TreeNode: React.FC<Props> = ({
  node,
  treeData,
  setTreeData
}) => {
  const [editValue, setEditValue] = useState(node.name);

  const toggleExpand = () => {
    if (!node.hasLoaded) {
      // Simulate Lazy Loading
      setTimeout(() => {
        const children: TreeNodeModel[] = [
          {
            id: Date.now().toString(),
            name: "Level A",
            isExpanded: false,
            hasLoaded: false
          }
        ];

        setTreeData(prev =>
          updateNode(prev, node.id, n => ({
            ...n,
            children,
            isExpanded: true,
            hasLoaded: true
          }))
        );
      }, 500);
    } else {
      setTreeData(prev =>
        updateNode(prev, node.id, n => ({
          ...n,
          isExpanded: !n.isExpanded
        }))
      );
    }
  };

  const addNode = () => {
    const newNode: TreeNodeModel = {
      id: Date.now().toString(),
      name: "Level A",
      isExpanded: false,
      hasLoaded: false
    };

    setTreeData(prev =>
      updateNode(prev, node.id, n => ({
        ...n,
        children: [...(n.children || []), newNode],
        isExpanded: true
      }))
    );
  };

  return (
    <div className="tree-node">
      <div className="node-header">
        <div
          className={`node-circle ${
            node.id === "1" ? "root-circle" : "child-circle"
          }`}
          onClick={toggleExpand}
        >
          {node.name.charAt(0)}
        </div>

        <div className="node-label">{node.name}</div>

        <button className="add-btn" onClick={addNode}>
          +
        </button>
      </div>

      {node.isExpanded && node.children && (
        <div className="children">
          {node.children.map(child => (
            <TreeNode
              key={child.id}
              node={child}
              treeData={treeData}
              setTreeData={setTreeData}
            />
          ))}
        </div>
      )}
    </div>
  );
};