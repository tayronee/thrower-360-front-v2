import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../../ui/dialog';
import { Button } from '../../ui/button';
import { Label } from '../../ui/label';
import { Input } from '../../ui/input';
import { Textarea } from '../../ui/textarea';
import { FolderPlus, Plus } from 'lucide-react';
import { groupColors } from '../constants';
import type { BoardGroup } from '../types';

interface AddGroupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddGroup: (group: BoardGroup) => void;
}

export const AddGroupModal: React.FC<AddGroupModalProps> = ({ 
  isOpen, 
  onClose, 
  onAddGroup 
}) => {
  const [groupName, setGroupName] = useState('');
  const [groupColor, setGroupColor] = useState(groupColors[0].value);
  const [groupDescription, setGroupDescription] = useState('');

  const handleAdd = () => {
    if (!groupName.trim()) return;
    
    onAddGroup({
      id: `group_${Date.now()}`,
      name: groupName,
      color: groupColor,
      description: groupDescription,
      collapsed: false,
      position: 999,
      itemCount: 0
    });
    
    setGroupName('');
    setGroupColor(groupColors[0].value);
    setGroupDescription('');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FolderPlus className="h-5 w-5" />
            Adicionar Novo Grupo
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div>
            <Label>Nome do Grupo</Label>
            <Input
              value={groupName}
              onChange={(e) => setGroupName(e.target.value)}
              placeholder="Ex: Sprint 2, Backlog, Prioridade Alta..."
            />
          </div>
          
          <div>
            <Label>Cor do Grupo</Label>
            <div className="grid grid-cols-5 gap-2 mt-2">
              {groupColors.map((color) => (
                <div
                  key={color.value}
                  className={`w-10 h-10 rounded-lg cursor-pointer border-2 transition-all ${
                    groupColor === color.value ? 'border-foreground scale-110' : 'border-transparent'
                  }`}
                  style={{ backgroundColor: color.value }}
                  onClick={() => setGroupColor(color.value)}
                  title={color.name}
                />
              ))}
            </div>
          </div>
          
          <div>
            <Label>Descrição (Opcional)</Label>
            <Textarea
              value={groupDescription}
              onChange={(e) => setGroupDescription(e.target.value)}
              placeholder="Descreva o propósito deste grupo..."
              rows={3}
            />
          </div>
        </div>
        
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancelar</Button>
          <Button onClick={handleAdd}>
            <Plus className="h-4 w-4 mr-2" />
            Criar Grupo
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};