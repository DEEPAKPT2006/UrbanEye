import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, CheckCircle, History, Target } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function HomePage() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'home-hero');

  return (
    <div className="space-y-12">
      <section className="text-center">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl font-headline">
          Empowering Communities, One Report at a Time
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          UrbanEYE is your direct line to making your neighborhood a better place. Report issues, track progress, and see the impact of your contributions.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button asChild size="lg">
            <Link href="/report">
              Report an Issue <ArrowRight className="ml-2" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <Link href="/history">
              <History className="mr-2" /> View My Issues
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/dashboard">View Dashboard</Link>
          </Button>
        </div>
      </section>

      {heroImage && (
        <section className="relative h-64 w-full rounded-xl border-4 border-primary/10">
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="rounded-lg object-cover"
            data-ai-hint={heroImage.imageHint}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
        </section>
      )}

      <section className="grid gap-8 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target /> Report Easily
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Quickly submit issues like potholes or broken streetlights using our simple form. Add photos and precise locations with ease.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle /> Track Resolutions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Stay informed with real-time status updates on your reported issues, from submission to resolution.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Image src="/logo.svg" alt="UrbanEYE" width={24} height={24} className="dark:invert" />
              See Your Impact
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Join the leaderboard and see how your contributions are making a tangible difference in your community.
            </p>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
