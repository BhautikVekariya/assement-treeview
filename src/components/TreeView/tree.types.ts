export interface TreeNodeModel {
  id: string;
  name: string;
  children?: TreeNodeModel[];
  isExpanded?: boolean;
  hasLoaded?: boolean;
}