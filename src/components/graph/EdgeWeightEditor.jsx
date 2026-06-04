import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function EdgeWeightEditor({ edge, open, onClose, onSave }) {
  const [weight, setWeight] = useState(edge?.weight ?? 1);

  const handleSave = () => {
    onSave(edge.id, parseFloat(weight) || 1);
    onClose();
  };

  if (!edge) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-xs">
        <DialogHeader>
          <DialogTitle className="text-sm">
            Edge {edge.from} → {edge.to}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-2">
          <Label className="text-xs">Weight</Label>
          <Input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="h-8 text-sm"
            autoFocus
          />
        </div>
        <DialogFooter>
          <Button size="sm" onClick={handleSave} className="text-xs">Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}