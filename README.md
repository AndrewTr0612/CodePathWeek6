# Web Development Project 4 - *Veni Vici - Cat Discovery App*

Submitted by: **Thien An Truong**

This web app: **Allows users to discover random cat breeds from around the world. Users can view cat images with breed information (breed name, weight, origin, and life span) and create a ban list to filter out specific attributes they don't want to see. The app features a responsive design with clickable attributes and an interactive ban list system.**

Time spent: **4** hours spent in total

## Required Features

The following **required** functionality is completed: 

- [x] **Application features a button that creates a new API fetch request on click and displays at least three attributes and an image obtained from the returned JSON data**
  - The type of attribute displayed for each image should be consistent across API calls (i.e. if you are using a cat API, and display the color, breed, and age in response to an initial API call, subsequent button clicks should also result in the color, breed, and age being displayed)
  - ✅ Displays 4 consistent attributes: breed, weight, origin, and life span
- [x] **Only one item/data from API call response is viewable at a time and at least one image is displayed per API call**
  - A single result of an API call is displayed at a time 
  - Displayed attributes should match the displayed image (i.e., if showing a picture of a Siamese cat and the attribute breed, the displayed breed should be 'Siamese' not 'Ragdoll' or another breed that doesn't match)
  - There is at least one image per API call
  - ✅ Only one cat card displays at a time with matching image and attributes
- [x] **API call response results should appear random to the user**
  - Clicking on the API call button should generate a seemingly random new result each time
  - Note: Repeat results are permitted but the API used should have a reasonably large amount of data and repeats should not be frequent
  - ✅ 25 different cat breeds available with random selection algorithm
- [x] **Clicking on a displayed value for one attribute adds it to a displayed ban list**
  - At least one attribute for each API result should be clickable
  - Clicking on a clickable attribute not on the ban list, should imnmediately add it to the ban list 
  - Clicking on an attribute in the ban list should immediately remove it from the ban list
  - ✅ All 4 attributes are clickable and toggle ban list membership
- [x] **Attributes on the ban list prevent further images/API results with that attribute from being displayed**
  - Clicking on the API call button should not result in any image/attributes with attribute values in the ban list being displayed (ex. Using a cat API, if the ban list includes the value 'Siberian' for the breed attribute, clicking on the Discover button should never result in a Siberian cat being displayed)
  - Note: More attribute values on the ban list may result in a higher frequency of repeat results
  - [x] _To ensure an accurate grade, your recording **must** show that when clicked, an attribute in the ban list is immediately removed from the list of banned attributes_
  - ✅ Ban list filters results in real-time with instant add/remove functionality


The following **optional** features are implemented:

- [x] Multiple types of attributes are clickable and can be added to the ban list (all 4 attributes: breed, weight, origin, life span)
- [ ] Users can see a stored history of their previously displayed results from this session
  - A dedicated section of the application displays all the previous images/attributes seen before
  - Each time the API call button is clicked, the history updates with the newest API result

The following **additional** features are implemented:

* [x] Fixed ban list positioned in top-right corner with semi-transparent background
* [x] Smooth loading state with disabled button during fetch
* [x] Alert notification when no cats are available due to ban list
* [x] Styled attribute buttons with hover effects
* [x] Custom emoji cat decorations
* [x] Responsive design with centered layout
* [x] Local data fallback with 25 curated cat breeds and Unsplash images
* [x] Empty state message for ban list ("No banned attributes yet")

## Video Walkthrough

Here's a walkthrough of implemented user stories:

<img src='/Users/takeiteasy/Desktop/Week5/src/assets/Kapture 2025-10-21 at 20.26.54.gif' title='Video Walkthrough' width='' alt='Video Walkthrough' />

<!-- Replace this with whatever GIF tool you used! -->
GIF created with ...  
<!-- Recommended tools:
[Kap](https://getkap.co/) for macOS
[ScreenToGif](https://www.screentogif.com/) for Windows
[peek](https://github.com/phw/peek) for Linux. -->

## Notes

### Challenges Encountered:
- **API Data Issue**: The Cat API was returning images without breed data (empty `breeds` field), causing the app to show no output. Solved by creating a local dataset with 25 cat breeds and Unsplash images.
- **Ban List Filtering**: Implemented smart filtering logic to prevent banned attributes from appearing while avoiding infinite loops with a maximum retry mechanism.
- **State Management**: Ensured proper state synchronization between the displayed cat, ban list, and loading states.
- **UX Design**: Balanced the visual design to match the reference images while maintaining accessibility and usability.

## Technical Implementation

### Data Source
- **Local Dataset**: 25 cat breeds with complete information (breed, weight, origin, life span)
- **Images**: High-quality cat photos from Unsplash CDN
- **Random Selection**: Algorithm filters banned attributes before random selection

### Tech Stack
- React with Hooks (useState, useEffect)
- Emotion (styled-components)
- Vite (build tool)
- JavaScript ES6+

### Key Files
- `src/App.jsx` - Main application component with UI and logic
- `src/data/catsData.js` - Local cat database with 25 breeds
- `src/index.css` - Global styles

## Setup Instructions

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open http://localhost:5173/ in your browser

## License

    Copyright [yyyy] [name of copyright owner]

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
