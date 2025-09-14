'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Crosshair, Paperclip, Mic } from 'lucide-react';

const reportSchema = z.object({
  description: z.string().min(10, 'Please provide a more detailed description.'),
  location: z.string().min(3, 'Please provide a location.'),
  severity: z.enum(['low', 'medium', 'high']),
  attachment: z.any().optional(),
});

export default function ReportPage() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof reportSchema>>({
    resolver: zodResolver(reportSchema),
    defaultValues: {
      description: '',
      location: '',
      severity: 'medium',
    },
  });

  function onSubmit(values: z.infer<typeof reportSchema>) {
    console.log(values);
    toast({
      title: 'Issue Reported!',
      description: 'Thank you for helping improve your community.',
      variant: 'default',
      className: 'bg-accent text-accent-foreground border-accent',
    });
    form.reset();
  }

  function handleGetLocation() {
    form.setValue('location', '123 Main St, Anytown, USA');
    toast({
      description: 'Location captured successfully.',
    });
  }

  return (
    <>
      <PageHeader
        title="Report an Issue"
        description="See something? Say something. Your report helps us take action."
      />
      <Card>
        <CardHeader>
          <CardTitle>New Issue Details</CardTitle>
          <CardDescription>Fill out the form below to submit your report.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Issue Description</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Describe the issue in detail. What did you see?" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Location</FormLabel>
                    <div className="flex gap-2">
                      <FormControl>
                        <Input placeholder="e.g., Corner of Main St & 2nd Ave" {...field} />
                      </FormControl>
                      <Button type="button" variant="outline" onClick={handleGetLocation}>
                        <Crosshair className="h-4 w-4 mr-2" />
                        Auto-GPS
                      </Button>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="severity"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Severity</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="How severe is the issue?" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="low">Low - Minor inconvenience</SelectItem>
                        <SelectItem value="medium">Medium - Affects daily life</SelectItem>
                        <SelectItem value="high">High - Poses a potential risk</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormItem>
                <FormLabel>Attachments</FormLabel>
                <FormControl>
                  <Input type="file" className="hidden" id="file-upload" />
                </FormControl>
                <div className="flex gap-2">
                    <Button asChild variant="outline" type="button">
                        <Label htmlFor="file-upload" className="cursor-pointer flex items-center">
                            <Paperclip className="h-4 w-4 mr-2" />
                            Upload Image
                        </Label>
                    </Button>
                    <Button variant="outline" type="button">
                        <Mic className="h-4 w-4 mr-2" />
                        Record Voice Note
                    </Button>
                </div>
                <FormDescription>
                    You can upload an image or record a short voice note (max 30s).
                </FormDescription>
              </FormItem>
              <Button type="submit" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                Submit Report
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </>
  );
}
