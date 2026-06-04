import React, { useState } from 'react';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';
import Sidebar from '@/components/layout/Sidebar';

export default function MobileSidebar({ selectedAlgorithm, onSelectAlgorithm }) {
  const [open, setOpen] = React.useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="lg:hidden">
          <Menu className="w-5 h-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="p-0 w-64">
        <SheetHeader className="sr-only">
          <SheetTitle>Algorithm Menu</SheetTitle>
        </SheetHeader>
        <Sidebar
          selectedAlgorithm={selectedAlgorithm}
          onSelectAlgorithm={(id) => {
            onSelectAlgorithm(id);
            setOpen(false);
          }}
        />
      </SheetContent>
    </Sheet>
  );
}