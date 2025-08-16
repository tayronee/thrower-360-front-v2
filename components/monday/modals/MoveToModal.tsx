import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../../ui/dialog';
import { Button } from '../../ui/button';
import { Label } from '../../ui/label';
import { Card, CardContent } from '../../ui/card';
import { ArrowRightLeft, FolderOpen } from 'lucide-react';
import type { BoardItem, BoardGroup } from '../types';

interface MoveToModalProps {
  item: BoardItem | null;
  isOpen: boolean;
  onClose: () => void;
  groups: BoardGroup[];
  onMoveItem: (itemId: string, fromGroupId: string, toGroupId: string, newIndex: number) => void;
}

export const MoveToModal: React.FC<MoveToModalProps> = ({ 
  item, 
  isOpen, 
  onClose, 
  groups,
  onMoveItem
}) => {
  const [selectedGroupId, setSelectedGroupId] = useState<string>('');

  if (!item) return null;

  const handleMove = () => {
    if (!selectedGroupId) return;
    
    onMoveItem(item.id, item.groupId, selectedGroupId, 0);
    onClose();
  };

  const availableGroups = groups.filter(g => g.id !== item.groupId);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ArrowRightLeft className="h-5 w-5" />
            Mover Item
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div>
            <Label>Item a ser movido:</Label>
            <div className="p-3 border rounded bg-muted/30">
              <div className="font-medium">{item.name}</div>
              <div className="text-sm text-muted-foreground">
                Grupo atual: {groups.find(g => g.id === item.groupId)?.name}
              </div>
            </div>
          </div>
          
          <div>
            <Label>Escolha o grupo de destino:</Label>
            <div className="space-y-2 mt-2 max-h-60 overflow-y-auto">
              {availableGroups.map((group) => (
                <Card 
                  key={group.id} 
                  className={`cursor-pointer transition-all ${
                    selectedGroupId === group.id ? 'ring-2 ring-primary' : 'hover:bg-muted/50'
                  }`}
                  onClick={() => setSelectedGroupId(group.id)}
                >
                  <CardContent className="p-3">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: group.color }}
                      />
                      <div>
                        <div className="font-medium">{group.name}</div>
                        {group.description && (
                          <div className="text-xs text-muted-foreground">
                            {group.description}
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
        
        {availableGroups.length === 0 && (
          <div className="text-center py-8">
            <FolderOpen className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground">Não há outros grupos disponíveis</p>
          </div>
        )}
        
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancelar</Button>
          <Button onClick={handleMove} disabled={!selectedGroupId}>
            <ArrowRightLeft className="h-4 w-4 mr-2" />
            Mover Item
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};