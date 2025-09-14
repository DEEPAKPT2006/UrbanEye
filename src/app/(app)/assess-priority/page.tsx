'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { getPriorityAssessment } from './actions';
import type { AssessIssuePriorityOutput } from '@/ai/flows/automatic-issue-priority';
import { Loader2, AlertTriangle, CheckCircle, Shield } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const assessSchema = z.object({
  issueDescription: z.string().min(10, 'Please provide a detailed description.'),
  location: z.string().min(3, 'Please provide a location.'),
  riskLevel: z.enum(['low', 'medium', 'high']),
  severity: z.string().min(5, 'Please describe the severity.'),
});

type FormData = z.infer<typeof assessSchema>;

export default function AssessPriorityPage() {
  const { toast } = useToast();
  const [assessment, setAssessment] = useState<AssessIssuePriorityOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(assessSchema),
    defaultValues: {
      issueDescription: '',
      location: '',
      riskLevel: 'medium',
      severity: '',
    },
  });

  async function onSubmit(values: FormData) {
    setIsLoading(true);
    setAssessment(null);
    try {
      const result = await getPriorityAssessment(values);
      setAssessment(result);
    } catch (error) {
      toast({
        title: 'Assessment Failed',
        description: 'An error occurred while assessing the issue. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  }

  const PriorityBadge = ({ level }: { level: string }) => {
    const variant = {
      low: 'secondary',
      medium: 'default',
      high: 'destructive',
      critical: 'destructive',
    }[level] || 'default';

    const icon = {
        low: <Shield className="mr-1 h-3 w-3" />,
        medium: <AlertTriangle className="mr-1 h-3 w-3" />,
        high: <AlertTriangle className="mr-1 h-3 w-3" />,
        critical: <AlertTriangle className="mr-1 h-3 w-3" />,
    }[level]

    return <Badge variant={variant as any}>{icon} {level.toUpperCase()}</Badge>;
  };

  return (
    <>
      <PageHeader
        title="Priority Assessment Tool"
        description="Use our AI assistant to determine issue priority."
      />
      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Issue Details</CardTitle>
            <CardDescription>Provide information for the AI to assess.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField control={form.control} name="issueDescription" render={({ field }) => (
                  <FormItem><FormLabel>Description</FormLabel><FormControl><Textarea placeholder="e.g., Large pothole causing traffic backup." {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="location" render={({ field }) => (
                  <FormItem><FormLabel>Location</FormLabel><FormControl><Input placeholder="e.g., Main St near City Hall" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="riskLevel" render={({ field }) => (
                  <FormItem><FormLabel>Initial Risk</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl><SelectTrigger><SelectValue placeholder="Select initial risk" /></SelectTrigger></FormControl>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem><SelectItem value="medium">Medium</SelectItem><SelectItem value="high">High</SelectItem>
                      </SelectContent>
                    </Select><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="severity" render={({ field }) => (
                  <FormItem><FormLabel>Severity</FormLabel><FormControl><Input placeholder="e.g., Car tires are being damaged." {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <Button type="submit" disabled={isLoading}>
                  {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Assess Priority
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>AI Assessment Result</CardTitle>
            <CardDescription>The AI's evaluation will appear here.</CardDescription>
          </CardHeader>
          <CardContent className="min-h-[300px] flex items-center justify-center">
            {isLoading ? (
              <div className="flex flex-col items-center gap-2 text-muted-foreground">
                <Loader2 className="h-8 w-8 animate-spin" />
                <p>Assessing...</p>
              </div>
            ) : assessment ? (
              <div className="space-y-4 text-center w-full">
                <p className="text-sm text-muted-foreground">Assessed Priority Level</p>
                <div className="flex justify-center">
                    <PriorityBadge level={assessment.priorityLevel} />
                </div>
                <div className="text-left bg-secondary p-4 rounded-lg">
                    <h4 className="font-semibold mb-2">Reasoning:</h4>
                    <p className="text-sm text-secondary-foreground">{assessment.reasoning}</p>
                </div>
              </div>
            ) : (
                <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <CheckCircle className="h-8 w-8" />
                    <p>Results will be shown here.</p>
                </div>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
