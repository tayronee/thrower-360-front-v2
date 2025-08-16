// Drag & Drop Types
export const ItemTypes = {
  ITEM: 'item',
  SUBITEM: 'subitem',
  COLUMN: 'column',
  GROUP: 'group'
};

// Cell Content Renderer Helper
export const renderCellContent = (column: any, value: any) => {
  switch (column.type) {
    case 'status':
      const statusOption = column.config.options?.find((opt: any) => opt.id === value);
      return statusOption ? {
        type: 'badge',
        props: { 
          style: { backgroundColor: statusOption.color, color: 'white' },
          children: statusOption.label 
        }
      } : null;
    
    case 'person':
      return value ? {
        type: 'person',
        value,
        initials: value.split(' ').map((n: string) => n[0]).join('')
      } : null;
    
    case 'date':
      return value ? {
        type: 'date',
        value: new Date(value).toLocaleDateString('pt-BR')
      } : null;
    
    case 'number':
      if (column.config.format === 'percentage') {
        return value !== undefined ? {
          type: 'progress',
          value,
          percentage: Math.min(value, 100)
        } : null;
      }
      return { type: 'text', value };
    
    case 'dropdown':
      return value ? { type: 'badge-outline', value } : null;
    
    default:
      return { type: 'text', value };
  }
};

// URL Generation Helpers
export const generateItemUrl = (itemId: string) => {
  return `${window.location.origin}/item/${itemId}`;
};

export const copyToClipboard = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text);
    return { success: true };
  } catch (error) {
    return { success: false, error };
  }
};

// Item Creation Helpers
export const createNewItem = (groupId: string, position: number, name: string = 'Nova Tarefa') => {
  return {
    id: `item_${Date.now()}`,
    groupId,
    name,
    position,
    expanded: false,
    selected: false,
    archived: false,
    data: {
      status: 'not-started',
      person: '',
      date: '',
      priority: 'Média',
      progress: 0
    },
    subitems: [],
    comments: [],
    attachments: [],
    updates: []
  };
};

export const createNewSubitem = (parentId: string, position: number, name: string = 'Novo Subitem') => {
  return {
    id: `sub_${Date.now()}`,
    parentId,
    name,
    position,
    data: {
      status: 'not-started',
      person: '',
    },
    selected: false
  };
};

export const createNewColumn = (name: string, type: string, position: number) => {
  return {
    id: `col_${Date.now()}`,
    name,
    type,
    width: 120,
    config: type === 'status' ? {
      options: [
        { label: 'Não Iniciado', color: '#C4C4C4', id: 'not-started' },
        { label: 'Em Progresso', color: '#FDAB3D', id: 'working' },
        { label: 'Concluído', color: '#00C875', id: 'done' }
      ]
    } : {},
    hidden: false,
    permissions: 'edit',
    position
  };
};

export const createNewGroup = (name: string, color: string, description: string = '') => {
  return {
    id: `group_${Date.now()}`,
    name,
    color,
    description,
    collapsed: false,
    position: 999,
    itemCount: 0
  };
};

// Statistics Helpers
export const calculateGroupStats = (items: any[]) => {
  return items.reduce((acc, item) => {
    const status = item.data.status;
    acc[status] = (acc[status] || 0) + 1;
    return acc;
  }, {});
};

export const calculateCompletionRate = (items: any[]) => {
  if (items.length === 0) return 0;
  const completed = items.filter(item => item.data.status === 'done').length;
  return Math.round((completed / items.length) * 100);
};

// Drag & Drop Helpers
export const createDragInfo = (ids: string[], index: number, type: string, additionalData: any = {}) => {
  return {
    ids: Array.isArray(ids) ? ids : [ids],
    index,
    type,
    itemCount: Array.isArray(ids) ? ids.length : 1,
    ...additionalData
  };
};

// Filter Helpers
export const filterItems = (items: any[], searchTerm: string, groupFilters: string[]) => {
  return items.filter(item => {
    const matchSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchGroup = groupFilters.length === 0 || groupFilters.includes(item.groupId);
    return matchSearch && matchGroup;
  });
};

export const filterGroups = (groups: any[], currentViewConfig: any, groupFilters: string[]) => {
  return groups.filter(group => 
    !currentViewConfig?.hiddenGroups.includes(group.id) &&
    (groupFilters.length === 0 || groupFilters.includes(group.id))
  ).sort((a, b) => a.position - b.position);
};