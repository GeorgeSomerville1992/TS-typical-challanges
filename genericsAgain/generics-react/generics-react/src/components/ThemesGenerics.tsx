import React, { useState } from 'react';

export default function Themes() {
  // ts already infers line below as string because of the array of strings
  const [selectedTheme, setSelectedTheme] = useState("light");
  // hover over to find out...
  const themeOptions = ["light", "dark", "system"];
  return (  
    <section className="min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-4xl mb-5 font-semibold">Themes</h1>
      <ThemeOptions 
        themeOptions={themeOptions} 
        selectedTheme={selectedTheme}
        handleThemeClick={(theme) => setSelectedTheme(theme)}
      />
      <p>
        Selected Theme: <strong>{selectedTheme}</strong>
      </p>
    </section>
  )
}

// can make a relationship here in react!
// relation ship with theme s an theme,//
// Theme[]
// theme

type ThemeProps<T> = {
  themeOptions: T[],
  selectedTheme: T,
  handleThemeClick: (theme: T) => void;
}
// <T> is just hte syntax part, we need for react to have it at end of name 
// to pass to theme props specfoed and that also needs it at the fornt
// passing the generic type parimeter to the component
function ThemeOptions<T extends React.ReactNode>({
  themeOptions,
  selectedTheme,
  handleThemeClick
}: ThemeProps<T>){
  return (
    <ul className="list-disc">
        {themeOptions.map((theme, index) => (
          <li key={index} className="mb-3">
            <button
              className={`px-4 py-2 rounded-lg transition-colors duration-300 ${
                selectedTheme === theme ? 'font-bold' : ''
              }`}
              onClick={handleThemeClick(theme)}
            >
              {/* you could cast like this but it's not clean */}
              {/* {theme as string} */}
              {theme}
            </button>
          </li>
        ))}
      </ul>
  )
}