// BootstrapTutorial.jsx
// Each function below demonstrates ONE Bootstrap concept.
//  in your App.jsx
// Then call any of these functions like: <Bootstrap_Container />

import React from "react";


// ─────────────────────────────────────────────────────────────
// CONCEPT 1: CONTAINER
// .container centers your content and adds padding on the sides.
// .container-fluid stretches full width.
// ─────────────────────────────────────────────────────────────
export function Bootstrap_Container() {
  return (
    // container adds a max-width and centers itself on the page
    <div className="container" style={{ border: "2px dashed blue" }}>
      <p>I am inside a .container, and I have a max-width and am centered.</p>
    </div>
  );
}


// ─────────────────────────────────────────────────────────────
// CONCEPT 2: GRID — rows and columns
// Bootstrap divides every row into 12 columns.
// col-6 = takes up 6 of 12 columns = half the row
// col-4 = takes up 4 of 12 columns = one third
// col-3 = takes up 3 of 12 columns = one quarter
// Numbers in a row should always add up to 12.
// ─────────────────────────────────────────────────────────────
export function Bootstrap_Grid() {
  return (
    <div className="container">

      {/* Row 1: two equal halves (6 + 6 = 12) */}
      <div className="row">
        <div className="col-6" style={{ background: "#cfe2ff"}}>Half</div>
        <div className="col-6" style={{ background: "#d1e7dd" }}>Half</div>
      </div>

      {/* Row 2: three equal thirds (4 + 4 + 4 = 12) */}
      <div className="row" style={{ minHeight: "400px" }}>
        <div className="col-4" style={{ background: "#fff3cd" }}>Third</div>
        <div className="col-4" style={{ background: "#f8d7da" }}>Third</div>
        <div className="col-4" style={{ background: "#e2e3e5"}}>Third</div>
      </div>

      {/* Row 3: unequal split (8 + 4 = 12) */}
      <div className="row" style={{ minHeight: "400px" }}>
        <div className="col-8" style={{ background: "#cff4fc" }}>Wide (col-8)</div>
        <div className="col-4" style={{ background: "#d0d0d0" }}>Narrow (col-4)</div>
      </div>
    </div>
  );
}


