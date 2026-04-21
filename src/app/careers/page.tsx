import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function CareersPage() {
  const jobOpenings = [
    {
      title: 'Senior Product Designer',
      location: 'Tech City, Remote',
      department: 'Design',
    },
    {
      title: 'Frontend Engineer (React)',
      location: 'Tech City',
      department: 'Engineering',
    },
    {
      title: 'Head of Marketing',
      location: 'Tech City',
      department: 'Marketing',
    },
    {
      title: 'Customer Support Specialist',
      location: 'Remote',
      department: 'Support',
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">Join Our Team</h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          We're looking for passionate people to join us on our mission to create the best phone accessories in the world. If you're a creative thinker who loves a challenge, we want to hear from you.
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        <h2 className="font-headline text-3xl font-bold mb-8">Current Openings</h2>
        <div className="space-y-6">
          {jobOpenings.map((job) => (
            <Card key={job.title}>
              <CardContent className="p-6 flex justify-between items-center">
                <div>
                  <h3 className="text-xl font-semibold">{job.title}</h3>
                  <p className="text-muted-foreground mt-1">
                    {job.department} &middot; {job.location}
                  </p>
                </div>
                <Button>Apply Now</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
