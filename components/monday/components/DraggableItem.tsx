import React, { useRef, useState } from 'react';
import { useDrag, useDrop } from 'react-dnd';
import { TableRow, TableCell } from '../../ui/table';
import { Input } from '../../ui/input';
import { Button } from '../../ui/button';
import { Badge } from '../../ui/badge';
import { Checkbox } from '../../ui/checkbox';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger } from '../../ui/dropdown-menu';
import { 
  GripVertical, ChevronDown, ChevronRight, MoreHorizontal, MessageSquare, 
  Paperclip, Eye, ExternalLink, LinkIcon, ArrowRightLeft, Copy, ArrowDownToLine, 
  Plus, GitBranch, Minimize, Maximize, Zap, FileText, Calendar, 
  Archive, Trash2, Edit
} from 'lucide-react';
import { ItemTypes } from '../utils';
import { DropZoneIndicator, DragPreview, CellContentRenderer } from '../helpers';
import { TaskDetailsModal, MoveToModal, DuplicateModal, ConvertToSubitemModal } from '../modals';
import { toast } from "sonner";
import type { BoardItem, BoardColumn, BoardGroup, UserPermissions, QuickActionHandlers } from '../types';

interface DraggableItemProps {
  item: BoardItem;
  index: number;
  columns: BoardColumn[];
  groups: BoardGroup[];
  items: BoardItem[];
  selectedItems: string[];
  permissions: UserPermissions;
  onMoveItem: (itemId: string, fromGroupId: string, toGroupId: string, newIndex: number) => void;
  onUpdateItem: (itemId: string, updates: any) => void;
  onDeleteItem: (itemId: string) => void;
  onToggleExpanded: (itemId: string) => void;
  onToggleSelected: (itemId: string) => void;
  quickActions: QuickActionHandlers;
}

