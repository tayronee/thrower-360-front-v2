import { useCallback } from 'react';
import { toast } from "sonner";
import { createNewItem, createNewSubitem } from '../utils';
import type { BoardColumn, BoardGroup, BoardItem, BoardSubitem, Automation } from '../types';

interface UseMondayHandlersProps {
  columns: BoardColumn[];
  setColumns: React.Dispatch<React.SetStateAction<BoardColumn[]>>;
  groups: BoardGroup[];
  setGroups: React.Dispatch<React.SetStateAction<BoardGroup[]>>;
  items: BoardItem[];
  setItems: React.Dispatch<React.SetStateAction<BoardItem[]>>;
  automations: Automation[];
  selectedItems: string[];
  setSelectedItems: React.Dispatch<React.SetStateAction<string[]>>;
  selectedSubitems: string[];
  setSelectedSubitems: React.Dispatch<React.SetStateAction<string[]>>;
}

export const useMondayHandlers = ({
  columns,
  setColumns,
  groups,
  setGroups,
  items,
  setItems,
  automations,
  selectedItems,
  setSelectedItems,
  selectedSubitems,
  setSelectedSubitems
}: UseMondayHandlersProps) => {
  
  const handleMoveColumn = useCallback((columnId: string, newPosition: number) => {
    setColumns(prev => {
      const newColumns = [...prev];
      const draggedColumn = newColumns.find(col => col.id === columnId);
      const targetColumn = newColumns.find(col => col.position === newPosition);
      
      if (!draggedColumn || !targetColumn) return prev;
      
      // Swap positions
      const draggedPos = draggedColumn.position;
      draggedColumn.position = targetColumn.position;
      targetColumn.position = draggedPos;
      
      return newColumns.sort((a, b) => a.position - b.position);
    });
  }, [setColumns]);

  const handleUpdateColumn = useCallback((columnId: string, updates: Partial<BoardColumn>) => {
    setColumns(prev => prev.map(col => col.id === columnId ? { ...col, ...updates } : col));
  }, [setColumns]);

  const handleDeleteColumn = useCallback((columnId: string) => {
    if (window.confirm('Tem certeza que deseja excluir esta coluna? Todos os dados serão perdidos.')) {
      setColumns(prev => prev.filter(col => col.id !== columnId));
    }
  }, [setColumns]);

  const handleMoveItem = useCallback((itemId: string, fromGroupId: string, toGroupId: string, newIndex: number) => {
    setItems(prev => {
      const newItems = [...prev];
      const itemIndex = newItems.findIndex(item => item.id === itemId);
      const item = newItems[itemIndex];
      
      if (!item) return prev;
      
      // Update group and position
      const oldGroupId = item.groupId;
      item.groupId = toGroupId;
      item.position = newIndex;
      
      // Trigger automations if group changed
      if (oldGroupId !== toGroupId) {
        automations.forEach(automation => {
          if (automation.active && automation.trigger.type === 'group_change') {
            automation.actions.forEach(action => {
              if (action.type === 'change_column_value') {
                item.data[action.column] = action.value;
              }
            });
          }
        });
      }
      
      return newItems;
    });
  }, [setItems, automations]);

  const handleMoveSubitem = useCallback((subitemId: string, fromParentId: string, toParentId: string, newIndex: number) => {
    setItems(prev => {
      const newItems = [...prev];
      
      // Find the subitem
      let foundSubitem: BoardSubitem | null = null;
      let fromParentIndex = -1;
      let fromSubitemIndex = -1;
      
      for (let i = 0; i < newItems.length; i++) {
        const subitemIndex = newItems[i].subitems.findIndex(sub => sub.id === subitemId);
        if (subitemIndex !== -1) {
          foundSubitem = newItems[i].subitems[subitemIndex];
          fromParentIndex = i;
          fromSubitemIndex = subitemIndex;
          break;
        }
      }
      
      if (!foundSubitem) return prev;
      
      // Remove from old parent
      newItems[fromParentIndex].subitems.splice(fromSubitemIndex, 1);
      
      // Update parent ID
      foundSubitem.parentId = toParentId;
      foundSubitem.position = newIndex;
      
      // Find target parent and add subitem
      const toParentIndex = newItems.findIndex(item => item.id === toParentId);
      if (toParentIndex !== -1) {
        newItems[toParentIndex].subitems.splice(newIndex, 0, foundSubitem);
        
        // Reorder positions in target parent
        newItems[toParentIndex].subitems.forEach((subitem, index) => {
          subitem.position = index;
        });
      }
      
      return newItems;
    });
  }, [setItems]);

  const handleMoveItemsToGroup = useCallback((itemId: string, targetGroupId: string) => {
    setItems(prev => {
      const newItems = [...prev];
      const item = newItems.find(i => i.id === itemId);
      
      if (!item || item.groupId === targetGroupId) return prev;
      
      const oldGroupId = item.groupId;
      item.groupId = targetGroupId;
      
      // Trigger automations
      if (oldGroupId !== targetGroupId) {
        automations.forEach(automation => {
          if (automation.active && automation.trigger.type === 'group_change') {
            automation.actions.forEach(action => {
              if (action.type === 'change_column_value') {
                item.data[action.column] = action.value;
              }
            });
          }
        });
      }
      
      return newItems;
    });
  }, [setItems, automations]);

  const handleUpdateItem = useCallback((itemId: string, updates: Partial<BoardItem>) => {
    setItems(prev => prev.map(item => {
      if (item.id === itemId) {
        const updatedItem = { ...item, ...updates };
        
        // Trigger automations
        automations.forEach(automation => {
          if (automation.active && automation.trigger.type === 'column_change') {
            const shouldTrigger = automation.conditions.every(condition => {
              if (condition.column === 'progress' && condition.operator === 'equals') {
                return updatedItem.data[condition.column] === condition.value;
              }
              return true;
            });
            
            if (shouldTrigger) {
              automation.actions.forEach(action => {
                if (action.type === 'change_column_value') {
                  updatedItem.data[action.column] = action.value;
                } else if (action.type === 'move_to_group') {
                  updatedItem.groupId = action.group;
                }
              });
            }
          }
        });
        
        return updatedItem;
      }
      return item;
    }));
  }, [setItems, automations]);

  const handleUpdateSubitem = useCallback((subitemId: string, updates: Partial<BoardSubitem>) => {
    setItems(prev => prev.map(item => ({
      ...item,
      subitems: item.subitems.map(subitem => 
        subitem.id === subitemId ? { ...subitem, ...updates } : subitem
      )
    })));
  }, [setItems]);

  const handleDeleteItem = useCallback((itemId: string) => {
    if (window.confirm('Tem certeza que deseja excluir este item? Esta ação não pode ser desfeita.')) {
      setItems(prev => prev.filter(item => item.id !== itemId));
      setSelectedItems(prev => prev.filter(id => id !== itemId));
    }
  }, [setItems, setSelectedItems]);

  const handleDeleteSubitem = useCallback((subitemId: string) => {
    if (window.confirm('Tem certeza que deseja excluir este subitem?')) {
      setItems(prev => prev.map(item => ({
        ...item,
        subitems: item.subitems.filter(subitem => subitem.id !== subitemId)
      })));
      setSelectedSubitems(prev => prev.filter(id => id !== subitemId));
    }
  }, [setItems, setSelectedSubitems]);

  const handleToggleExpanded = useCallback((itemId: string) => {
    setItems(prev => prev.map(item => 
      item.id === itemId ? { ...item, expanded: !item.expanded } : item
    ));
  }, [setItems]);

  const handleToggleSelected = useCallback((itemId: string) => {
    setSelectedItems(prev => {
      const isSelected = prev.includes(itemId);
      const newSelection = isSelected 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId];
      
      setItems(items => items.map(item => ({
        ...item,
        selected: newSelection.includes(item.id)
      })));
      
      return newSelection;
    });
  }, [setSelectedItems, setItems]);

  const handleToggleSubitemSelected = useCallback((subitemId: string) => {
    setSelectedSubitems(prev => {
      const isSelected = prev.includes(subitemId);
      const newSelection = isSelected 
        ? prev.filter(id => id !== subitemId)
        : [...prev, subitemId];
      
      setItems(items => items.map(item => ({
        ...item,
        subitems: item.subitems.map(subitem => ({
          ...subitem,
          selected: newSelection.includes(subitem.id)
        }))
      })));
      
      return newSelection;
    });
  }, [setSelectedSubitems, setItems]);

  const handleUpdateGroup = useCallback((groupId: string, updates: Partial<BoardGroup>) => {
    setGroups(prev => prev.map(group => group.id === groupId ? { ...group, ...updates } : group));
  }, [setGroups]);

  const handleDeleteGroup = useCallback((groupId: string) => {
    const groupItems = items.filter(item => item.groupId === groupId);
    if (groupItems.length > 0) {
      if (!window.confirm(`Este grupo contém ${groupItems.length} itens. Tem certeza que deseja excluir?`)) {
        return;
      }
    }
    
    setGroups(prev => prev.filter(group => group.id !== groupId));
    setItems(prev => prev.filter(item => item.groupId !== groupId));
  }, [items, setGroups, setItems]);

  const handleToggleCollapse = useCallback((groupId: string) => {
    setGroups(prev => prev.map(group => 
      group.id === groupId ? { ...group, collapsed: !group.collapsed } : group
    ));
  }, [setGroups]);

  const handleAddItem = useCallback((groupId: string) => {
    const groupItems = items.filter(item => item.groupId === groupId);
    const newItem = createNewItem(groupId, groupItems.length);
    setItems(prev => [...prev, newItem]);
    toast.success('Nova tarefa criada!');
  }, [items, setItems]);

  const handleAddColumn = useCallback((column: BoardColumn) => {
    setColumns(prev => [...prev, column]);
    toast.success('Nova coluna adicionada!');
  }, [setColumns]);

  const handleAddGroup = useCallback((group: BoardGroup) => {
    setGroups(prev => [...prev, group]);
    toast.success('Novo grupo criado!');
  }, [setGroups]);

  // Quick Action Handlers
  const handleDuplicateItem = useCallback((itemId: string, options: {
    name: string;
    includeData: boolean;
    includeSubitems: boolean;
  }) => {
    const item = items.find(i => i.id === itemId);
    if (!item) return;
    
    const newItem: BoardItem = {
      id: `item_${Date.now()}`,
      groupId: item.groupId,
      name: options.name,
      position: item.position + 1,
      expanded: false,
      selected: false,
      archived: false,
      data: options.includeData ? { ...item.data } : {
        status: 'not-started',
        person: '',
        date: '',
        priority: 'Média',
        progress: 0
      },
      subitems: options.includeSubitems ? item.subitems.map(sub => ({
        ...sub,
        id: `sub_${Date.now()}_${Math.random()}`,
        parentId: `item_${Date.now()}`
      })) : [],
      comments: [],
      attachments: [],
      updates: []
    };
    
    setItems(prev => [...prev, newItem]);
    toast.success('Item duplicado com sucesso!');
  }, [items, setItems]);

  const handleArchiveItem = useCallback((itemId: string) => {
    setItems(prev => prev.map(item => 
      item.id === itemId ? { ...item, archived: !item.archived } : item
    ));
    
    const item = items.find(i => i.id === itemId);
    toast.success(`Item ${item?.archived ? 'desarquivado' : 'arquivado'} com sucesso!`);
  }, [items, setItems]);

  const handleAddItemBelow = useCallback((itemId: string) => {
    const item = items.find(i => i.id === itemId);
    if (!item) return;
    
    const newItem = createNewItem(item.groupId, item.position + 1);
    setItems(prev => [...prev, newItem]);
    toast.success('Nova tarefa criada abaixo!');
  }, [items, setItems]);

  const handleAddSubitem = useCallback((itemId: string) => {
    const item = items.find(i => i.id === itemId);
    if (!item) return;
    
    const newSubitem = createNewSubitem(itemId, item.subitems.length);
    setItems(prev => prev.map(i => 
      i.id === itemId 
        ? { ...i, subitems: [...i.subitems, newSubitem], expanded: true }
        : i
    ));
    
    toast.success('Subitem adicionado!');
  }, [items, setItems]);

  const handleConvertToSubitem = useCallback((itemId: string, parentId: string) => {
    const item = items.find(i => i.id === itemId);
    const parentItem = items.find(i => i.id === parentId);
    
    if (!item || !parentItem) return;
    
    const newSubitem: BoardSubitem = {
      id: item.id,
      parentId: parentId,
      name: item.name,
      position: parentItem.subitems.length,
      data: item.data,
      selected: false
    };
    
    setItems(prev => prev
      .filter(i => i.id !== itemId)
      .map(i => 
        i.id === parentId 
          ? { ...i, subitems: [...i.subitems, newSubitem], expanded: true }
          : i
      )
    );
    
    setSelectedItems(prev => prev.filter(id => id !== itemId));
    toast.success('Item convertido para subitem!');
  }, [items, setItems, setSelectedItems]);

  const handleDeselectAll = useCallback(() => {
    setSelectedItems([]);
    setSelectedSubitems([]);
    setItems(prev => prev.map(item => ({ 
      ...item, 
      selected: false,
      subitems: item.subitems.map(subitem => ({ ...subitem, selected: false }))
    })));
  }, [setSelectedItems, setSelectedSubitems, setItems]);

  return {
    handleMoveColumn,
    handleUpdateColumn,
    handleDeleteColumn,
    handleMoveItem,
    handleMoveSubitem,
    handleMoveItemsToGroup,
    handleUpdateItem,
    handleUpdateSubitem,
    handleDeleteItem,
    handleDeleteSubitem,
    handleToggleExpanded,
    handleToggleSelected,
    handleToggleSubitemSelected,
    handleUpdateGroup,
    handleDeleteGroup,
    handleToggleCollapse,
    handleAddItem,
    handleAddColumn,
    handleAddGroup,
    handleDuplicateItem,
    handleArchiveItem,
    handleAddItemBelow,
    handleAddSubitem,
    handleConvertToSubitem,
    handleDeselectAll
  };
};