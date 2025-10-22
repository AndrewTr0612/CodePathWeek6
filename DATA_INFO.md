# Cat Discovery App - Data Source

## Problem Solved
The original implementation used The Cat API, but the API was returning images **without breed data** (missing `breeds` field), causing the app to show no output since it required breed information.

## Solution
Created a local dataset with 25 cat breeds including:
- High-quality images from Unsplash
- Complete breed information (name, weight, origin, life span)
- Diverse set of breeds from different countries

## Local Data Features
- **25 different cat breeds** from around the world
- **Consistent attributes**: breed, weight, origin, life span
- **Real cat images** from Unsplash (public domain)
- **Random selection** algorithm that respects ban list
- **No API dependency** - works offline

## Cat Breeds Included
1. Siamese (Thailand)
2. Persian (Iran)
3. Maine Coon (United States)
4. British Shorthair (United Kingdom)
5. Ragdoll (United States)
6. Bengal (United States)
7. Scottish Fold (United Kingdom)
8. Abyssinian (Ethiopia)
9. Russian Blue (Russia)
10. Sphynx (Canada)
11. Norwegian Forest (Norway)
12. Birman (Myanmar)
13. Oriental (Thailand)
14. Somali (Somalia)
15. Turkish Angora (Turkey)
16. Burmese (Myanmar)
17. Devon Rex (United Kingdom)
18. Himalayan (United States)
19. American Shorthair (United States)
20. Exotic Shorthair (United States)
21. Chartreux (France)
22. Manx (Isle of Man)
23. Tonkinese (Canada)
24. Japanese Bobtail (Japan)
25. Siberian (Russia)

## How It Works
The `getRandomCat()` function:
1. Filters out any cats that match the ban list
2. Randomly selects from the remaining available cats
3. Returns `null` if no cats are available (all banned)

## Image Sources
All images are sourced from Unsplash using their CDN with proper dimensions (500x400) optimized for the app.

## Future Enhancements
If you want to switch back to the live API later:
- The Cat API would need to consistently return breed data
- Or modify the code to handle images without breed info
- Or use a different endpoint that guarantees breed data
