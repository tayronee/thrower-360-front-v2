import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../../ui/dialog';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Badge } from '../../ui/badge';
import { Button } from '../../ui/button';
import { Switch } from '../../ui/switch';
import { Zap, Plus, Settings } from 'lucide-react';
import type { Automation, BoardColumn, BoardGroup } from '../types';

interface AutomationModalProps {
  isOpen: boolean;
  onClose: () => void;
  automations: Automation[];
  columns: BoardColumn[];
  groups: BoardGroup[];
}

export const AutomationModal: React.FC<AutomationModalProps> = ({ 
  isOpen, 
  onClose, 
  automations,
  columns,
  groups
}) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5" />
            Automações do Board
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <p className="text-muted-foreground">
              Configure automações para agilizar seu fluxo de trabalho
            </p>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Nova Automação
            </Button>
          </div>
          
          <div className="space-y-4">
            {automations.map((automation) => (
              <Card key={automation.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">{automation.name}</CardTitle>
                    <div className="flex items-center gap-3">
                      <Badge variant={automation.active ? "default" : "secondary"}>
                        {automation.active ? 'Ativo' : 'Inativo'}
                      </Badge>
                      <Switch checked={automation.active} />
                      <Button variant="ghost" size="sm">
                        <Settings className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-sm text-muted-foreground">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-medium">Quando:</span>
                      <Badge variant="outline">
                        {automation.trigger.type === 'column_change' ? 'Coluna mudar' : 
                         automation.trigger.type === 'group_change' ? 'Grupo mudar' : 
                         'Outros triggers'}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">Então:</span>
                      <div className="flex gap-1">
                        {automation.actions.map((action, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {action.type === 'change_column_value' ? `Alterar ${action.column}` :
                             action.type === 'move_to_group' ? 'Mover grupo' :
                             action.type === 'notify_person' ? 'Notificar pessoa' : action.type}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {automations.length === 0 && (
            <div className="text-center py-12">
              <Zap className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <h3 className="font-medium mb-2">Nenhuma automação configurada</h3>
              <p className="text-muted-foreground text-sm mb-4">
                Crie automações para acelerar seu fluxo de trabalho
              </p>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Criar Primeira Automação
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};