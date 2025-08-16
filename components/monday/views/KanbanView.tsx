import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Badge } from '../../ui/badge';
import { Button } from '../../ui/button';
import { Avatar, AvatarFallback } from '../../ui/avatar';
import { Plus, CalendarDays } from 'lucide-react';
import type { BoardItem, BoardGroup, BoardColumn } from '../types';

interface KanbanViewProps {
  items: BoardItem[];
  groups: BoardGroup[];
  columns: BoardColumn[];
  onUpdateItem: (itemId: string, updates: any) => void;
  onMoveItem: (itemId: string, fromGroupId: string, toGroupId: string, newIndex: number) => void;
}

export const KanbanView: React.FC<KanbanViewProps> = ({ 
  items, 
  groups, 
  columns, 
  onUpdateItem, 
  onMoveItem 
}) => {
  const statusColumn = columns.find(col => col.type === 'status');
  if (!statusColumn) return <div>Configure uma coluna de Status para usar a visualização Kanban</div>;

  const statusOptions = statusColumn.config.options || [];

  return (
    <div className="flex gap-6 overflow-x-auto pb-4">
      {statusOptions.map((status) => {
        const statusItems = items.filter(item => item.data.status === status.id);
        
        return (
          <div key={status.id} className="min-w-80 flex-shrink-0">
            <Card>
              <CardHeader className="pb-3" style={{ borderTopColor: status.color, borderTopWidth: '3px' }}>
                <CardTitle className="flex items-center justify-between">
                  <span className="text-sm">{status.label}</span>
                  <Badge variant="outline">{statusItems.length}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 max-h-96 overflow-y-auto">
                {statusItems.map((item) => {
                  const itemGroup = groups.find(g => g.id === item.groupId);
                  return (
                    <Card key={item.id} className="cursor-move hover:shadow-md transition-shadow">
                      <CardContent className="p-3">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <div 
                              className="w-2 h-2 rounded-full flex-shrink-0"
                              style={{ backgroundColor: itemGroup?.color }}
                            />
                            <div className="font-medium text-sm">{item.name}</div>
                          </div>
                          {item.data.person && (
                            <div className="flex items-center gap-2 text-xs">
                              <Avatar className="h-5 w-5">
                                <AvatarFallback>{item.data.person.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                              </Avatar>
                              <span>{item.data.person}</span>
                            </div>
                          )}
                          {item.data.date && (
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <CalendarDays className="h-3 w-3" />
                              <span>{new Date(item.data.date).toLocaleDateString('pt-BR')}</span>
                            </div>
                          )}
                          {item.data.progress !== undefined && (
                            <div className="w-full bg-muted rounded-full h-1.5">
                              <div 
                                className="bg-primary h-1.5 rounded-full transition-all"
                                style={{ width: `${item.data.progress}%` }}
                              />
                            </div>
                          )}
                          {itemGroup && (
                            <Badge variant="outline" className="text-xs">
                              {itemGroup.name}
                            </Badge>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
                <Button variant="ghost" className="w-full text-xs" onClick={() => {}}>
                  <Plus className="h-3 w-3 mr-1" />
                  Adicionar Item
                </Button>
              </CardContent>
            </Card>
          </div>
        );
      })}
    </div>
  );
};