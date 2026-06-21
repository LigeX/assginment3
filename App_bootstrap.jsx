import {
  Bootstrap_Container, Bootstrap_Grid, Bootstrap_ResponsiveGrid,
  Bootstrap_Spacing, Bootstrap_Text, Bootstrap_BackgroundColors,
  Bootstrap_Buttons, Bootstrap_Alerts, Bootstrap_Badges, Bootstrap_Cards,
  Bootstrap_Flexbox, Bootstrap_Display, Bootstrap_Borders,
  Bootstrap_Tables, Bootstrap_Forms,
} from './Components/BootstrapTutorial'

function App() {
  // Each entry: [title, component]
  const sections = [
    ["1. Container",          <Bootstrap_Container />],
    ["2. Grid",               <Bootstrap_Grid />],
    ["3. Responsive Grid",    <Bootstrap_ResponsiveGrid />],
    ["4. Spacing",            <Bootstrap_Spacing />],
    ["5. Text Utilities",     <Bootstrap_Text />],
    ["6. Background Colors",  <Bootstrap_BackgroundColors />],
    ["7. Buttons",            <Bootstrap_Buttons />],
    ["8. Alerts",             <Bootstrap_Alerts />],
    ["9. Badges",             <Bootstrap_Badges />],
    ["10. Cards",             <Bootstrap_Cards />],
    ["11. Flexbox",           <Bootstrap_Flexbox />],
    ["12. Borders & Rounded", <Bootstrap_Borders />],
    ["13. Tables",            <Bootstrap_Tables />],
    ["14. Forms",             <Bootstrap_Forms />],
  ];

  return (
    <div style={{ fontFamily: "sans-serif", padding: "2rem" }}>
      <h1>Bootstrap 5 Tutorial</h1>
      <hr />
      <div style={{ marginBottom: "3rem" }}>
        <h3 style={{ marginBottom: "3rem" }}>Background Colors</h3>
      </div>
      {<Bootstrap_Forms />}
    </div>
  );
}

export default App;