export const DraggableItem: React.FC<DraggableItemProps> = ({ 
  item,
  index,
  columns,
  groups,
  items,
  selectedItems,
  permissions,
  onMoveItem,
  onUpdateItem,
  onDeleteItem,
  onToggleExpanded,
  onToggleSelected,
  quickActions
}) => {
  const ref = useRef(null);
  const [dragPreviewInfo, setDragPreviewInfo] = useState(null);
  const [taskDetailsOpen, setTaskDetailsOpen] = useState(false);
  const [moveToOpen, setMoveToOpen] = useState(false);
  const [duplicateOpen, setDuplicateOpen] = useState(false);
  const [convertOpen, setConvertOpen] = useState(false);
  
  const [{ isDragging }, drag] = useDrag({
    type: ItemTypes.ITEM,
    item: () => {
      const itemsToDrag = selectedItems.length > 0 && item.selected 
        ? selectedItems 
        : [item.id];
      
      const dragInfo = {
        ids: itemsToDrag,
        index, 
        groupId: item.groupId,
        type: 'multiple',
        itemName: item.name,
        itemCount: itemsToDrag.length
      };
      
      setDragPreviewInfo(dragInfo);
      return dragInfo;
    },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
    canDrag: () => permissions.canMoveItems,
    end: () => setDragPreviewInfo(null)
  });

  const [{ isOver: isOverDrop, canDrop }, drop] = useDrop({
    accept: [ItemTypes.ITEM, ItemTypes.SUBITEM],
    drop: (draggedItem) => {
      if (draggedItem.type === 'multiple-subitems') {
        // Handle subitems being dropped on this item - would need onMoveSubitem
        console.log('Subitem dropped on item:', draggedItem);
      } else if (draggedItem.ids && !draggedItem.ids.includes(item.id)) {
        draggedItem.ids.forEach((draggedId, idx) => {
          onMoveItem(draggedId, draggedItem.groupId, item.groupId, index + idx);
        });
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver({ shallow: true }),
      canDrop: monitor.canDrop(),
    }),
  });

  drag(drop(ref));

  const copyItemLink = () => {
    const itemUrl = `${window.location.origin}/item/${item.id}`;
    navigator.clipboard.writeText(itemUrl).then(() => {
      toast.success('Link da tarefa copiado!');
    }).catch(() => {
      toast.error('Erro ao copiar link');
    });
  };

  const openInNewTab = () => {
    const itemUrl = `${window.location.origin}/item/${item.id}`;
    window.open(itemUrl, '_blank');
  };

  const isSelected = selectedItems.includes(item.id);
  const selectedCount = selectedItems.length;

  return (
    <>
      <DragPreview 
        isDragging={isDragging} 
        dragType="item" 
        itemCount={dragPreviewInfo?.itemCount}
        itemName={dragPreviewInfo?.itemName}
      />
      
      <TableRow
        ref={ref}
        className={`
          ${isDragging ? 'opacity-30 scale-105 rotate-1 z-20 bg-blue-50 border-blue-300 shadow-lg' : ''} 
          ${isSelected ? 'bg-blue-50 border-blue-200 shadow-sm' : 'hover:bg-muted/50'} 
          ${permissions.canMoveItems ? 'cursor-move' : 'cursor-default'}
          transition-all duration-200 relative group
          ${selectedCount > 1 && isSelected ? 'shadow-md border-2 border-blue-300' : ''}
          ${isOverDrop && canDrop ? 'bg-green-50 border-green-300' : ''}
          ${item.archived ? 'opacity-60' : ''}
        `}
      >
        {isOverDrop && canDrop && (
          <DropZoneIndicator isOver={isOverDrop} canDrop={canDrop} type="item" position="between" />
        )}
        
        <TableCell className="w-12">
          <div className="flex items-center gap-2">
            <Checkbox
              checked={isSelected}
              onCheckedChange={() => onToggleSelected(item.id)}
              className="mr-1"
            />
            <div className="relative">
              <GripVertical 
                className={`h-4 w-4 transition-all ${
                  permissions.canMoveItems 
                    ? `text-muted-foreground group-hover:text-green-600 cursor-move ${isDragging ? 'text-green-600 animate-pulse' : ''}` 
                    : 'text-muted-foreground/50 cursor-not-allowed'
                }`} 
              />
              {permissions.canMoveItems && (
                <div className={`absolute -inset-1 bg-green-500/20 rounded opacity-0 group-hover:opacity-100 transition-opacity ${isDragging ? 'opacity-100' : ''}`} />
              )}
            </div>
            {item.subitems.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onToggleExpanded(item.id)}
                className="h-6 w-6 p-0"
              >
                {item.expanded ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
              </Button>
            )}
          </div>
        </TableCell>
        
        {columns.filter(col => !col.hidden).sort((a, b) => a.position - b.position).map((column) => (
          <TableCell key={column.id} style={{ width: column.width }}>
            {column.id === 'name' ? (
              <div className="flex items-center gap-2">
                <Input
                  value={item.name}
                  onChange={(e) => permissions.canEditItems && onUpdateItem(item.id, { name: e.target.value })}
                  className="border-none p-0 h-auto bg-transparent text-sm"
                  readOnly={!permissions.canEditItems}
                />
                <div className="flex items-center gap-1">
                  {item.archived && (
                    <Badge variant="outline" className="h-5 text-xs text-orange-600 border-orange-200">
                      <Archive className="h-3 w-3 mr-1" />
                      Arquivado
                    </Badge>
                  )}
                  {isSelected && selectedCount > 1 && (
                    <Badge variant="secondary" className="h-5 text-xs animate-pulse">
                      +{selectedCount - 1}
                    </Badge>
                  )}
                  {item.comments.length > 0 && (
                    <Badge variant="outline" className="h-5 text-xs">
                      <MessageSquare className="h-3 w-3 mr-1" />
                      {item.comments.length}
                    </Badge>
                  )}
                  {item.attachments.length > 0 && (
                    <Badge variant="outline" className="h-5 text-xs">
                      <Paperclip className="h-3 w-3 mr-1" />
                      {item.attachments.length}
                    </Badge>
                  )}
                  {item.subitems.length > 0 && (
                    <Badge variant="secondary" className="h-5 text-xs">
                      {item.subitems.length} subitens
                    </Badge>
                  )}
                </div>
              </div>
            ) : (
              <div className="cursor-pointer">
                <CellContentRenderer column={column} value={item.data[column.id]} />
              </div>
            )}
          </TableCell>
        ))}
        
        <TableCell className="w-12">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              {/* Primary Actions */}
              <DropdownMenuItem onClick={() => setTaskDetailsOpen(true)}>
                <Eye className="mr-2 h-4 w-4" />
                Abrir Tarefa
              </DropdownMenuItem>
              <DropdownMenuItem onClick={openInNewTab}>
                <ExternalLink className="mr-2 h-4 w-4" />
                Abrir em Nova Aba
              </DropdownMenuItem>
              <DropdownMenuItem onClick={copyItemLink}>
                <LinkIcon className="mr-2 h-4 w-4" />
                Copiar Link da Tarefa
              </DropdownMenuItem>
              
              <DropdownMenuSeparator />
              
              {/* Organization Actions */}
              <DropdownMenuItem 
                onClick={() => setMoveToOpen(true)}
                disabled={!permissions.canMoveItems}
              >
                <ArrowRightLeft className="mr-2 h-4 w-4" />
                Mover Para
              </DropdownMenuItem>
              <DropdownMenuItem 
                onClick={() => setDuplicateOpen(true)}
                disabled={!permissions.canEditItems}
              >
                <Copy className="mr-2 h-4 w-4" />
                Duplicar
              </DropdownMenuItem>
              <DropdownMenuItem 
                onClick={() => quickActions.onAddItemBelow(item.id)}
                disabled={!permissions.canEditItems}
              >
                <ArrowDownToLine className="mr-2 h-4 w-4" />
                Criar Nova Tarefa Abaixo
              </DropdownMenuItem>
              
              <DropdownMenuSeparator />
              
              {/* Hierarchy Actions */}
              <DropdownMenuItem 
                onClick={() => quickActions.onAddSubitem(item.id)}
                disabled={!permissions.canEditItems}
              >
                <Plus className="mr-2 h-4 w-4" />
                Adicionar Subitem
              </DropdownMenuItem>
              <DropdownMenuItem 
                onClick={() => setConvertOpen(true)}
                disabled={!permissions.canEditItems}
              >
                <GitBranch className="mr-2 h-4 w-4" />
                Converter para Subitem
              </DropdownMenuItem>
              
              {/* Visibility Actions */}
              {item.subitems.length > 0 && (
                <>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => onToggleExpanded(item.id)}>
                    {item.expanded ? (
                      <>
                        <Minimize className="mr-2 h-4 w-4" />
                        Recolher Subitens
                      </>
                    ) : (
                      <>
                        <Maximize className="mr-2 h-4 w-4" />
                        Expandir Subitens
                      </>
                    )}
                  </DropdownMenuItem>
                </>
              )}
              
              <DropdownMenuSeparator />
              
              {/* Integration Actions */}
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>
                  <Zap className="mr-2 h-4 w-4" />
                  Apps
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  <DropdownMenuItem>
                    <FileText className="mr-2 h-4 w-4" />
                    Exportar para PDF
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Calendar className="mr-2 h-4 w-4" />
                    Criar Evento no Calendário
                  </DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
              
              <DropdownMenuSeparator />
              
              {/* Management Actions */}
              <DropdownMenuItem 
                onClick={() => quickActions.onArchiveItem(item.id)}
                disabled={!permissions.canEditItems}
              >
                <Archive className="mr-2 h-4 w-4" />
                {item.archived ? 'Desarquivar' : 'Arquivar'}
              </DropdownMenuItem>
              <DropdownMenuItem 
                onClick={() => onDeleteItem(item.id)} 
                className="text-destructive"
                disabled={!permissions.canEditItems}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Excluir
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </TableCell>
      </TableRow>

      {/* Modals */}
      <TaskDetailsModal
        item={item}
        isOpen={taskDetailsOpen}
        onClose={() => setTaskDetailsOpen(false)}
        groups={groups}
        columns={columns}
        onUpdateItem={onUpdateItem}
      />
      
      <MoveToModal
        item={item}
        isOpen={moveToOpen}
        onClose={() => setMoveToOpen(false)}
        groups={groups}
        onMoveItem={onMoveItem}
      />
      
      <DuplicateModal
        item={item}
        isOpen={duplicateOpen}
        onClose={() => setDuplicateOpen(false)}
        onDuplicateItem={quickActions.onDuplicateItem}
      />
      
      <ConvertToSubitemModal
        item={item}
        isOpen={convertOpen}
        onClose={() => setConvertOpen(false)}
        items={items}
        onConvertToSubitem={quickActions.onConvertToSubitem}
      />
    </>
  );
};