import React from 'react';
import { Target, ArrowLeftRight, ArrowUpDown, Move, CornerDownRight } from 'lucide-react';
import type { BoardColumn } from './types';

interface DropZoneIndicatorProps {
  isOver: boolean;
  canDrop: boolean;
  position?: 'between' | 'vertical' | 'full';
  type?: 'item' | 'subitem' | 'column' | 'group';
}

// Enhanced Drop Zone Indicator Component
export const DropZoneIndicator: React.FC<DropZoneIndicatorProps> = ({ 
  isOver, 
  canDrop, 
  position = 'between', 
  type = 'item' 
}) => {
  if (!isOver || !canDrop) return null;
  
  const isColumn = type === 'column';
  const isItem = type === 'item';
  const isSubitem = type === 'subitem';
  const isGroup = type === 'group';
  
  return (
    <div className="absolute inset-0 pointer-events-none z-50">
      {/* Primary indicator line */}
      <div 
        className={`absolute ${position === 'between' ? 'h-1 w-full' : position === 'vertical' ? 'h-full w-1' : 'h-full w-full'} ${
          isColumn ? 'bg-blue-600' : 
          isItem ? 'bg-green-500' : 
          isSubitem ? 'bg-orange-500' :
          isGroup ? 'bg-purple-500' : 'bg-orange-500'
        } ${position === 'between' ? '-mt-0.5' : position === 'vertical' ? '-ml-0.5' : ''} rounded-full ${position === 'full' ? 'border-2 border-dashed bg-opacity-20' : ''}`}
        style={{
          boxShadow: `0 0 12px ${
            isColumn ? 'rgba(37, 99, 235, 0.8)' : 
            isItem ? 'rgba(34, 197, 94, 0.8)' : 
            isSubitem ? 'rgba(249, 115, 22, 0.8)' :
            isGroup ? 'rgba(168, 85, 247, 0.8)' : 'rgba(249, 115, 22, 0.8)'
          }`,
          animation: 'pulse 1.5s infinite ease-in-out'
        }}
      />
      
      {/* Glow effect */}
      <div 
        className={`absolute ${position === 'between' ? 'h-6 w-full' : position === 'vertical' ? 'h-full w-6' : 'h-full w-full'} ${
          isColumn ? 'bg-blue-500/20' : 
          isItem ? 'bg-green-500/20' : 
          isSubitem ? 'bg-orange-500/20' :
          isGroup ? 'bg-purple-500/20' : 'bg-orange-500/20'
        } ${position === 'between' ? '-mt-3' : position === 'vertical' ? '-ml-3' : ''} rounded-lg`}
        style={{
          animation: 'pulse 2s infinite ease-in-out'
        }}
      />
      
      {/* Drop zone label */}
      {position === 'full' && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className={`px-4 py-2 rounded-full text-white font-medium text-sm shadow-lg ${
            isColumn ? 'bg-blue-600' : 
            isItem ? 'bg-green-600' : 
            isSubitem ? 'bg-orange-600' :
            isGroup ? 'bg-purple-600' : 'bg-orange-600'
          }`}>
            {isColumn ? 'Reordenar coluna aqui' : 
             isItem ? 'Soltar item aqui' : 
             isSubitem ? 'Soltar subitem aqui' :
             isGroup ? 'Mover para este grupo' : 'Drop aqui'}
          </div>
        </div>
      )}
    </div>
  );
};

interface DragPreviewProps {
  isDragging: boolean;
  dragType: 'item' | 'subitem' | 'column' | 'group';
  itemCount?: number;
  columnName?: string;
  itemName?: string;
  groupName?: string;
}

