'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { MapPin } from 'lucide-react';
import { tasks as initialTasks } from '@/lib/data';
import type { Task } from '@/lib/types';
import { cn } from '@/lib/utils';

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const handleCheckChange = (taskId: string, itemId: string, checked: boolean) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId
          ? {
              ...task,
              items: task.items.map(item =>
                item.id === itemId ? { ...item, checked } : item
              ),
            }
          : task
      )
    );
  };

  return (
    <>
      <PageHeader
        title="Field Task Lists"
        description="Your assigned tasks for today. Stay safe out there!"
      />
      <div className="space-y-6">
        {tasks.map((task) => (
          <Card key={task.id}>
            <CardHeader>
              <CardTitle>{task.title}</CardTitle>
              <CardDescription className="flex items-center gap-2 pt-1">
                <MapPin className="h-4 w-4" />
                {task.location}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {task.items.map((item) => (
                  <div key={item.id} className="flex items-center space-x-3">
                    <Checkbox
                      id={`${task.id}-${item.id}`}
                      checked={item.checked}
                      onCheckedChange={(checked) => handleCheckChange(task.id, item.id, !!checked)}
                    />
                    <Label
                      htmlFor={`${task.id}-${item.id}`}
                      className={cn(
                        'text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
                        item.checked && 'line-through text-muted-foreground'
                      )}
                    >
                      {item.label}
                    </Label>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}
