'use server';
/**
 * @fileOverview A personalized product recommendation AI agent.
 *
 * - personalizedProductRecommendation - A function that handles the product recommendation process.
 * - PersonalizedProductRecommendationInput - The input type for the personalizedProductRecommendation function.
 * - PersonalizedProductRecommendationOutput - The return type for the personalizedProductRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedProductRecommendationInputSchema = z.object({
  phoneModel: z
    .string()
    .describe(
      'The specific phone model the user owns (e.g., "iPhone 15 Pro Max", "Samsung Galaxy S24 Ultra").'
    ),
  desiredStyle: z
    .string()
    .describe(
      'The user\'s preferred aesthetic style for their accessories (e.g., "minimalist", "rugged", "transparent", "fashionable").'
    ),
  protectionNeeds: z
    .string()
    .describe(
      'The level of protection required (e.g., "maximum drop protection", "scratch resistance", "slim profile").'
    ),
  otherPreferences: z
    .string()
    .optional()
    .describe('Any other specific preferences the user might have.'),
});
export type PersonalizedProductRecommendationInput = z.infer<
  typeof PersonalizedProductRecommendationInputSchema
>;

const RecommendedProductSchema = z.object({
  name: z.string().describe('The name of the recommended product.'),
  description: z
    .string()
    .describe('A brief description highlighting the product\'s features and benefits.'),
  category: z
    .string()
    .describe('The product category (e.g., "phone case", "pouch", "screen protector", "charger").'),
  imageUrl: z
    .string()
    .describe(
      'A dummy URL for an image representing the product. Example: "https://example.com/product-image.jpg"'
    ),
  price: z.string().describe('The dummy price of the product (e.g., "$29.99").'),
});

const PersonalizedProductRecommendationOutputSchema = z.object({
  recommendations: z
    .array(RecommendedProductSchema)
    .describe('A list of personalized product recommendations.'),
});
export type PersonalizedProductRecommendationOutput = z.infer<
  typeof PersonalizedProductRecommendationOutputSchema
>;

export async function personalizedProductRecommendation(
  input: PersonalizedProductRecommendationInput
): Promise<PersonalizedProductRecommendationOutput> {
  return personalizedProductRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedProductRecommendationPrompt',
  input: {schema: PersonalizedProductRecommendationInputSchema},
  output: {schema: PersonalizedProductRecommendationOutputSchema},
  prompt: `You are an expert product recommender for 'JustCase.com', specializing in phone cases, pouches, and electronic accessories.

Your task is to recommend relevant products based on the user's phone model, desired style, and protection needs. Provide 3-5 distinct product recommendations.

Consider the following user preferences:
Phone Model: {{{phoneModel}}}
Desired Style: {{{desiredStyle}}}
Protection Needs: {{{protectionNeeds}}}
{{#if otherPreferences}}Other Preferences: {{{otherPreferences}}}{{/if}}

When recommending, ensure the products are suitable for the specified phone model and align with the user's style and protection requirements. Generate a dummy image URL for each product and a dummy price. Focus on quality, functionality, and aesthetic appeal.

Example products you might recommend:
- Name: "Clear Armor Case for iPhone 15 Pro Max", Description: "Showcase your iPhone's design while providing robust protection against drops and scratches.", Category: "phone case", ImageUrl: "https://example.com/clear_armor.jpg", Price: "$34.99"
- Name: "Leather Wallet Pouch", Description: "A sophisticated leather pouch with card slots, perfect for a minimalist carry.", Category: "pouch", ImageUrl: "https://example.com/leather_pouch.jpg", Price: "$49.99"
- Name: "Ultra Slim Grip Case", Description: "Experience a sleek profile with enhanced grip, ideal for everyday scratch protection.", Category: "phone case", ImageUrl: "https://example.com/slim_grip.jpg", Price: "$24.99"
- Name: "Fast Wireless Charger Pad", Description: "Convenient and fast wireless charging for all compatible devices, a perfect desktop companion.", Category: "charger", ImageUrl: "https://example.com/wireless_charger.jpg", Price: "$39.99"
- Name: "Privacy Screen Protector", Description: "Keep your screen safe from scratches and prying eyes with this easy-to-install privacy protector.", Category: "screen protector", ImageUrl: "https://example.com/privacy_screen.jpg", Price: "$19.99"
`,
});

const personalizedProductRecommendationFlow = ai.defineFlow(
  {
    name: 'personalizedProductRecommendationFlow',
    inputSchema: PersonalizedProductRecommendationInputSchema,
    outputSchema: PersonalizedProductRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
