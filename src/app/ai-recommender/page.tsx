'use client';
import { useState } from 'react';
import RecommenderForm from '@/components/ai/recommender-form';
import { personalizedProductRecommendation, PersonalizedProductRecommendationOutput } from '@/ai/flows/personalized-product-recommendation';
import ProductCard from '@/components/store/product-card';
import { Loader2, Wand2 } from 'lucide-react';
import type { Product } from '@/lib/types';
import Image from 'next/image';

export default function AiRecommenderPage() {
  const [recommendations, setRecommendations] = useState<PersonalizedProductRecommendationOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGetRecommendations = async (data: any) => {
    setIsLoading(true);
    setError(null);
    setRecommendations(null);
    try {
      const result = await personalizedProductRecommendation(data);
      setRecommendations(result);
    } catch (e) {
      setError('Failed to get recommendations. Please try again.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const mapRecommendedToProduct = (rec: any): Product => ({
    id: `ai-${rec.name.toLowerCase().replace(/\s/g, '-')}`,
    name: rec.name,
    description: rec.description,
    price: parseFloat(rec.price.replace('$', '')),
    category: rec.category,
    imageUrl: `https://picsum.photos/seed/${Math.floor(Math.random() * 1000)}/600/600`, // Using random image as AI provides dummy URLs
    imageHint: rec.category,
  });


  return (
    <div>
      <section className="relative h-[40vh] w-full text-primary-foreground">
        <Image
          src="https://picsum.photos/seed/102/1200/400"
          alt="Abstract technological background"
          data-ai-hint="abstract technology"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-primary/60" />
        <div className="relative h-full flex flex-col items-center justify-center text-center p-4">
          <Wand2 className="h-16 w-16 text-accent drop-shadow-lg" />
          <h1 className="font-headline text-4xl md:text-5xl font-bold mt-4 drop-shadow-lg">
            AI Product Recommender
          </h1>
          <p className="mt-2 max-w-2xl text-lg md:text-xl drop-shadow">
            Describe your needs, and our AI will find the perfect accessory for you.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
            <RecommenderForm onSubmit={handleGetRecommendations} isLoading={isLoading} />
        </div>

        {isLoading && (
          <div className="text-center mt-12 flex items-center justify-center gap-2">
            <Loader2 className="h-8 w-8 animate-spin text-accent" />
            <span className="text-lg text-muted-foreground">Finding your perfect case...</span>
          </div>
        )}

        {error && (
            <div className="text-center mt-12 text-destructive">
                <p>{error}</p>
            </div>
        )}

        {recommendations && recommendations.recommendations.length > 0 && (
          <div className="mt-16">
            <h2 className="font-headline text-3xl font-bold text-center">Your Personal Recommendations</h2>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {recommendations.recommendations.map((rec, index) => (
                <ProductCard key={index} product={mapRecommendedToProduct(rec)} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
