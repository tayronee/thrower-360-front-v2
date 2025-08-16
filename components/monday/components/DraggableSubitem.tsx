import React, { useRef, useState } from 'react';
import { useDrag, useDrop } from 'react-dnd';
import { TableRow, TableCell } from '../../ui/table';
import { Input } from '../../ui/input';
import { Button } from '../../ui/button';
import { Badge } from '../../ui/badge';
import { Checkbox } from '../../ui/checkbox';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from '../../ui/dropdown-menu';
import { Avatar, AvatarFallback } from '../../ui/avatar';
import { GripVertical, MoreHorizontal, Edit, Copy, Trash2, CornerDownRight } from 'lucide-react';
import { ItemTypes } from '../utils';
import { DropZoneIndicator, DragPreview } from '../helpers';
import type { BoardSubitem, BoardColumn, BoardItem, UserPermissions } from '../types';

interface DraggableSubitemProps {
  subitem: BoardSubitem;
  index: number;
  columns: BoardColumn[];
  parentItem: BoardItem;
  onMoveSubitem: (subitemId: string, fromParentId: string, toParentId: string, newIndex: number) => void;
  onUpdateSubitem: (subitemId: string, updates: any) => void;
  onDeleteSubitem: (subitemId: string) => void;
  onToggleSelected: (subitemId: string) => void;
  selectedSubitems: string[];
  permissions: UserPermissions;
}

