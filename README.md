In this project, we are making a "Meme Template Viewer" using React and Tailwind CSS
And in this project humne Imgflip API se memes fetch karke unhe ek beautiful UI k saath display kia hai 
Is project ka focus "Clean UI", "Dark/Light Mode", "Search Box", "REsponsive Design" overall frotend banane ka hai that gives WebApp look and feel.
Ab humne ise step by step kaise banaya hai vo dekhenge:
Project create kia using : npm create vite@latest command
then npm install kara
then humne v3 tailwind install kia using : npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p //this is for making two files tailwind.config.js and postcss.config.js

then index.css mein directives add kare
@tailwind base;
@tailwind components;
@tailwind utilities;

then: 
Is API(https://api.imgflip.com/get_memes) se saare meme templates fetch kiye
aur use React ke useEffect + useState se manage kiya.

Phir humne ek grid layout banaya jo ki: 
Mobile → 1 column show karega
Tablet → 2 columns show karega
Desktop → 3 columns show karega
Aur memes ko rounded cards + nice shadows ke saath display kiya.

phir humne ek real-time search bar add kiya
jisse memes ko name ke basis par filter kiya ja sakta hai
jiske feautes hain :
Live search
Case-insensitive search
Tailwind styled search box
Search icon added

Hover Animations:
Card Hover par: Light lift-up effect
Shadow increase
Smooth transitions kia hai using tailwind

Dark/Light Mode
Yeh feature:
Moon icon → Dark mode ON
Sun icon → Light mode ON
Smooth transition
Tailwind ka dark: variant use kiya
Theme React state se control ho rhi hai
Theme class HTML root par apply ho rhi hai
Button top-right me rakha gaya for UI

Centered Gradient Heading
“Meme Template Viewer” ko center me stylish way se show kiya hia using:
Gradient text
Drop shadow
Big bold font
Fully responsive

Hence Implemented:
React useEffect	API call karne ke liye
React useState	Data store & UI update
TailwindCSS	    Styling, dark mode, grid, responsive
API Fetching	Meme templates import from Imgflip
Responsive UI	All screens par consistent layout
Icon toggles	SVG based moon/sun buttons
Clean code   	Component-based structure

In this way humara task complete hota hai.

Screenshots
![Homepage](assets/image.png)
![Dark Mode](assets/image2.png)
