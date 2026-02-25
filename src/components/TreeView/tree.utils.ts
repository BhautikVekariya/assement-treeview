import { TreeNodeModel } from "./tree.types";

export const updateNode = (
  nodes: TreeNodeModel[],
  nodeId: string,
  callback: (node: TreeNodeModel) => TreeNodeModel
): TreeNodeModel[] => {
  return nodes.map(node => {
    if (node.id === nodeId) {
      return callback(node);
    }

    if (node.children) {
      return {
        ...node,
        children: updateNode(node.children, nodeId, callback)
      };
    }

    return node;
  });
};

export const removeNode = (
  nodes: TreeNodeModel[],
  nodeId: string
): TreeNodeModel[] => {
  return nodes
    .filter(node => node.id !== nodeId)
    .map(node => ({
      ...node,
      children: node.children
        ? removeNode(node.children, nodeId)
        : undefined
    }));
};