import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../../ui/dialog';
import { Button } from '../../ui/button';
import { Label } from '../../ui/label';
import { Input } from '../../ui/input';
import { Checkbox } from '../../ui/checkbox';
import { Copy, FileText } from 'lucide-react';
import type { BoardItem } from '../types';

interface DuplicateModalProps {
  item: BoardItem | null;
  isOpen: boolean;
  onClose: () => void;
  onDuplicateItem: (itemId: string, options: {
    name: string;
    includeData: boolean;
    includeSubitems: boolean;
  }) => void;
}

export const DuplicateModal: React.FC<DuplicateModalProps> = ({ 
  item, 
  isOpen, 
  onClose, 
  onDuplicateItem
}) => {
  const [newName, setNewName] = useState('');
  const [includeData, setIncludeData] = useState(true);
  const [includeSubitems, setIncludeSubitems] = useState(true);

  if (!item) return null;

  const handleDuplicate = () => {
    if (!newName.trim()) return;
    
    onDuplicateItem(item.id, {
      name: newName,
      includeData,
      includeSubitems
    });
    
    setNewName('');
    setIncludeData(true);
    setIncludeSubitems(true);
    onClose();
  };

  // Set default name when modal opens
  React.useEffect(() => {
    if (isOpen && item) {
      setNewName(`${item.name} (Cópia)`);
    }
  }, [isOpen, item]);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Copy className="h-5 w-5" />
            Duplicar Item
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div>
            <Label>Item original:</Label>
            <div className="p-3 border rounded bg-muted/30">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                <span className="font-medium">{item.name}</span>
              </div>
              <div className="text-xs text-muted-foreground mt-1">
                {item.subitems.length} subitens • Status: {item.data?.status || 'Sem status'}
              </div>
            </div>
          </div>
          
          <div>
            <Label>Nome da cópia:</Label>
            <Input
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Nome do novo item..."
            />
          </div>
          
          <div className="space-y-3">
            <Label>O que duplicar:</Label>
            
            <div className="flex items-center space-x-2">
              <Checkbox
                id="includeData"
                checked={includeData}
                onCheckedChange={setIncludeData}
              />
              <Label htmlFor="includeData" className="text-sm cursor-pointer">
                Incluir dados das colunas (status, responsável, datas, etc.)
              </Label>
            </div>
            
            {item.subitems.length > 0 && (
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="includeSubitems"
                  checked={includeSubitems}
                  onCheckedChange={setIncludeSubitems}
                />
                <Label htmlFor="includeSubitems" className="text-sm cursor-pointer">
                  Incluir {item.subitems.length} subitem{item.subitems.length !== 1 ? 's' : ''}
                </Label>
              </div>
            )}
          </div>
        </div>
        
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancelar</Button>
          <Button onClick={handleDuplicate} disabled={!newName.trim()}>
            <Copy className="h-4 w-4 mr-2" />
            Duplicar Item
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};