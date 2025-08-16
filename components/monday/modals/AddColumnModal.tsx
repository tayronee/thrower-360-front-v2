import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../../ui/dialog';
import { Button } from '../../ui/button';
import { Label } from '../../ui/label';
import { Input } from '../../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select';
import { Plus, Columns } from 'lucide-react';
import { columnTypes } from '../constants';
import { createNewColumn } from '../utils';
import type { BoardColumn } from '../types';

interface AddColumnModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddColumn: (column: BoardColumn) => void;
  existingColumns: BoardColumn[];
}

export const AddColumnModal: React.FC<AddColumnModalProps> = ({ 
  isOpen, 
  onClose, 
  onAddColumn,
  existingColumns
}) => {
  const [columnName, setColumnName] = useState('');
  const [columnType, setColumnType] = useState('text');

  const handleAdd = () => {
    if (!columnName.trim()) return;
    
    const position = existingColumns.length;
    const newColumn = createNewColumn(columnName, columnType, position);
    
    onAddColumn(newColumn);
    
    setColumnName('');
    setColumnType('text');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Columns className="h-5 w-5" />
            Adicionar Nova Coluna
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div>
            <Label>Nome da Coluna</Label>
            <Input
              value={columnName}
              onChange={(e) => setColumnName(e.target.value)}
              placeholder="Ex: Data de Vencimento, Etiquetas..."
            />
          </div>
          
          <div>
            <Label>Tipo de Coluna</Label>
            <Select value={columnType} onValueChange={setColumnType}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {columnTypes.map((type) => (
                  <SelectItem key={type.id} value={type.id}>
                    <div>
                      <div className="font-medium">{type.name}</div>
                      <div className="text-xs text-muted-foreground">{type.description}</div>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancelar</Button>
          <Button onClick={handleAdd}>
            <Plus className="h-4 w-4 mr-2" />
            Criar Coluna
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};