// ─────────────────────────────────────────────────────────────
// CONCEPT 3: RESPONSIVE GRID
// You can change column sizes at different screen widths.
// col-sm = small screens (≥576px)
// col-md = medium screens (≥768px)
// col-lg = large screens (≥992px)
// On tiny screens, Bootstrap stacks columns vertically by default.
// ─────────────────────────────────────────────────────────────
export function Bootstrap_ResponsiveGrid() {
  return (
    <div className="container my-4">
 
      {/* ── 1. Two equal halves ── */}
      <h6 className="text-muted mb-1">1. Two halves — col-12 col-md-6</h6>
      <div className="row g-2 mb-4">
        <div className="col-12 col-md-6" style={{ background: "#cfe2ff", padding: "1rem" }}>Left half</div>
        <div className="col-12 col-md-6" style={{ background: "#d1e7dd", padding: "1rem" }}>Right half</div>
      </div>
 
      {/* ── 2. Three equal thirds ── */}
      <h6 className="text-muted mb-1">2. Three thirds — col-12 col-lg-4</h6>
      <div className="row g-2 mb-4">
        <div className="col-12 col-lg-4" style={{ background: "#fff3cd", padding: "1rem" }}>One third</div>
        <div className="col-12 col-lg-4" style={{ background: "#f8d7da", padding: "1rem" }}>One third</div>
        <div className="col-12 col-lg-4" style={{ background: "#d1e7dd", padding: "1rem" }}>One third</div>
      </div>
 
      {/* ── 3. Four equal quarters ── */}
      <h6 className="text-muted mb-1">3. Four quarters — col-12 col-sm-6 col-lg-3</h6>
      <div className="row g-2 mb-4">
        {["#cfe2ff", "#d1e7dd", "#fff3cd", "#f8d7da"].map((bg, i) => (
          <div key={i} className="col-12 col-sm-6 col-lg-3" style={{ background: bg, padding: "1rem" }}>
            Quarter {i + 1}
          </div>
        ))}
      </div>
 
      {/* ── 4. Sidebar + main content (1/3 + 2/3) ── */}
      <h6 className="text-muted mb-1">4. Sidebar + main — col-12 col-md-4 / col-md-8</h6>
      <div className="row g-2 mb-4">
        <div className="col-12 col-md-4" style={{ background: "#e2d9f3", padding: "1rem" }}>Sidebar (col-4)</div>
        <div className="col-12 col-md-8" style={{ background: "#fde8d8", padding: "1rem" }}>Main content (col-8)</div>
      </div>
 
      {/* ── 5. Wide main + narrow sidebar (2/3 + 1/3) ── */}
      <h6 className="text-muted mb-1">5. Main + right sidebar — col-md-8 / col-md-4</h6>
      <div className="row g-2 mb-4">
        <div className="col-12 col-md-8" style={{ background: "#d4edda", padding: "1rem" }}>Main (col-8)</div>
        <div className="col-12 col-md-4" style={{ background: "#ffeeba", padding: "1rem" }}>Right sidebar (col-4)</div>
      </div>
 
      {/* ── 6. Nested grid (vertical + horizontal split) ── */}
      <h6 className="text-muted mb-1">6. Nested — sidebar + (2×2 grid inside main)</h6>
      <div className="row g-2 mb-4">
        <div className="col-12 col-md-3" style={{ background: "#e2d9f3", padding: "1rem" }}>Sidebar</div>
        <div className="col-12 col-md-9">
          <div className="row g-2">
            <div className="col-6" style={{ background: "#cfe2ff", padding: "1rem" }}>Top-left</div>
            <div className="col-6" style={{ background: "#d1e7dd", padding: "1rem" }}>Top-right</div>
            <div className="col-6" style={{ background: "#fff3cd", padding: "1rem" }}>Bottom-left</div>
            <div className="col-6" style={{ background: "#f8d7da", padding: "1rem" }}>Bottom-right</div>
          </div>
        </div>
      </div>
 
     

      {/* ── 7. Offset columns ── */}
      <h6 className="text-muted mb-1">7. Offset — col-md-6 offset-md-3 (centred)</h6>
      <div className="row g-2 mb-4">
        <div className="col-12 col-md-6 offset-md-3" style={{ background: "#cfe2ff", padding: "1rem" }}>
          Centred with offset-md-3
        </div>
      </div>
 
      {/* ── 8. Auto-width columns ── */}
      <h6 className="text-muted mb-1">8. Auto-width — col (shares remaining space equally)</h6>
      <div className="row g-2 mb-4">
        <div className="col-3" style={{ background: "#d1e7dd", padding: "1rem" }}>Fixed col-3</div>
        <div className="col"   style={{ background: "#cfe2ff", padding: "1rem" }}>Auto</div>
        <div className="col"   style={{ background: "#fff3cd", padding: "1rem" }}>Auto</div>
      </div>
 
      {/* ── 9. Full-width header + 3 cols + full-width footer ── */}
      <h6 className="text-muted mb-1">9. Full layout — header / 3-col body / footer</h6>
      <div className="row g-2">
        <div className="col-12" style={{ background: "#343a40", color: "#fff", padding: "1rem" }}>Header (col-12)</div>
        <div className="col-12 col-md-4" style={{ background: "#e2d9f3", padding: "1rem" }}>Col A</div>
        <div className="col-12 col-md-4" style={{ background: "#fde8d8", padding: "1rem" }}>Col B</div>
        <div className="col-12 col-md-4" style={{ background: "#d4edda", padding: "1rem" }}>Col C</div>
        <div className="col-12" style={{ background: "#343a40", color: "#fff", padding: "1rem" }}>Footer (col-12)</div>
      </div>
 
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// CONCEPT 4: SPACING — margin and padding
// m = margin,  p = padding
// t = top, b = bottom, s = start (left), e = end (right)
// x = left + right,  y = top + bottom
// Numbers go from 0 (none) to 5 (large), or "auto"
//
// Examples:
//   mt-3  = margin-top large
//   px-2  = padding left and right small
//   mb-0  = margin-bottom zero
//   mx-auto = center horizontally
// ─────────────────────────────────────────────────────────────
export function Bootstrap_Spacing() {
  return (
    <div className="container">

      {/* margin between boxes */}
      <div className="mb-1" style={{ background: "#f8d7da" }}>mb-1 — small margin below</div>
      <div className="mb-3" style={{ background: "#fff3cd" }}>mb-3 — medium margin below</div>
      <div className="mb-5" style={{ background: "#d1e7dd" }}>mb-5 — large margin below</div>

      {/* padding inside a box */}
      <div className="p-1" style={{ background: "#cfe2ff" }}>p-1 — small padding inside</div>
      <div className="p-3 mt-3" style={{ background: "#cfe2ff" }}>p-3 — medium padding inside</div>
      <div className="p-5 mt-5" style={{ background: "#cfe2ff" }}>p-5 — large padding inside</div>

      {/* centering a fixed-width box horizontally */}
      <div className="mx-auto mt-3" style={{ background: "#e2e3e5", width: 200}}>
        mx-auto — horizontally centered
      </div>

    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// CONCEPT 5: TEXT UTILITIES
// Control alignment, weight, style, and color of text.
// ─────────────────────────────────────────────────────────────
export function Bootstrap_Text() {
  return (
    <div className="container">

      {/* alignment */}
      <p className="text-start">text-start — left aligned</p>
      <p className="text-center">text-center — centered</p>
      <p className="text-end">text-end — right aligned</p>

      {/* weight and style */}
      <p className="fw-bold">fw-bold — bold text</p>
      <p className="fw-light">fw-light — light text</p>
      <p className="fst-italic">fst-italic — italic text</p>
      <p className="text-decoration-underline">text-decoration-underline</p>

      {/* color */}
      <p className="text-primary">text-primary — blue</p>
      <p className="text-danger">text-danger — red</p>
      <p className="text-success">text-success — green</p>
      <p className="text-warning">text-warning — yellow</p>
      <p className="text-muted">text-muted — gray</p>

    </div>
  );
}


// ─────────────────────────────────────────────────────────────
// CONCEPT 6: BACKGROUND COLORS
// Use bg-* classes to set background color.
// Pair with text-white or text-dark for readable text.
// ─────────────────────────────────────────────────────────────
export function Bootstrap_BackgroundColors() {
  return (
    <div className="container">
      <div className="bg-primary text-white p-2 mb-1">bg-primary</div>
      <div className="bg-secondary text-white p-2 mb-1">bg-secondary</div>
      <div className="bg-success text-white p-2 mb-1">bg-success</div>
      <div className="bg-danger text-white p-2 mb-1">bg-danger</div>
      <div className="bg-warning text-dark p-2 mb-1">bg-warning</div>
      <div className="bg-info text-dark p-2 mb-1">bg-info</div>
      <div className="bg-light text-dark p-2 mb-1">bg-light</div>
      <div className="bg-dark text-white p-2 mb-1">bg-dark</div>
    </div>
  );
}


// ─────────────────────────────────────────────────────────────
// CONCEPT 7: BUTTONS
// btn is the base class. Add btn-{color} for the style.
// btn-sm = small, btn-lg = large
// btn-outline-{color} = transparent with a colored border
// disabled makes it unclickable
// ─────────────────────────────────────────────────────────────
export function Bootstrap_Buttons() {
  return (
    <div className="container">

      {/* solid buttons */}
      <button className="btn btn-primary me-2">btn-primary</button>
      <button className="btn btn-secondary me-2">btn-secondary</button>
      <button className="btn btn-success me-2">btn-success</button>
      <button className="btn btn-danger me-2">btn-danger</button>
      <button className="btn btn-warning me-2">btn-warning</button>

      <br /><br />

      {/* outline buttons — transparent background */}
      <button className="btn btn-outline-primary me-2">outline-primary</button>
      <button className="btn btn-outline-danger me-2">outline-danger</button>
      <button className="btn btn-outline-success me-2">outline-success</button>

      <br /><br />

      {/* sizes */}
      <button className="btn btn-primary btn-sm me-2">btn-sm (small)</button>
      <button className="btn btn<Bootstrap_ResponsiveGrid />-primary me-2">default size</button>
      <button className="btn btn-primary btn-lg me-2">btn-lg (large)</button>

      <br /><br />

      {/* disabled */}
      <button className="btn btn-primary" disabled>disabled button</button>

    </div>
  );
}


// ─────────────────────────────────────────────────────────────
// CONCEPT 8: ALERTS
// Show a colored message box.
// Use alert-{color} to pick the style.
// ─────────────────────────────────────────────────────────────
export function Bootstrap_Alerts() {
  return (
    <div className="container">
      <div className="alert alert-primary">alert-primary — info message</div>
      <div className="alert alert-success">alert-success — something went well</div>
      <div className="alert alert-danger">alert-danger — something went wrong</div>
      <div className="alert alert-warning">alert-warning — be careful</div>
      <div className="alert alert-info">alert-info — heads up</div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// CONCEPT 9: BADGES
// Small labels you attach to text, buttons, or headings.
// bg-{color} sets the badge color.
// rounded-pill makes it fully rounded (pill shape).
// ─────────────────────────────────────────────────────────────
export function Bootstrap_Badges() {
  return (
    <div className="container">

      {/* badge next to a heading */}
      <h4>Inbox <span className="badge bg-danger">5</span></h4>
      <h4>Updates <span className="badge bg-primary">New</span></h4>

      {/* different colors */}
      <span className="badge bg-success me-1">Success</span>
      <span className="badge bg-warning text-dark me-1">Warning</span>
      <span className="badge bg-secondary me-1">Secondary</span>

      {/* pill shape */}
      <span className="badge bg-primary rounded-pill me-1">Pill badge</span>

    </div>
  );
}


// ─────────────────────────────────────────────────────────────
// CONCEPT 10: CARDS
// A card is a box with a border and optional sections:
//   card-body  = the main content area
//   card-title = a heading inside the card
//   card-text  = paragraph text
//   card-img-top = image at the top of the card
// ─────────────────────────────────────────────────────────────
export function Bootstrap_Cards() {
  return (
    <div className="container">
      <div className="row">
        {/* basic card */}
        <div className="col-md-3">
          <div className="card" >
            <div className="card-body">
              <h5 className="card-title">Card title</h5>
              <p className="card-text">Some quick example text inside the card body.</p>
              <button className="btn btn-primary">Go somewhere</button>
            </div>
          </div>
        </div>

        {/* card with a colored header */}
        <div className="col-md-3" >
          <div className="card">
            <div className="card-header bg-success text-white">Featured</div>
            <div className="card-body">
              <h5 className="card-title">Special card</h5>
              <p className="card-text">This card has a colored header.</p>
            </div>
          </div>
        </div>

        {/* card with footer */}
        <div className="col-md-3">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Card with footer</h5>
              <p className="card-text">Main content goes here.</p>
            </div>
            <div className="card-footer text-muted">Last updated 3 mins ago</div>
          </div>
        </div>

        {/* card with image placeholder */}
        <div className="col-md-3 ">
          <div className="card">
            <img
              src="https://placehold.co/400x200"
              className="card-img-top"
              alt="placeholder"
            />
            <div className="card-body">
              <h5>Adam</h5>
              <p className="card-text">Some quick example text below the image.</p>
              <button className="btn btn-primary">Learn more</button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}


// ─────────────────────────────────────────────────────────────
// CONCEPT 11: FLEXBOX UTILITIES
// d-flex turns any div into a flexbox container.
// Then use justify-content-* and align-items-* to position children.
//
// justify-content controls horizontal (main axis):
//   start | center | end | between | around | evenly
//
// align-items controls vertical (cross axis):
//   start | center | end | stretch
// ─────────────────────────────────────────────────────────────
export function Bootstrap_Flexbox() {
  const box = (label, color) => (
    <div style={{ background: color, padding: "8px 16px", borderRadius: 4 }}>{label}</div>
  );

  return (
    <div className="container">

      {/* spread items apart */}
      <p className="fw-bold mb-1">justify-content-between</p>
      <div className="d-flex justify-content-between mb-3" style={{ background: "#f0f0f0", padding: 8 }}>
        {box("A", "#cfe2ff")}
        {box("B", "#d1e7dd")}
        {box("C", "#fff3cd")}
      </div>

      {/* center everything */}
      <p className="fw-bold mb-1">justify-content-center</p>
      <div className="d-flex justify-content-center gap-2 mb-3" style={{ background: "#f0f0f0", padding: 8 }}>
        {box("A", "#cfe2ff")}
        {box("B", "#d1e7dd")}
        {box("C", "#fff3cd")}
      </div>

      {/* align items to center vertically */}
      <p className="fw-bold mb-1">align-items-center (different heights)</p>
      <div className="d-flex align-items-center gap-2" style={{ background: "#f0f0f0", padding: 8, height: 80 }}>
        <div style={{ background: "#cfe2ff", padding: "4px 12px" }}>Short</div>
        <div style={{ background: "#d1e7dd", padding: "20px 12px" }}>Tall</div>
        <div style={{ background: "#fff3cd", padding: "4px 12px" }}>Short</div>
      </div>

    </div>
  );
}


// ─────────────────────────────────────────────────────────────
// CONCEPT 12: DISPLAY UTILITIES
// Control whether something is visible or how it lays out.
//
// d-none   = display: none  (hidden)
// d-block  = display: block
// d-inline = display: inline
// d-flex   = display: flex
//
// You can combine with breakpoints:
// d-none d-md-block = hidden on mobile, visible on medium+
// ─────────────────────────────────────────────────────────────
export function Bootstrap_Display() {
  return (
    <div className="container">
      <div className="d-block bg-primary text-white p-2 mb-2">d-block</div>
      <span className="d-inline bg-success text-white p-2 me-2">d-inline</span>
      <span className="d-inline bg-warning text-dark p-2">d-inline</span>
      <div className="d-none">
        You cannot see me — I have d-none (display: none)
      </div>
      <p className="mt-2 text-muted">
        (The d-none element above is hidden — it exists in the DOM but is not rendered)
      </p>
    </div>
  );
}


// ─────────────────────────────────────────────────────────────
// CONCEPT 13: BORDERS AND ROUNDED CORNERS
// border           = adds a border on all sides
// border-top, border-bottom, border-start, border-end
// border-{color}   = sets border color
// rounded          = small corner radius
// rounded-circle   = turns element into a circle
// rounded-pill     = fully rounded sides (for pills/tags)
// ─────────────────────────────────────────────────────────────
export function Bootstrap_Borders() {
  const box = { width: 80, height: 80, display: "inline-flex", alignItems: "center", justifyContent: "center", background: "#cfe2ff", margin: 8, fontSize: 12 };

  return (
    <div className="container">
      <div className="border p-3 mb-2" style={{ display: "inline-block" }}>border</div>
      <div className="border border-danger p-3 mb-2 ms-2" style={{ display: "inline-block" }}>border-danger</div>
      <div className="border-start border-primary border-3 ps-3 mb-2">border-start (left only)</div>

      <div className="d-flex flex-wrap">
        <div style={box} className="border">default</div>
        <div style={box} className="border rounded">rounded</div>
        <div style={box} className="border rounded-3">rounded-3</div>
        <div style={box} className="border rounded-circle">circle</div>
        <div style={{ ...box, width: 120 }} className="border rounded-pill">pill</div>
      </div>
    </div>
  );
}


// ─────────────────────────────────────────────────────────────
// CONCEPT 14: TABLES
// table         = base table style (just structure)
// table-striped = alternating row colors
// table-bordered = borders on all cells
// table-hover   = highlight row on hover
// table-sm      = tighter padding
// ─────────────────────────────────────────────────────────────
export function Bootstrap_Tables() {
  const rows = [
    { name: "Alice", role: "Designer", city: "Paris" },
    { name: "Bob", role: "Developer", city: "Berlin" },
    { name: "Carol", role: "Manager", city: "Tokyo" },
  ];

  return (
    <div className="container">
      <table className="table table-striped table-bordered table-hover">
        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Role</th>
            <th>City</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name}>
              <td>{r.name}</td>
              <td>{r.role}</td>
              <td>{r.city}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}


// ─────────────────────────────────────────────────────────────
// CONCEPT 15: FORMS
// form-label     = label styling
// form-control   = styled input / textarea
// form-select    = styled dropdown
// form-check     = checkbox or radio wrapper
// ─────────────────────────────────────────────────────────────
export function Bootstrap_Forms() {
  return (
    <div className="container" style={{ maxWidth: 480 }}>

      {/* text input */}
      <div className="mb-3">
        <label className="form-label">Email address</label>
        <input type="email" className="form-control" placeholder="you@example.com" />
      </div>

      {/* password */}
      <div className="mb-3">
        <label className="form-label">Password</label>
        <input type="password" className="form-control" placeholder="••••••••" />
      </div>

      {/* dropdown */}
      <div className="mb-3">
        <label className="form-label">Country</label>
        <select className="form-select">
          <option>Canada</option>
          <option>France</option>
          <option>Japan</option>
        </select>
      </div>

      {/* textarea */}
      <div className="mb-3">
        <label className="form-label">Message</label>
        <textarea className="form-control" rows={3} placeholder="Write something..." />
      </div>

      {/* checkbox */}
      <div className="form-check mb-3">
        <input className="form-check-input" type="checkbox" id="agree" />
        <label className="form-check-label" htmlFor="agree">I agree to the terms</label>
      </div>

      <button className="btn btn-primary">Submit</button>

    </div>
  );
}