export const DraggableSubitem: React.FC<DraggableSubitemProps> = ({ 
  subitem, 
  index, 
  columns, 
  parentItem,
  onMoveSubitem, 
  onUpdateSubitem, 
  onDeleteSubitem, 
  onToggleSelected,
  selectedSubitems,
  permissions
}) => {
  const ref = useRef(null);
  const [dragPreviewInfo, setDragPreviewInfo] = useState(null);
  
  const [{ isDragging }, drag] = useDrag({
    type: ItemTypes.SUBITEM,
    item: () => {
      // If this subitem is selected, drag all selected subitems
      const subitemsToDrag = selectedSubitems.length > 0 && subitem.selected 
        ? selectedSubitems 
        : [subitem.id];
      
      const dragInfo = {
        ids: subitemsToDrag,
        index, 
        parentId: subitem.parentId,
        type: 'multiple-subitems',
        itemName: subitem.name,
        itemCount: subitemsToDrag.length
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
    accept: ItemTypes.SUBITEM,
    drop: (draggedItem) => {
      if (draggedItem.ids.includes(subitem.id)) return;
      
      // Move all dragged subitems
      draggedItem.ids.forEach((draggedId, idx) => {
        onMoveSubitem(draggedId, draggedItem.parentId, subitem.parentId, index + idx);
      });
    },
    collect: (monitor) => ({
      isOver: monitor.isOver({ shallow: true }),
      canDrop: monitor.canDrop(),
    }),
  });

  drag(drop(ref));

  const renderCellContent = (column: BoardColumn, value: any) => {
    switch (column.type) {
      case 'status':
        const statusOption = column.config.options?.find(opt => opt.id === value);
        return statusOption ? (
          <Badge style={{ backgroundColor: statusOption.color, color: 'white' }} className="text-xs">
            {statusOption.label}
          </Badge>
        ) : null;
      
      case 'person':
        return value ? (
          <div className="flex items-center gap-2">
            <Avatar className="h-5 w-5">
              <AvatarFallback className="text-xs">{value.split(' ').map(n => n[0]).join('')}</AvatarFallback>
            </Avatar>
            <span className="text-xs">{value}</span>
          </div>
        ) : null;
      
      case 'date':
        return value ? (
          <span className="text-xs">{new Date(value).toLocaleDateString('pt-BR')}</span>
        ) : null;
      
      case 'number':
        if (column.config.format === 'percentage') {
          return value !== undefined ? (
            <div className="flex items-center gap-1">
              <div className="flex-1 bg-muted rounded-full h-1.5 min-w-12">
                <div 
                  className="bg-primary h-1.5 rounded-full transition-all"
                  style={{ width: `${Math.min(value, 100)}%` }}
                />
              </div>
              <span className="text-xs min-w-8">{value}%</span>
            </div>
          ) : null;
        }
        return <span className="text-xs">{value}</span>;
      
      case 'dropdown':
        return value ? <Badge variant="outline" className="text-xs">{value}</Badge> : null;
      
      default:
        return <span className="text-xs">{value}</span>;
    }
  };

  const isSelected = selectedSubitems.includes(subitem.id);
  const selectedCount = selectedSubitems.length;

  return (
    <>
      <DragPreview 
        isDragging={isDragging} 
        dragType="subitem" 
        itemCount={dragPreviewInfo?.itemCount}
        itemName={dragPreviewInfo?.itemName}
      />
      
      <TableRow
        ref={ref}
        className={`
          ${isDragging ? 'opacity-30 scale-105 rotate-1 z-20 bg-orange-50 border-orange-300 shadow-lg' : ''} 
          ${isSelected ? 'bg-orange-50 border-orange-200 shadow-sm' : 'bg-muted/30 hover:bg-muted/50'} 
          ${permissions.canMoveItems ? 'cursor-move' : 'cursor-default'}
          transition-all duration-200 relative group
          ${selectedCount > 1 && isSelected ? 'shadow-md border-2 border-orange-300' : ''}
          ${isOverDrop && canDrop ? 'bg-orange-100 border-orange-400' : ''}
        `}
      >
        {isOverDrop && canDrop && (
          <DropZoneIndicator isOver={isOverDrop} canDrop={canDrop} type="subitem" position="between" />
        )}
        
        <TableCell className="w-12 pl-16">
          <div className="flex items-center gap-2">
            <Checkbox
              checked={isSelected}
              onCheckedChange={() => onToggleSelected(subitem.id)}
              className="mr-1 scale-75"
            />
            <div className="w-4 h-px bg-muted-foreground/30" />
            <div className="relative">
              <GripVertical 
                className={`h-3 w-3 transition-all ${
                  permissions.canMoveItems 
                    ? `text-muted-foreground group-hover:text-orange-600 cursor-move ${isDragging ? 'text-orange-600 animate-pulse' : ''}` 
                    : 'text-muted-foreground/50 cursor-not-allowed'
                }`} 
              />
              {permissions.canMoveItems && (
                <div className={`absolute -inset-1 bg-orange-500/20 rounded opacity-0 group-hover:opacity-100 transition-opacity ${isDragging ? 'opacity-100' : ''}`} />
              )}
            </div>
          </div>
        </TableCell>
        
        {columns.filter(col => !col.hidden).sort((a, b) => a.position - b.position).map((column) => (
          <TableCell key={column.id} style={{ width: column.width }}>
            {column.id === 'name' ? (
              <div className="flex items-center gap-2">
                <Input
                  value={subitem.name}
                  onChange={(e) => permissions.canEditItems && onUpdateSubitem(subitem.id, { name: e.target.value })}
                  className="border-none p-0 h-auto bg-transparent text-xs"
                  readOnly={!permissions.canEditItems}
                />
                <div className="flex items-center gap-1">
                  {isSelected && selectedCount > 1 && (
                    <Badge variant="secondary" className="h-4 text-xs animate-pulse">
                      +{selectedCount - 1}
                    </Badge>
                  )}
                  <Badge variant="outline" className="h-4 text-xs bg-orange-50 text-orange-700 border-orange-200">
                    <CornerDownRight className="h-2 w-2 mr-1" />
                    Sub
                  </Badge>
                </div>
              </div>
            ) : (
              <div className="cursor-pointer">
                {renderCellContent(column, subitem.data[column.id])}
              </div>
            )}
          </TableCell>
        ))}
        
        <TableCell className="w-12">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="h-5 w-5 p-0 opacity-0 group-hover:opacity-100 transition-opacity">
                <MoreHorizontal className="h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem disabled={!permissions.canEditItems}>
                <Edit className="mr-2 h-3 w-3" />
                Editar Subitem
              </DropdownMenuItem>
              <DropdownMenuItem disabled={!permissions.canEditItems}>
                <Copy className="mr-2 h-3 w-3" />
                Duplicar
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem 
                onClick={() => onDeleteSubitem(subitem.id)} 
                className="text-destructive"
                disabled={!permissions.canEditItems}
              >
                <Trash2 className="mr-2 h-3 w-3" />
                Excluir
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </TableCell>
      </TableRow>
    </>
  );
};