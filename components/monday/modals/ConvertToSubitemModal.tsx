import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../../ui/dialog';
import { Button } from '../../ui/button';
import { Label } from '../../ui/label';
import { Card, CardContent } from '../../ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select';
import { GitBranch, AlertTriangle } from 'lucide-react';
import type { BoardItem } from '../types';

interface ConvertToSubitemModalProps {
  item: BoardItem | null;
  isOpen: boolean;
  onClose: () => void;
  items: BoardItem[];
  onConvertToSubitem: (itemId: string, parentId: string) => void;
}

export const ConvertToSubitemModal: React.FC<ConvertToSubitemModalProps> = ({ 
  item, 
  isOpen, 
  onClose, 
  items,
  onConvertToSubitem
}) => {
  const [selectedParentId, setSelectedParentId] = useState<string>('');

  if (!item) return null;

  const handleConvert = () => {
    if (!selectedParentId) return;
    
    onConvertToSubitem(item.id, selectedParentId);
    onClose();
  };

  // Get potential parent items (exclude current item and its subitems)
  const potentialParents = items.filter(i => 
    i.id !== item.id && 
    !item.subitems.some(sub => sub.id === i.id)
  );

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <GitBranch className="h-5 w-5" />
            Converter para Subitem
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div>
            <Label>Item a ser convertido:</Label>
            <Card>
              <CardContent className="p-3">
                <div className="font-medium">{item.name}</div>
                <div className="text-xs text-muted-foreground">
                  Status: {item.data?.status || 'Sem status'}
                </div>
              </CardContent>
            </Card>
          </div>
          
          {item.subitems.length > 0 && (
            <div className="p-3 border rounded bg-orange-50 border-orange-200">
              <div className="flex items-center gap-2 text-orange-700">
                <AlertTriangle className="h-4 w-4" />
                <span className="font-medium">Atenção</span>
              </div>
              <p className="text-sm text-orange-600 mt-1">
                Este item possui {item.subitems.length} subitem{item.subitems.length !== 1 ? 's' : ''}. 
                Eles serão perdidos ao converter para subitem.
              </p>
            </div>
          )}
          
          <div>
            <Label>Selecione o item pai:</Label>
            <Select value={selectedParentId} onValueChange={setSelectedParentId}>
              <SelectTrigger>
                <SelectValue placeholder="Escolha um item para ser o pai..." />
              </SelectTrigger>
              <SelectContent>
                {potentialParents.map((parentItem) => (
                  <SelectItem key={parentItem.id} value={parentItem.id}>
                    <div>
                      <div className="font-medium">{parentItem.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {parentItem.subitems.length} subiten{parentItem.subitems.length !== 1 ? 's' : ''}
                      </div>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        
        {potentialParents.length === 0 && (
          <div className="text-center py-8">
            <GitBranch className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground">Não há itens disponíveis para serem pais</p>
          </div>
        )}
        
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancelar</Button>
          <Button 
            onClick={handleConvert} 
            disabled={!selectedParentId}
            variant={item.subitems.length > 0 ? "destructive" : "default"}
          >
            <GitBranch className="h-4 w-4 mr-2" />
            Converter para Subitem
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};