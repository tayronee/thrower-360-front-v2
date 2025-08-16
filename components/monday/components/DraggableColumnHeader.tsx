import React, { useRef, useState } from "react";
import { useDrag, useDrop } from "react-dnd";
import { TableHead } from "../../ui/table";
import { Button } from "../../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "../../ui/dropdown-menu";
import {
  GripVertical,
  ChevronDown,
  ArrowLeftRight,
  Edit,
  Settings,
  Copy,
  EyeOff,
  Trash2,
} from "lucide-react";
import { ItemTypes } from "../utils";
import { DropZoneIndicator, DragPreview } from "../helpers";
import type { BoardColumn, UserPermissions } from "../types";

interface DraggableColumnHeaderProps {
  column: BoardColumn;
  index: number;
  onMoveColumn: (columnId: string, newPosition: number) => void;
  onUpdateColumn: (
    columnId: string,
    updates: Partial<BoardColumn>,
  ) => void;
  onDeleteColumn: (columnId: string) => void;
  permissions: UserPermissions;
}

export const DraggableColumnHeader: React.FC<
  DraggableColumnHeaderProps
> = ({
  column,
  index,
  onMoveColumn,
  onUpdateColumn,
  onDeleteColumn,
  permissions,
}) => {
  const ref = useRef<HTMLTableCellElement>(null);
  const [dragPreviewInfo, setDragPreviewInfo] = useState<{
    id: string;
    index: number;
    position: number;
    columnName: string;
  } | null>(null);

  const [{ isDragging }, drag] = useDrag({
    type: ItemTypes.COLUMN,
    item: () => {
      const dragInfo = {
        id: column.id,
        index,
        position: column.position,
        columnName: column.name,
      };
      setDragPreviewInfo(dragInfo);
      return dragInfo;
    },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
    canDrag: () => permissions.canMoveColumns,
    end: () => setDragPreviewInfo(null),
  });

  const [{ isOver: isOverDrop, canDrop }, drop] = useDrop({
    accept: ItemTypes.COLUMN,
    drop: (draggedItem: { id: string; position: number }) => {
      if (draggedItem.id === column.id) return;
      onMoveColumn(draggedItem.id, column.position);
    },
    collect: (monitor) => ({
      isOver: monitor.isOver({ shallow: true }),
      canDrop: monitor.canDrop(),
    }),
  });

  drag(drop(ref));

  return (
    <>
      <DragPreview
        isDragging={isDragging}
        dragType="column"
        columnName={dragPreviewInfo?.columnName}
      />

      <TableHead
        ref={ref}
        style={{ width: column.width }}
        className={`
          ${isDragging ? "opacity-40 bg-blue-100 scale-105 z-20 shadow-lg rotate-1" : ""} 
          ${permissions.canMoveColumns ? "cursor-move" : "cursor-default"}
          border-r relative group transition-all duration-200
          ${isOverDrop && canDrop ? "bg-blue-50 border-blue-300" : ""}
        `}
      >
        {isOverDrop && canDrop && (
          <DropZoneIndicator
            isOver={isOverDrop}
            canDrop={canDrop}
            position="vertical"
            type="column"
          />
        )}

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {permissions.canMoveColumns && (
              <div className="relative">
                <GripVertical
                  className={`h-3 w-3 transition-all ${
                    isDragging
                      ? "text-blue-600 animate-pulse"
                      : "text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:text-blue-600"
                  }`}
                />
                <div
                  className={`absolute -inset-1 bg-blue-500/20 rounded opacity-0 group-hover:opacity-100 transition-opacity ${isDragging ? "opacity-100" : ""}`}
                />
              </div>
            )}
            <span
              className={`truncate ${isDragging ? "text-blue-600 font-medium" : ""}`}
            >
              {column.name}
            </span>
            {permissions.canMoveColumns && (
              <ArrowLeftRight
                className={`h-3 w-3 text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity ${isDragging ? "opacity-100 animate-pulse" : ""}`}
              />
            )}
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <ChevronDown className="h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onClick={() => {
                  if (!permissions.canEditItems) return;
                  const newName = prompt(
                    "Nome da coluna:",
                    column.name,
                  );
                  if (newName)
                    onUpdateColumn(column.id, {
                      name: newName,
                    });
                }}
                disabled={!permissions.canEditItems}
              >
                <Edit className="mr-2 h-4 w-4" />
                Renomear Coluna
              </DropdownMenuItem>
              <DropdownMenuItem
                disabled={!permissions.canEditItems}
              >
                <Settings className="mr-2 h-4 w-4" />
                Configurar Coluna
              </DropdownMenuItem>
              <DropdownMenuItem
                disabled={!permissions.canEditItems}
              >
                <Copy className="mr-2 h-4 w-4" />
                Duplicar Coluna
              </DropdownMenuItem>
              <DropdownMenuItem
                disabled={!permissions.canEditItems}
              >
                <EyeOff className="mr-2 h-4 w-4" />
                Ocultar Coluna
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() =>
                  permissions.canEditItems &&
                  onDeleteColumn(column.id)
                }
                className="text-destructive"
                disabled={!permissions.canEditItems}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Excluir Coluna
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </TableHead>
    </>
  );
};