// Drag Preview Component
export const DragPreview: React.FC<DragPreviewProps> = ({ 
  isDragging, 
  dragType, 
  itemCount = 1, 
  columnName, 
  itemName, 
  groupName 
}) => {
  if (!isDragging) return null;
  
  return (
    <div className="fixed top-4 right-4 z-50 pointer-events-none">
      <div className="bg-white border-2 border-blue-500 rounded-lg shadow-2xl p-3 max-w-xs animate-bounce">
        <div className="flex items-center gap-2">
          {dragType === 'column' ? (
            <>
              <ArrowLeftRight className="h-4 w-4 text-blue-600" />
              <span className="text-sm font-medium">Movendo coluna:</span>
            </>
          ) : dragType === 'group' ? (
            <>
              <Move className="h-4 w-4 text-purple-600" />
              <span className="text-sm font-medium">Movendo grupo:</span>
            </>
          ) : dragType === 'subitem' ? (
            <>
              <CornerDownRight className="h-4 w-4 text-orange-600" />
              <span className="text-sm font-medium">
                Movendo {itemCount > 1 ? `${itemCount} subitens` : 'subitem'}:
              </span>
            </>
          ) : (
            <>
              <ArrowUpDown className="h-4 w-4 text-green-600" />
              <span className="text-sm font-medium">
                Movendo {itemCount > 1 ? `${itemCount} itens` : 'item'}:
              </span>
            </>
          )}
        </div>
        <div className="text-xs text-muted-foreground mt-1 truncate">
          {dragType === 'column' ? columnName : dragType === 'group' ? groupName : itemName}
          {itemCount > 1 && dragType !== 'column' && dragType !== 'group' && ` +${itemCount - 1} outros`}
        </div>
        <div className="text-xs text-blue-600 mt-2 flex items-center gap-1">
          <Target className="h-3 w-3" />
          {dragType === 'subitem' ? 'Entre itens: Ativo' : 'Entre grupos: Ativo'}
        </div>
      </div>
    </div>
  );
};

interface CellContentRendererProps {
  column: BoardColumn;
  value: any;
  size?: 'normal' | 'small';
}

// Cell Content Renderer Component
export const CellContentRenderer: React.FC<CellContentRendererProps> = ({ 
  column, 
  value, 
  size = 'normal' 
}) => {
  const isSmall = size === 'small';
  
  switch (column.type) {
    case 'status':
      const statusOption = column.config.options?.find((opt: any) => opt.id === value);
      return statusOption ? (
        <div 
          className={`inline-flex items-center px-2 py-1 rounded text-white ${isSmall ? 'text-xs' : 'text-sm'}`}
          style={{ backgroundColor: statusOption.color }}
        >
          {statusOption.label}
        </div>
      ) : null;
    
    case 'person':
      return value ? (
        <div className="flex items-center gap-2">
          <div className={`${isSmall ? 'h-5 w-5' : 'h-6 w-6'} rounded-full bg-primary text-primary-foreground flex items-center justify-center ${isSmall ? 'text-xs' : 'text-sm'}`}>
            {value.split(' ').map((n: string) => n[0]).join('')}
          </div>
          <span className={isSmall ? 'text-xs' : 'text-sm'}>{value}</span>
        </div>
      ) : null;
    
    case 'date':
      return value ? (
        <span className={isSmall ? 'text-xs' : 'text-sm'}>
          {new Date(value).toLocaleDateString('pt-BR')}
        </span>
      ) : null;
    
    case 'number':
      if (column.config.format === 'percentage') {
        return value !== undefined ? (
          <div className="flex items-center gap-2">
            <div className={`flex-1 bg-muted rounded-full ${isSmall ? 'h-1.5 min-w-12' : 'h-2 min-w-16'}`}>
              <div 
                className={`bg-primary ${isSmall ? 'h-1.5' : 'h-2'} rounded-full transition-all`}
                style={{ width: `${Math.min(value, 100)}%` }}
              />
            </div>
            <span className={`font-medium ${isSmall ? 'text-xs min-w-8' : 'text-sm min-w-10'}`}>
              {value}%
            </span>
          </div>
        ) : null;
      }
      return <span className={isSmall ? 'text-xs' : 'text-sm'}>{value}</span>;
    
    case 'dropdown':
      return value ? (
        <div className={`inline-flex items-center px-2 py-1 rounded border ${isSmall ? 'text-xs' : 'text-sm'}`}>
          {value}
        </div>
      ) : null;
    
    default:
      return <span className={isSmall ? 'text-xs' : 'text-sm'}>{value}</span>;
  }
};