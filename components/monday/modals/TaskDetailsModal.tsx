import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../../ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs';
import { Button } from '../../ui/button';
import { Input } from '../../ui/input';
import { Label } from '../../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select';
import { Badge } from '../../ui/badge';
import { MessageSquare, Paperclip, History, CornerDownRight } from 'lucide-react';
import type { BoardItem, BoardGroup, BoardColumn } from '../types';

interface TaskDetailsModalProps {
  item: BoardItem | null;
  isOpen: boolean;
  onClose: () => void;
  groups?: BoardGroup[];
  columns: BoardColumn[];
  onUpdateItem: (itemId: string, updates: any) => void;
}

export const TaskDetailsModal: React.FC<TaskDetailsModalProps> = ({ 
  item, 
  isOpen, 
  onClose, 
  groups = [], 
  columns, 
  onUpdateItem 
}) => {
  if (!item) return null;
  
  const itemGroup = groups.find(g => g.id === item.groupId);
  
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <div 
              className="w-4 h-4 rounded-full"
              style={{ backgroundColor: itemGroup?.color || '#ccc' }}
            />
            {item.name}
          </DialogTitle>
        </DialogHeader>
        
        <Tabs defaultValue="details" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="details">Detalhes</TabsTrigger>
            <TabsTrigger value="comments">Comentários ({item.comments?.length || 0})</TabsTrigger>
            <TabsTrigger value="files">Arquivos ({item.attachments?.length || 0})</TabsTrigger>
            <TabsTrigger value="history">Histórico ({item.updates?.length || 0})</TabsTrigger>
          </TabsList>
          
          <TabsContent value="details" className="space-y-6 mt-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <Label>Nome da Tarefa</Label>
                  <Input 
                    value={item.name} 
                    onChange={(e) => onUpdateItem(item.id, { name: e.target.value })}
                  />
                </div>
                
                <div>
                  <Label>Grupo</Label>
                  <div className="flex items-center gap-2 p-2 border rounded">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: itemGroup?.color || '#ccc' }}
                    />
                    <span>{itemGroup?.name || 'Sem grupo'}</span>
                  </div>
                </div>
                
                <div>
                  <Label>Status</Label>
                  <Select value={item.data?.status || ''}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {columns.find(c => c.id === 'status')?.config?.options?.map(option => (
                        <SelectItem key={option.id} value={option.id}>
                          <div className="flex items-center gap-2">
                            <div 
                              className="w-3 h-3 rounded-full"
                              style={{ backgroundColor: option.color }}
                            />
                            {option.label}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <Label>Responsável</Label>
                  <Input value={item.data?.person || ''} />
                </div>
                
                <div>
                  <Label>Data de Entrega</Label>
                  <Input type="date" value={item.data?.date || ''} />
                </div>
                
                <div>
                  <Label>Progresso</Label>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 bg-muted rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all"
                        style={{ width: `${item.data?.progress || 0}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium min-w-12">{item.data?.progress || 0}%</span>
                  </div>
                </div>
              </div>
            </div>
            
            {item.subitems && item.subitems.length > 0 && (
              <div>
                <Label>Subitens ({item.subitems.length})</Label>
                <div className="space-y-2 mt-2">
                  {item.subitems.map(subitem => (
                    <div key={subitem.id} className="flex items-center gap-3 p-3 border rounded">
                      <CornerDownRight className="h-4 w-4 text-muted-foreground" />
                      <span className="flex-1">{subitem.name}</span>
                      <Badge variant="outline">{subitem.data?.status || 'Sem status'}</Badge>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="comments" className="mt-6">
            <div className="text-center text-muted-foreground py-12">
              <MessageSquare className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Nenhum comentário ainda</p>
              <p className="text-sm">Seja o primeiro a comentar nesta tarefa</p>
            </div>
          </TabsContent>
          
          <TabsContent value="files" className="mt-6">
            <div className="text-center text-muted-foreground py-12">
              <Paperclip className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Nenhum arquivo anexado</p>
              <p className="text-sm">Arraste arquivos aqui ou clique para selecionar</p>
            </div>
          </TabsContent>
          
          <TabsContent value="history" className="mt-6">
            <div className="text-center text-muted-foreground py-12">
              <History className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Nenhuma atividade registrada</p>
              <p className="text-sm">O histórico será exibido conforme as alterações forem feitas</p>
            </div>
          </TabsContent>
        </Tabs>
        
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Fechar</Button>
          <Button>Salvar Alterações</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};