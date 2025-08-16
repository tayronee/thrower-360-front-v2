export interface BoardColumn {
  id: string;
  name: string;
  type: 'text' | 'number' | 'status' | 'person' | 'date' | 'timeline' | 'dropdown' | 'formula' | 'dependency' | 'connect' | 'mirror' | 'timetracker';
  width: number;
  config: any;
  hidden: boolean;
  permissions: 'view' | 'edit';
  position: number;
}

export interface BoardSubitem {
  id: string;
  parentId: string;
  name: string;
  data: Record<string, any>;
  position: number;
  selected?: boolean;
}

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  content: string;
  timestamp: string;
  replies?: Comment[];
}

export interface Attachment {
  id: string;
  name: string;
  type: string;
  size: number;
  url: string;
  uploadedBy: string;
  uploadedAt: string;
}

export interface Update {
  id: string;
  type: 'status_change' | 'assignment_change' | 'comment' | 'file_upload' | 'item_moved';
  userId: string;
  userName: string;
  description: string;
  timestamp: string;
  details?: any;
}

export interface BoardItem {
  id: string;
  groupId: string;
  name: string;
  data: Record<string, any>;
  subitems: BoardSubitem[];
  expanded: boolean;
  position: number;
  comments: Comment[];
  attachments: Attachment[];
  updates: Update[];
  selected?: boolean;
  archived?: boolean;
}

export interface BoardGroup {
  id: string;
  name: string;
  color: string;
  collapsed: boolean;
  position: number;
  description?: string;
  itemCount?: number;
}

export interface BoardView {
  id: string;
  name: string;
  type: 'table' | 'kanban' | 'calendar' | 'timeline' | 'chart';
  filters: any[];
  sorts: any[];
  hiddenColumns: string[];
  hiddenGroups: string[];
  config: any;
}

export interface Automation {
  id: string;
  name: string;
  trigger: any;
  conditions: any[];
  actions: any[];
  active: boolean;
}

export interface UserPermissions {
  canEditBoard: boolean;
  canMoveItems: boolean;
  canMoveColumns: boolean;
  canEditItems: boolean;
}

export interface GroupColor {
  name: string;
  value: string;
  light: string;
}

export interface DragPreviewInfo {
  ids?: string[];
  index?: number;
  groupId?: string;
  parentId?: string;
  type?: string;
  itemName?: string;
  itemCount?: number;
  columnName?: string;
  position?: number;
}

export interface QuickActionHandlers {
  onDuplicateItem: (itemId: string, options: any) => void;
  onArchiveItem: (itemId: string) => void;
  onAddItemBelow: (itemId: string) => void;
  onAddSubitem: (itemId: string) => void;
  onConvertToSubitem: (itemId: string, parentId: string) => void;
}