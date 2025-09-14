import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarInset,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/header';
import { SidebarNav } from '@/components/sidebar-nav';
import { Logo } from '@/components/icons';
import { HelpCircle, Settings } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <Logo className="h-7 w-7 text-primary" />
            <span className="text-lg font-bold font-headline">CivicReport</span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <ScrollArea className="h-full">
            <SidebarNav />
          </ScrollArea>
        </SidebarContent>
        <SidebarFooter className="border-t">
          <Button variant="ghost" className="w-full justify-start gap-2">
            <HelpCircle /> Support
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-2">
            <Settings /> Settings
          </Button>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <Header />
        <main className="flex-1 p-4 md:p-6 lg:p-8 bg-secondary/20">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
