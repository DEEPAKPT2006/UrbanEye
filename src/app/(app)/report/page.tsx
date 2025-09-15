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
import { Crosshair, Paperclip, Mic, Image as ImageIcon, MapPin } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import EXIF from 'exif-js';
import type { HistoryEntry } from '@/lib/types';


const reportSchema = z.object({
  description: z.string().min(10, 'Please provide a more detailed description.'),
  category: z.string().min(3, 'Please select a category.'),
  location: z.string().min(3, 'Please provide a location.'),
  severity: z.enum(['low', 'medium', 'high']),
  attachment: z.any().optional(),
});

export default function ReportPage() {
  const { toast } = useToast();
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [locationFromImage, setLocationFromImage] = useState(false);
  const router = useRouter();

  const form = useForm<z.infer<typeof reportSchema>>({
    resolver: zodResolver(reportSchema),
    defaultValues: {
      description: '',
      location: '',
      category: 'Potholes',
      severity: 'medium',
    },
  });

  function onSubmit(values: z.infer<typeof reportSchema>) {
    // Create a new issue entry
    const newIssue: HistoryEntry = {
      id: `CIV-${Math.floor(Math.random() * 90000) + 10000}`,
      description: values.description,
      category: values.category,
      dateReported: new Date().toISOString().split('T')[0],
      status: 'Pending',
      lat: 0,
      lng: 0,
    };
    
    // Add lat/lng from location string if possible
    const coords = values.location.split(',').map(coord => parseFloat(coord.trim()));
    if (coords.length === 2 && !isNaN(coords[0]) && !isNaN(coords[1])) {
      newIssue.lat = coords[0];
      newIssue.lng = coords[1];
    }
    
    // Save to localStorage
    const existingIssues = JSON.parse(localStorage.getItem('userReportedIssues') || '[]') as HistoryEntry[];
    localStorage.setItem('userReportedIssues', JSON.stringify([newIssue, ...existingIssues]));

    if (locationFromImage && newIssue.lat && newIssue.lng) {
      localStorage.setItem('newIssueLocation', JSON.stringify({ lat: newIssue.lat, lng: newIssue.lng }));
      toast({
        title: 'Issue Reported!',
        description: 'Your report with GPS data has been submitted.',
        action: (
          <Button variant="outline" size="sm" onClick={() => router.push('/map')}>
            <MapPin className="mr-2" />
            View on Map
          </Button>
        ),
      });
    } else {
      toast({
        title: 'Issue Reported!',
        description: 'Thank you for helping improve your community.',
        variant: 'default',
        className: 'bg-accent text-accent-foreground border-accent',
      });
    }

    form.reset();
    setImagePreview(null);
    setLocationFromImage(false);
  }

  function handleGetLocation() {
    setLocationFromImage(false);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const locationString = `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`;
          form.setValue('location', locationString);
          toast({ description: 'Location captured successfully.' });
        },
        () => {
          toast({ variant: 'destructive', description: 'Could not get location. Please enter manually.' });
        }
      );
    } else {
      toast({ variant: 'destructive', description: 'Geolocation is not supported by your browser.' });
    }
  }

  function convertDMSToDD(dms: number[], ref: string) {
    let dd = dms[0] + dms[1] / 60 + dms[2] / 3600;
    if (ref === 'S' || ref === 'W') {
      dd = dd * -1;
    }
    return dd;
  }

  function handleImageUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);

    EXIF.getData(file, function (this: any) {
      const lat = EXIF.getTag(this, 'GPSLatitude');
      const lon = EXIF.getTag(this, 'GPSLongitude');
      const latRef = EXIF.getTag(this, 'GPSLatitudeRef');
      const lonRef = EXIF.getTag(this, 'GPSLongitudeRef');

      if (lat && lon && latRef && lonRef) {
        const latitude = convertDMSToDD(lat, latRef);
        const longitude = convertDMSToDD(lon, lonRef);
        const locationString = `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`;

        form.setValue('location', locationString);
        setLocationFromImage(true);
        
        toast({
          title: 'GPS Data Found!',
          description: `Location has been set from image.`,
        });
      } else {
        setLocationFromImage(false);
        toast({
          variant: 'default',
          title: 'Image Selected',
          description: 'No GPS data found in this image. Please enter location manually.',
        });
      }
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
              <FormItem>
                <FormLabel>Attachments</FormLabel>
                <FormControl>
                  <Input type="file" className="hidden" id="file-upload" accept="image/jpeg, image/png" onChange={handleImageUpload} />
                </FormControl>
                <div className="flex gap-2">
                  <Button asChild variant="outline" type="button">
                    <Label htmlFor="file-upload" className="cursor-pointer flex items-center">
                      <Paperclip className="h-4 w-4 mr-2" />
                      Upload Image with GPS
                    </Label>
                  </Button>
                  <Button variant="outline" type="button">
                    <Mic className="h-4 w-4 mr-2" />
                    Record Voice Note
                  </Button>
                </div>
                {imagePreview ? (
                  <div className="mt-4 relative w-full max-w-xs aspect-video rounded-md border p-2">
                    <Image src={imagePreview} alt="Image preview" fill className="object-contain" />
                  </div>
                ) : (
                  <div className="mt-4 flex items-center gap-2 text-muted-foreground border border-dashed rounded-lg p-8 justify-center">
                    <ImageIcon className="h-8 w-8" />
                    <p>Image preview will appear here</p>
                  </div>
                )}
                <FormDescription>
                  You can upload a JPEG or PNG image. If the image has GPS data, the location will be automatically filled.
                </FormDescription>
              </FormItem>
              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Location</FormLabel>
                    <div className="flex gap-2">
                      <FormControl>
                        <Input placeholder="e.g., Corner of Main St & 2nd Ave, or GPS from image" {...field} />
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
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select an issue category" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Potholes">Potholes</SelectItem>
                        <SelectItem value="Streetlights">Streetlights</SelectItem>
                        <SelectItem value="Graffiti">Graffiti</SelectItem>
                        <SelectItem value="Trash">Trash</SelectItem>
                        <SelectItem value="Broken Signals">Broken Signals</SelectItem>
                        <SelectItem value="Sidewalks">Sidewalks</SelectItem>
                        <SelectItem value="Vehicles">Vehicles</SelectItem>
                        <SelectItem value="Noise">Noise</SelectItem>
                         <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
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
    