'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { ShieldCheck, Palette, MapPin, Sparkles } from 'lucide-react';

export default function AboutPage() {
  const missionPoints = [
    {
      icon: <Palette className="h-10 w-10 text-accent" />,
      title: 'Uncompromising Design',
      description:
        "We bridge the gap between aesthetic and armor. You shouldn't have to choose. Our cases are designed to be as beautiful as they are tough.",
    },
    {
      icon: <MapPin className="h-10 w-10 text-accent" />,
      title: 'Hyderabad Heartbeat',
      description:
        'Born in Hyderabad, India, we are a fresh face in the industry, infusing local passion and global standards into every product we create.',
    },
    {
      icon: <Sparkles className="h-10 w-10 text-accent" />,
      title: 'Everyday Extraordinary',
      description:
        'We are a team of tech enthusiasts and designers driven by the challenge of transforming an everyday essential into an extraordinary experience.',
    },
  ];

  return (
    <div className="animate-in fade-in-50 duration-500">
      {/* Hero Section */}
      <section className="relative h-[40vh] w-full text-primary-foreground">
        <Image
          src="https://justtca.sirv.com/ChatGPT%20Image%20Apr%2028%2C%202026%2C%2005_52_07%20PM.png"
          alt="Abstract design background"
          data-ai-hint="abstract design"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-primary/70" />
        <div className="relative h-full flex flex-col items-center justify-center text-center p-4">
          <h1 className="font-headline text-4xl md:text-6xl font-bold mt-4 drop-shadow-lg">
            Aesthetic Meets Armor.
          </h1>
          <p className="mt-2 max-w-2xl text-lg md:text-xl drop-shadow">
            Your phone is your life. We build the cases that protect it without compromise.
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-headline text-3xl font-bold">Our Story</h2>
            <p className="mt-4 text-muted-foreground">
              We didn't start JUSTTCASE because the world needed another phone case brand. We started it because your phone is more than just a device—it’s your office, your memory keeper, and your constant companion.
            </p>
            <p className="mt-4 text-muted-foreground">
              We felt the industry was split between bulky "tanks" that felt like bricks and flimsy "fashion" cases that didn't actually protect anything. We knew there had to be a better way.
            </p>
          </div>
          <div className="aspect-square relative rounded-lg overflow-hidden shadow-lg">
            <Image
              src="https://justtca.sirv.com/ChatGPT%20Image%20Apr%2028%2C%202026%2C%2005_47_15%20PM.png"
              alt="Design process sketches"
              data-ai-hint="design sketch"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="bg-card py-16">
        <div className="container mx-auto px-4 text-center">
            <h2 className="font-headline text-3xl font-bold mb-10">Why We're Different</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {missionPoints.map((point) => (
                <div key={point.title} className="flex flex-col items-center">
                    {point.icon}
                    <h3 className="text-xl font-semibold mt-4">{point.title}</h3>
                    <p className="text-muted-foreground mt-2 max-w-xs">{point.description}</p>
                </div>
            ))}
            </div>
        </div>
      </section>


      {/* The Promise Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto text-center">
           <div className="flex justify-center mb-6">
                <ShieldCheck className="h-16 w-16 text-accent" />
            </div>
          <h2 className="font-headline text-3xl font-bold">The Justtcase Promise</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Every case we drop is tested for the real world—the accidental drops from your lap, the coffee spills on your desk, and all the "oops" moments in between. We’re new, we’re hungry to prove ourselves, and we’re here to ensure your tech stays as flawless as the day you unboxed it.
          </p>
        </div>
      </section>
    </div>
  );
}
