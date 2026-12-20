import CodeBlock from "../../UI/CodeBlock";
import FloatingMenu from "../../UI/FloatingMenu";
import Callout from "../../UI/Callout";
import DataTable from "../../UI/DataTable";

function BigHeadTutorial() {
  document.documentElement.classList.toggle("dark", true);

  const sections = [
    { id: "introduction", title: "Introduction" },
    { id: "setup", title: "Project Setup" },
    { id: "dependencies", title: "Dependencies" },
    { id: "model", title: "Importing the 3D Model" },
    { id: "scene", title: "Creating the Scene" },
    { id: "controls", title: "Leva Controls" },
    { id: "movement", title: "Cursor Tracking" },
    { id: "outline", title: "Outline Effect" },
    { id: "conclusion", title: "Conclusion" },
  ];
  return (
    <>
      {" "}
      <FloatingMenu sections={sections} />
      {/* Tailwind se mantiene aquí: layout responsive (md:) y max-w-250 */}
      <section
        id="projects/big-head/tutorial"
        className="pt-10 pb-20 px-4 md:px-20 relative min-h-screen w-full max-w-250 code-section"
      >
        {/* Introduction */}
        <div id="introduction">
          <h1 className="section-title">BIG HEAD.</h1>

          <p className="tut-p">
            Have you ever felt like something was watching you?
          </p>

          <p className="tut-p">
            When you're online, it's hard to ignore the fact that many platforms
            collect information about us as users. However, none of them has
            been as obvious about it as Big Head.
          </p>

          <p className="tut-p">
            Well, it doesn't collect your information, but it does follow you
            everywhere!
          </p>

          <p className="tut-p">
            <span className="tut-label--bold">Big Head</span> is an experimental
            3D modeling and web interaction project. It consists of a 3D head
            that follows the cursor as it moves across the screen.
          </p>

          <p className="tut-p">
            In this tutorial, we'll break down the code step by step so you can
            create your own Big Head.
          </p>

          <p className="tut-p tut-p--lg">
            You'll see that it's not that complicated.
          </p>

          <hr className="tut-divider" />
        </div>

        {/* 1. Setup */}
        <div id="setup">
          <h2 className="code-subtitle">1. Setup</h2>

          <p className="tut-p">
            To build this project, we'll use React together with{" "}
            <span className="tut-label--bold">React Three Fiber (R3F)</span> to
            render our 3D model.
          </p>

          <p className="tut-p tut-p--lg">
            We could build it using{" "}
            <span className="tut-label--bold">Three.js</span> and{" "}
            <span className="tut-label--bold">Vanilla JavaScript</span>.
            However, React Three Fiber makes our work as developers much easier
            because it allows us to use React components and tools to build and
            control 3D scenes.
          </p>

          <h3 className="tut-h3">
            1.1. Create a React application with Vite and NPM
          </h3>

          <p className="tut-p">
            <span className="tut-label--bold">Vite</span> is a frontend
            development tool that supports multiple frameworks. I recommend it
            because it allows us to start a local development server quickly and
            requires very little configuration to get started.
          </p>

          <p className="tut-p tut-p--sm">
            First, open your terminal and run the following command:
          </p>

          <CodeBlock lang="jsx">npm create vite@latest</CodeBlock>

          <Callout title="IMPORTANT">
            <p className="tut-callout__text">
              If you don't have npm installed yet, you must first download and
              install Node.js, which includes npm.
            </p>
            <a
              href="https://docs.npmjs.com/downloading-and-installing-node-js-and-npm"
              target="_blank"
              rel="noreferrer"
              className="tut-link"
            >
              Download and install Node.js and npm
            </a>
          </Callout>

          <p className="tut-p">
            The first time you run this command, the terminal may ask whether
            you want to install the package required to create the project:
          </p>

          <CodeBlock lang="jsx">{`Need to install the following packages:
    create-vite@latest
Ok to proceed? (y)`}</CodeBlock>

          <p className="tut-p">
            Type <span className="tut-key">y</span> and press{" "}
            <span className="tut-key">Enter</span>.
          </p>

          <p className="tut-p">
            Next, Vite will ask you to choose a name for your project. This name
            will also be used to create the project folder.
          </p>

          <CodeBlock lang="jsx">{`◆ Project name:
│ vite-project
└`}</CodeBlock>

          <p className="tut-p">
            You can use any name you like. For this tutorial, we'll use:
          </p>

          <CodeBlock lang="jsx">big-head</CodeBlock>

          <h3 className="tut-h3">Select a framework</h3>

          <p className="tut-p">
            Next, Vite will ask which framework you want to use:
          </p>

          <CodeBlock lang="jsx">{`◆ Select a framework:
│ ○ Vanilla
│ ○ Vue
│ ● React
│ ○ Preact
│ ○ Lit
│ ○ Svelte
│ ○ Solid
│ ○ Others
└`}</CodeBlock>

          <p className="tut-p">
            Use the <span className="tut-key">arrow keys</span> to select{" "}
            <span className="tut-label--bold">React</span> and press{" "}
            <span className="tut-key">Enter</span>.
          </p>

          <h3 className="tut-h3">Select a variant</h3>

          <p className="tut-p">Next, select the language we'll use:</p>

          <CodeBlock lang="jsx">{`◇ Select a variant:
│ JavaScript`}</CodeBlock>

          <p className="tut-p">
            For this project, we'll use{" "}
            <span className="tut-label--bold">JavaScript</span>.
          </p>

          <h3 className="tut-h3">Select a linter</h3>

          <p className="tut-p">
            Depending on your version of Vite, you may also be asked which code
            analysis tool you want to use.
          </p>

          <p className="tut-p">
            A <span className="tut-label--bold">linter</span> is a tool that
            detects syntax errors and potential bad practices without having to
            run our code.
          </p>

          <p className="tut-p">
            For this project, I'll use <span className="tut-key">ESLint</span> ,
            but you can choose whichever tool you prefer.
          </p>

          <p className="tut-p">
            Finally, Vite may ask whether you want to install the dependencies
            and run the project immediately:
          </p>

          <CodeBlock lang="jsx">{`◆ Install with npm and start now?
│ ● Yes / ○ No
└`}</CodeBlock>

          <p className="tut-p tut-p--lg">
            You can select Yes so Vite can install everything automatically.
          </p>

          <h3 className="tut-h3">1.2. Start the local development server</h3>

          <p className="tut-p">
            Once the project has been created, Vite will display a message
            similar to this:
          </p>

          <CodeBlock lang="jsx">{`VITE ready in 679 ms

➜ Local: http://localhost:5173/
➜ Network: use --host to expose
➜ press h + enter to show help`}</CodeBlock>

          <p className="tut-p">
            This means our local development server is running.
          </p>

          <p className="tut-p tut-p--lg">
            Simply copy the address shown next to{" "}
            <span className="tut-label--bold">Local</span> and open it in your
            browser. Our <span className="tut-label--bold">React</span>{" "}
            application is now running!
          </p>

          <h3 className="tut-h3">1.3. Install the dependencies</h3>

          <p className="tut-p">
            Now we need to install the libraries we'll use to build our project.
          </p>

          <p className="tut-p tut-p--sm">
            In the terminal, first navigate to the{" "}
            <span className="tut-key">project folder</span> :
          </p>

          <CodeBlock lang="jsx">cd big-head</CodeBlock>

          <p className="tut-p tut-p--sm">Then install the dependencies:</p>

          <CodeBlock lang="jsx">
            npm install three @react-three/fiber @react-three/drei leva
          </CodeBlock>

          <p className="tut-p tut-p--sm">These are the tools we'll use:</p>

          <DataTable
            headers={["Library", "Purpose"]}
            rows={[
              ["three", "The main library for working with 3D graphics."],
              [
                "@react-three/fiber",
                "Allows us to build Three.js scenes using React.",
              ],
              [
                "@react-three/drei",
                "Provides additional components and tools for R3F.",
              ],
              [
                "leva",
                "Provides a graphical interface for changing values during development.",
              ],
            ]}
          />

          <h3 className="tut-h3">1.4. Organize our project</h3>

          <p className="tut-p">
            After installing the dependencies, our project should have an
            initial structure similar to this:
          </p>

          <CodeBlock lang="jsx">{`big-head/
│
├── node_modules/
├── public/
├── src/
│   ├── assets/
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js`}</CodeBlock>

          <p className="tut-p">
            To get started, we can remove the demo files and components that
            Vite generates automatically.
          </p>

          <p className="tut-label">Delete:</p>

          <ul className="tut-list tut-list--sm">
            <li>
              The <code>assets</code> folder inside <code>src</code>.
            </li>
            <li>
              The <code>App.css</code> file.
            </li>
            <li>
              The contents of <code>App.jsx</code>.
            </li>
            <li>
              The contents of <code>index.css</code>.
            </li>
          </ul>

          <p className="tut-p">Our structure will look like this:</p>

          <CodeBlock lang="jsx">{`big-head/
│
├── public/
├── src/
│   ├── App.jsx
│   ├── NewScene.jsx
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js`}</CodeBlock>

          <p className="tut-p tut-p--lg">
            We'll also use the <code>public</code> folder to store our 3D model
            and the files needed to decode it.
          </p>

          <h3 className="tut-h3">1.5. Configure the main files</h3>

          <p className="tut-p">
            We'll start with <code>main.jsx</code>, which is the entry point of
            our React application.
          </p>

          <CodeBlock lang="jsx">{`import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);`}</CodeBlock>

          <p className="tut-p">
            Here, we're using <code>createRoot</code> to create the root of our
            React application and render the main <code>App</code> component.
          </p>

          <p className="tut-p">
            For now, our <code>App.jsx</code> will contain something simple:
          </p>

          <CodeBlock lang="jsx">{`function App() {
  return (
    <>
      <h1>Hello World</h1>
    </>
  );
}

export default App;`}</CodeBlock>

          <p className="tut-p tut-p--lg">
            Finally, we'll leave <code>index.css</code> empty so we can start
            without any additional styles.
          </p>

          <hr className="tut-divider" />
        </div>
        <div id="dependencies">
          {/* 2. Import our 3D model */}
          <h2 className="code-subtitle">2. Import our 3D model</h2>

          <p className="tut-p">
            The first thing we'll do is import the 3D model we'll use in our
            project.
          </p>

          <p className="tut-p">
            For this demonstration, you can download the model provided for this
            tutorial, although you can use any 3D model you like.
          </p>

          <p className="tut-p tut-p--lg">
            Our model uses Draco compression, so we'll need to configure two
            loaders to load it correctly.
          </p>

          <h3 className="tut-h3">2.1. What is Draco?</h3>

          <p className="tut-p">
            Draco is a compression technology developed by Google. It is
            designed to reduce the size of 3D geometries and models.
          </p>

          <p className="tut-p">
            This is especially useful for web and mobile applications, where we
            want to reduce the amount of data that needs to be downloaded.
          </p>

          <Callout title="NOTE">
            <p className="tut-callout__text">
              Although we're using Draco in this project, compressing our models
              isn't always necessary.
            </p>
            <p className="tut-callout__text">
              Decoding requires processing resources from the computer and can
              add loading time. If our model is already small—for example,
              around 100 KB—using only <code>GLTFLoader</code> may be enough.
            </p>
          </Callout>

          <h3 className="tut-h3">2.2. Import the loaders</h3>

          <p className="tut-p">First, import the required classes:</p>

          <CodeBlock lang="jsx">{`import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";`}</CodeBlock>

          <p className="tut-p">
            <span className="tut-label--bold">GLTFLoader</span> is responsible
            for loading files in the GLTF or GLB format.
          </p>

          <p className="tut-p">
            <span className="tut-label--bold">DRACOLoader</span> allows us to
            decode geometries that use Draco compression.
          </p>

          <p className="tut-p">
            We also need to import some tools from React Three Fiber and
            Three.js:
          </p>

          <CodeBlock lang="jsx">{`import { useLoader, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";`}</CodeBlock>

          <p className="tut-p tut-p--lg">
            We'll explain what each of these does later.
          </p>

          <h3 className="tut-h3">2.3. Organize the model files</h3>

          <p className="tut-p">
            Place your 3D model inside the <code>public</code> folder.
          </p>

          <p className="tut-p">Your file structure should look like this:</p>

          <CodeBlock lang="jsx">{`public/
│
├── Big_Head_Model.glb
│
└── draco/
    ├── draco_decoder.wasm
    ├── draco_wasm_wrapper.js
    └── draco_decoder.js`}</CodeBlock>

          <p className="tut-p">
            We also need to copy the Draco decoder files we'll use to decode our
            model.
          </p>

          <p className="tut-p">
            You can find these files inside Three.js dependencies, at the
            following path:
          </p>

          <CodeBlock lang="jsx">
            node_modules/three/examples/jsm/libs/draco/
          </CodeBlock>

          <Callout title="IMPORTANT">
            <p className="tut-callout__text">
              Do not move or modify the original Draco folder inside{" "}
              <code>node_modules</code>. Simply copy the <code>draco</code>{" "}
              folder and paste it inside <code>public</code> so we can access
              its files through a relative path in our project.
            </p>
          </Callout>

          <p className="tut-p">
            This way, when we configure our <code>DRACOLoader</code>, we can
            tell it where to find the files needed to decode the model:
          </p>

          <CodeBlock lang="jsx">{`dracoLoader.setDecoderPath("./draco/");`}</CodeBlock>

          <p className="tut-p tut-p--lg">
            <span className="tut-label--bold">Note:</span> Make sure to use the
            decoder files included with the version of Three.js installed in
            your project to maintain compatibility.
          </p>

          <hr className="tut-divider" />
        </div>

        <div id="model">
          {/* 3. Create our 3D scene */}
          <h2 className="code-subtitle">3. Create our 3D scene</h2>

          <p className="tut-p">
            Now that we have our model and dependencies installed, we'll create
            the component responsible for rendering our scene.
          </p>

          <p className="tut-p">
            Before writing our code, let's import the tools we'll need:
          </p>

          <CodeBlock lang="jsx">{`import { Center } from "@react-three/drei";
import { useLoader, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { useControls } from "leva";`}</CodeBlock>

          <p className="tut-p">Each of these tools has a specific purpose:</p>

          <ul className="tut-list">
            <li>
              <code>Center</code>: allows us to center 3D objects using their
              bounding box.
            </li>
            <li>
              <code>useLoader</code>: allows us to load external resources, such
              as 3D models.
            </li>
            <li>
              <code>useFrame</code>: runs code on every rendered frame.
            </li>
            <li>
              <code>useRef</code>: allows us to store a reference to an object.
            </li>
            <li>
              <code>THREE</code>: gives us access to Three.js functionality.
            </li>
            <li>
              <code>GLTFLoader</code>: loads our model.
            </li>
            <li>
              <code>DRACOLoader</code>: decodes the model.
            </li>
            <li>
              <code>useControls</code>: creates interactive controls with Leva.
            </li>
          </ul>

          <h3 className="tut-h3">3.1. Create a reference for our model</h3>

          <p className="tut-p">
            Inside our <code>App.jsx</code> component, we'll create a reference
            using <code>useRef</code>:
          </p>

          <CodeBlock lang="jsx">{`import { useRef } from "react";

// ...rest of the imports

function App() {
  const modelRef = useRef();

  // Rest of our component
}`}</CodeBlock>

          <p className="tut-p">
            <code>useRef</code> is a React Hook that allows us to store a
            mutable reference that persists between renders.
          </p>

          <p className="tut-p">
            In our case, we want to directly access one of the 3D groups in our
            scene so we can continuously modify its rotation.
          </p>

          <p className="tut-p">Why don't we use a regular variable?</p>

          <p className="tut-p">
            When React renders a component again, regular variables are created
            again. Also, changing a regular variable doesn't tell React that it
            needs to update the interface.
          </p>

          <p className="tut-p">
            On the other hand, constantly updating React state to control an
            animation can cause unnecessary renders. We want to avoid that,
            especially when we need to update the rotation of a 3D object many
            times per second.
          </p>

          <p className="tut-p">
            This is where <code>useRef</code> comes in: we can modify its{" "}
            <code>.current</code> property without triggering a new React render
            every time its value changes.
          </p>

          <p className="tut-p">
            Later, we'll connect this reference to one of our{" "}
            <code>&lt;primitive&gt;</code> elements using the <code>ref</code>{" "}
            attribute.
          </p>

          <p className="tut-p tut-p--lg">
            Don't worry if this doesn't make complete sense yet! We'll see it in
            action later.
          </p>

          <h3 className="tut-h3">3.2. Load our model with useLoader</h3>

          <p className="tut-p">
            Now we'll use <code>useLoader</code> to load our GLB file:
          </p>

          <CodeBlock lang="jsx">{`// Loaders
const model = useLoader(GLTFLoader, "./Big_Head_Model.glb", (loader) => {
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("./draco/");
  loader.setDRACOLoader(dracoLoader);
});`}</CodeBlock>

          <p className="tut-p">Don't panic just yet!</p>

          <p className="tut-p">Let's break this block down step by step.</p>

          <p className="tut-p tut-p--sm">First:</p>

          <CodeBlock lang="jsx">{`useLoader(GLTFLoader, "./Big_Head_Model.glb", ...)`}</CodeBlock>

          <p className="tut-p">
            We're telling React Three Fiber that we want to use{" "}
            <code>GLTFLoader</code> to load our model.
          </p>

          <p className="tut-p">
            The second argument, <code>"./Big_Head_Model.glb"</code>, is the
            file path.
          </p>

          <p className="tut-p">
            The third argument is a function that allows us to configure the
            loader before it loads the file.
          </p>

          <p className="tut-p">
            Inside this function, we create our <code>DRACOLoader</code>:
          </p>

          <CodeBlock lang="jsx">{`const dracoLoader = new DRACOLoader();`}</CodeBlock>

          <p className="tut-p">
            Next, we tell it where the files required to decode our model are
            located. This is where we refer to the <code>draco</code> folder we
            previously copied into <code>public</code>.
          </p>

          <CodeBlock lang="jsx">{`dracoLoader.setDecoderPath("./draco/");`}</CodeBlock>

          <p className="tut-p">
            With this instruction, we're telling <code>DRACOLoader</code> to
            look for the decoder files inside that folder. It can then use them
            to correctly decode our 3D model.
          </p>

          <p className="tut-p">Finally, we connect both loaders:</p>

          <CodeBlock lang="jsx">{`loader.setDRACOLoader(dracoLoader);`}</CodeBlock>

          <p className="tut-p">
            This way, when <code>GLTFLoader</code> finds a model compressed with
            Draco, it can use <code>DRACOLoader</code> to decode it correctly.
          </p>

          <p className="tut-p">
            The result of <code>useLoader</code> is stored in our{" "}
            <code>model</code> variable.
          </p>

          <p className="tut-p tut-p--lg">
            Our 3D model is now stored in a variable, but we still can't see it
            on the screen. To do that, we first need to build our scene.
          </p>

          <hr className="tut-divider" />
        </div>
        <div id="scene">
          {/* 4. Build our scene */}
          <h2 className="code-subtitle">4. Build our scene</h2>

          <p className="tut-p">
            Before we begin, we need to create a space where we can display our
            3D objects. For this, React Three Fiber provides the{" "}
            <code>Canvas</code> component.
          </p>

          <p className="tut-p">
            In our <code>main.jsx</code> file, import <code>Canvas</code> from
            the <code>@react-three/fiber</code> library:
          </p>

          <CodeBlock lang="jsx">{`import { Canvas } from "@react-three/fiber";`}</CodeBlock>

          <p className="tut-p">Now we can add it to our JSX:</p>

          <CodeBlock lang="jsx">{`createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Canvas>
      <App />
    </Canvas>
  </StrictMode>,
);`}</CodeBlock>

          <p className="tut-p tut-p--lg">
            <code>Canvas</code> is the component that creates and manages our
            Three.js scene. Inside it, we'll place the components and 3D objects
            we want to display.
          </p>

          <h3 className="tut-h3">4.1. Add our model</h3>

          <p className="tut-p">
            Now that our model is loaded, we can add it to the scene using the
            React Three Fiber component called <code>&lt;primitive&gt;</code>.
          </p>

          <p className="tut-p">
            Inside the <code>return</code> of our <code>App.jsx</code>{" "}
            component, add the following code:
          </p>

          <CodeBlock lang="jsx">{`function App() {
  //Loaders...

  return (
    <>
      <primitive object={model.scene} />
    </>
  );
}

export default App;`}</CodeBlock>

          <p className="tut-p">
            What does <code>primitive</code> do?
          </p>

          <p className="tut-p">
            <code>primitive</code> allows us to directly add an existing
            Three.js object to our React Three Fiber scene.
          </p>

          <p className="tut-p">
            In this case, we're using <code>model.scene</code>, which contains
            the main scene from our GLB file.
          </p>

          <p className="tut-p">
            And that's it! Our model should now appear on the screen.
          </p>

          <p className="tut-p">
            And with that, you should be able to see... a small black spot at
            the top of your screen.
          </p>

          <p className="tut-p tut-p--lg">
            Why? Because our object doesn't have any light sources yet.
          </p>

          <h3 className="tut-h3">4.2. Lighting</h3>

          <p className="tut-p">
            We'll start by adding an ambient light above our{" "}
            <code>primitive</code> component:
          </p>

          <CodeBlock lang="jsx">{`<ambientLight intensity={1} />`}</CodeBlock>

          <p className="tut-p">
            <code>ambientLight</code> provides general lighting to the objects
            in our scene.
          </p>

          <p className="tut-p">
            Unlike other light sources, it doesn't have a specific position or
            direction. Its light affects objects uniformly.
          </p>

          <p className="tut-p tut-p--lg">
            The <code>intensity</code> property controls the strength of this
            light. For now, we'll leave it at 1.
          </p>

          <h3 className="tut-h3">4.3. Adjust the size of our scene</h3>

          <p className="tut-p">
            Now we can see our object, but it's still just a small spot at the
            top of the screen.
          </p>

          <p className="tut-p">Why does this happen?</p>

          <p className="tut-p">
            By default, the R3F <code>Canvas</code> component gets its
            dimensions from its parent element. In our case, that element is{" "}
            <code>#root</code>.
          </p>

          <p className="tut-p">
            To fix this, we need to make <code>html</code>, <code>body</code>,
            and <code>#root</code> take up the entire available viewport.
          </p>

          <p className="tut-p">
            Add the following code to our <code>index.css</code> stylesheet:
          </p>

          <CodeBlock lang="jsx">{`html,
body,
#root {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
}`}</CodeBlock>

          <p className="tut-p">
            Finally, import our stylesheet into <code>main.jsx</code>:
          </p>

          <CodeBlock lang="jsx">{`import "./index.css";`}</CodeBlock>

          <p className="tut-p tut-p--lg">
            Now our <code>Canvas</code> should take up the entire screen, giving
            our object more room to be displayed.
          </p>

          <h3 className="tut-h3">4.4. Center our model</h3>

          <p className="tut-p">
            Even though we can now see our object, it may still not be centered
            correctly.
          </p>

          <p className="tut-p">
            When we import a 3D model from software such as Blender, its origin
            or pivot point may be offset to one side, too high, or too low. This
            can cause the model to appear outside the center of our scene when
            we load it.
          </p>

          <p className="tut-p">
            To fix this, we can use Drei's <code>Center</code> component.
          </p>

          <p className="tut-p tut-p--sm">First, import it:</p>

          <CodeBlock lang="jsx">{`import { Center } from "@react-three/drei";`}</CodeBlock>

          <p className="tut-p tut-p--sm">Then wrap our model with it:</p>

          <CodeBlock lang="jsx">{`<Center>
  <primitive object={model.scene} />
</Center>`}</CodeBlock>

          <p className="tut-p">
            What does <code>&lt;Center&gt;</code> do?
          </p>

          <p className="tut-p">
            Drei calculates the model's boundaries using a <em>Bounding Box</em>
            . This box allows it to determine how much space our object occupies
            along the three axes: X, Y, and Z.
          </p>

          <p className="tut-p">
            It then moves the model so that the center of the bounding box
            matches the origin of the scene, at coordinates{" "}
            <code>[0, 0, 0]</code>.
          </p>

          <p className="tut-p">
            This way, our model is centered inside the group.
          </p>

          <Callout title="NOTE">
            <p className="tut-callout__text">
              This issue can also be fixed directly in Blender or another 3D
              program by adjusting the model's origin before exporting it.
            </p>
          </Callout>

          <p className="tut-p tut-p--lg">
            Perfect! Now that our object is centered, we can continue adjusting
            its scale and rotation until we get the orientation we're looking
            for.
          </p>

          <hr className="tut-divider" />
        </div>
        <div id="controls">
          {/* 5. Create interactive controls with Leva */}
          <h2 className="code-subtitle">
            5. Create interactive controls with Leva
          </h2>

          <p className="tut-p">
            An important part of any project is being able to easily adjust and
            modify its parameters without constantly changing the code.
          </p>

          <p className="tut-p">
            For this, there are different <em>debugging</em> tools that allow us
            to modify values in real time and experiment with different
            configurations.
          </p>

          <p className="tut-p">
            In this project, we'll use{" "}
            <span className="tut-label--bold">Leva</span>, a library that
            provides a graphical interface for controlling and adjusting our
            scene's parameters directly from the browser. This means we won't
            have to manually modify the code every time we want to try something
            different.
          </p>

          <p className="tut-p tut-p--sm">
            In our project, we'll use it to control:
          </p>

          <ol className="tut-list tut-list--ordered tut-list--lg">
            <li>Cursor tracking.</li>
            <li>The position of our outline.</li>
            <li>The size of our model.</li>
            <li>The model's position and scale.</li>
          </ol>

          <h3 className="tut-h3">5.1. Rotate our model</h3>

          <p className="tut-p">
            Currently, our model is rotated and isn't facing directly forward.
          </p>

          <p className="tut-p">
            Before implementing cursor tracking, we need to adjust its initial
            rotation so that its face looks toward the camera.
          </p>

          <p className="tut-p">
            To do this, we'll create a slider using our Leva controls.
          </p>

          <p className="tut-p tut-p--sm">
            First, import Leva at the top of our <code>App.jsx</code> file:
          </p>

          <CodeBlock lang="jsx">{`import { useControls } from "leva";`}</CodeBlock>

          <p className="tut-p">
            Now we'll create a constant using object destructuring. I won't
            cover how destructuring works in this tutorial, but, in short, we'll
            store the object returned by <code>useControls</code> inside a
            variable.
          </p>

          <CodeBlock lang="jsx">{`const { rotation_y } = useControls({
  rotation_y: {
    value: 0,
    min: 0,
    max: 6.28,
    step: 0.01,
  },
});`}</CodeBlock>

          <p className="tut-p">
            We'll call our constant <code>rotation_y</code> and pass an object
            with the same name to <code>useControls</code>.
          </p>

          <p className="tut-p">
            This object contains four properties: <code>value</code>,{" "}
            <code>min</code>, <code>max</code>, and <code>step</code>.
          </p>

          <p className="tut-p">
            If we look at our screen now, we'll see a small slider in the
            upper-right corner.
          </p>

          <Callout title="IMPORTANT">
            <p className="tut-callout__text">
              One important thing to remember is that Three.js uses the Y axis
              as its vertical axis and the Z axis to represent depth. This is
              different from other 3D programs such as Blender, where the Z axis
              represents the vertical direction.
            </p>
          </Callout>

          <p className="tut-p">
            Before explaining the slider properties, we need to understand how
            rotation works in Three.js.
          </p>

          <p className="tut-p">
            In Three.js, angles are measured in radians instead of degrees. We
            can use the following formula to convert degrees to radians:
          </p>

          <CodeBlock lang="jsx">{`radians = degrees * (Math.PI / 180)`}</CodeBlock>

          <p className="tut-p">
            In our case, we want to rotate the model by 180 degrees, which is
            approximately 3.14 radians (π).
          </p>

          <p className="tut-p tut-p--sm">
            Therefore, we can modify the values of our control as follows:
          </p>

          <CodeBlock lang="jsx">{`rotation_y: {
  value: 3.14,
  min: 0,
  max: 6.28,
  step: 0.01,
},`}</CodeBlock>

          <p className="tut-p tut-p--sm">
            Each property has a specific purpose:
          </p>

          <DataTable
            headers={["Property", "Purpose"]}
            rows={[
              ["value", "The control's initial value."],
              ["min", "The minimum allowed value."],
              ["max", "The maximum allowed value."],
              [
                "step",
                "The amount by which the slider increases or decreases with each movement.",
              ],
            ]}
          />

          <p className="tut-p">
            <code>value</code> determines the initial value we want to use for
            our model.
          </p>

          <p className="tut-p">
            <code>min</code> and <code>max</code> set the slider's limits. In
            this case, we're using approximately 0 and 2π radians, which
            represents one full rotation.
          </p>

          <p className="tut-p">
            Finally, <code>step</code> determines how much the value increases
            or decreases each time we move the control.
          </p>

          <p className="tut-p">
            To use our slider, we need to assign the <code>rotation_y</code>{" "}
            constant to the <code>rotation-y</code> property of our model:
          </p>

          <CodeBlock lang="jsx">{`<primitive object={model.scene} rotation-y={rotation_y} />`}</CodeBlock>

          <p className="tut-p tut-p--lg">
            Now we can move the slider and adjust our model's initial
            orientation without manually changing the code.
          </p>

          <h3 className="tut-h3">
            5.2. Control the model's position and scale
          </h3>

          <p className="tut-p">
            Now we want to modify our model's position and scale. To do this, we
            can add more properties to our destructured object and create a
            group of controls for our model:
          </p>

          <CodeBlock lang="jsx">{`const { rotation_y, position_X, position_Y, position_Z, scale } = useControls(
  "Model Parameters",
  {
    rotation_y: {
      value: 3.14,
      min: 0,
      max: 6.28,
      step: 0.01,
    },
    position_X: {
      value: 0.03,
      min: -10,
      max: 10,
      step: 0.01,
    },
    position_Y: {
      value: 0,
      min: -10,
      max: 10,
      step: 0.01,
    },
    position_Z: {
      value: -1,
      min: -10,
      max: 10,
      step: 0.01,
    },
    scale: {
      value: 0.8,
      min: 0.1,
      max: 2,
      step: 0.01,
    },
  },
);`}</CodeBlock>

          <p className="tut-p">
            As you can see, before passing our controls object, we add another
            argument to <code>useControls</code>:{" "}
            <code>"Model Parameters"</code>.
          </p>

          <p className="tut-p">
            This will be the name of our group or folder inside Leva. It helps
            us keep our debugging panel organized, especially when we have many
            parameters to control.
          </p>

          <p className="tut-p">
            You can change the folder name and the initial values of each
            property to suit your needs. The values I'm providing are the ones
            that work best for my model, but feel free to experiment with the
            sliders until you find the configuration you like.
          </p>

          <p className="tut-p tut-p--sm">
            To control the model's position, we use three properties:
          </p>

          <ul className="tut-list">
            <li>
              <code>position_X</code>: horizontal position.
            </li>
            <li>
              <code>position_Y</code>: vertical position.
            </li>
            <li>
              <code>position_Z</code>: depth position.
            </li>
          </ul>

          <p className="tut-p">
            Instead of assigning each axis separately, we pass all three
            variables as an array to the <code>position</code> property:
          </p>

          <CodeBlock lang="jsx">{`position={[position_X, position_Y, position_Z]}`}</CodeBlock>

          <p className="tut-p">
            The additional <code>scale</code> property allows us to change the
            size of our model.
          </p>

          <p className="tut-p">
            Therefore, our code should look something like this:
          </p>

          <CodeBlock lang="jsx">{`<primitive
  object={model.scene}
  rotation-y={rotation_y}
  position={[position_X, position_Y, position_Z]}
  scale={scale}
/>`}</CodeBlock>

          <p className="tut-p tut-p--lg">
            Perfect! Now we can control our model's orientation, position, and
            scale directly from Leva.
          </p>

          <hr className="tut-divider" />
        </div>
        <div id="movement">
          {/* 6. Make Big Head follow the cursor */}
          <h2 className="code-subtitle">6. Make Big Head follow the cursor</h2>

          <p className="tut-p">
            We've reached the most interesting part of the project!
          </p>

          <p className="tut-p">
            Remember the <code>modelRef</code> variable we created earlier? Now
            it's time to use it.
          </p>

          <p className="tut-p tut-p--lg">
            We'll use <code>useFrame</code> to make our model follow the
            cursor's movement.
          </p>

          <h3 className="tut-h3">6.1. What is useFrame?</h3>

          <p className="tut-p">
            <code>useFrame</code> is a React Three Fiber Hook that runs a
            function on every rendered frame.
          </p>

          <p className="tut-p">
            For example, if our application runs at 60 FPS, this function will
            execute approximately 60 times per second.
          </p>

          <p className="tut-p">
            This allows us to continuously update our model's rotation without
            relying on React's usual rendering cycle.
          </p>

          <p className="tut-p tut-p--sm">
            First, we need to import <code>useFrame</code> from React Three
            Fiber:
          </p>

          <CodeBlock lang="jsx">{`import { useFrame } from "@react-three/fiber";`}</CodeBlock>

          <p className="tut-p tut-p--sm">
            Then, inside our <code>App</code> component, write:
          </p>

          <CodeBlock lang="jsx">{`useFrame((state) => {
  // Rest of the code...
});`}</CodeBlock>

          <p className="tut-p tut-p--lg">
            The <code>state</code> argument contains information about our
            scene, including the camera, renderer, and cursor position.
          </p>

          <h3 className="tut-h3">6.2. Get the cursor position</h3>

          <p className="tut-p">
            Inside <code>state</code>, we have a property called{" "}
            <code>pointer</code>.
          </p>

          <CodeBlock lang="jsx">{`state.pointer.x;
state.pointer.y;`}</CodeBlock>

          <p className="tut-p">
            These properties represent the horizontal and vertical position of
            the cursor.
          </p>

          <p className="tut-p">
            An important characteristic is that their values are normalized
            between <code>-1</code> and <code>1</code>.
          </p>

          <p className="tut-p tut-p--sm">
            This means we don't need to use the actual dimensions of our screen
            to calculate the position.
          </p>

          <DataTable
            headers={["Position", "Approximate value"]}
            monoColumn={1}
            rows={[
              ["Far left", "X = -1"],
              ["Far right", "X = 1"],
              ["Top", "Y = 1"],
              ["Bottom", "Y = -1"],
              ["Center", "X = 0, Y = 0"],
            ]}
          />

          <p className="tut-p tut-p--lg">
            This way, we can use the cursor coordinates directly to control our
            model's rotation.
          </p>

          <h3 className="tut-h3">6.3. Calculate the desired rotation</h3>

          <p className="tut-p">
            Now we'll convert the cursor position into rotation values.
          </p>

          <p className="tut-p">
            To do this, we assign the cursor coordinates to two new constants:
          </p>

          <CodeBlock lang="jsx">{`const targetRotY = state.pointer.x;
const targetRotX = state.pointer.y;`}</CodeBlock>

          <p className="tut-p">
            These values represent the rotation angles we want to reach on the Y
            and X axes, respectively.
          </p>

          <p className="tut-p tut-p--sm">Why do we use both axes?</p>

          <ul className="tut-list">
            <li>
              <span className="tut-label--bold">X axis:</span> allows us to tilt
              the head up and down.
            </li>
            <li>
              <span className="tut-label--bold">Y axis:</span> allows us to turn
              the head left and right.
            </li>
          </ul>

          <Callout title="IMPORTANT">
            <p className="tut-callout__text">
              It may seem a little confusing that moving the cursor horizontally
              affects the Y axis, while moving it vertically affects the X axis.
            </p>
            <p className="tut-callout__text">
              Although we know that the Y axis points upward, remember that
              we're talking about rotations, not positions.
            </p>
            <p className="tut-callout__text">
              To understand this better, imagine a stick passing horizontally
              through our model, from left to right. If we rotate that stick,
              the head will tilt up or down. This is what happens when we rotate
              an object around the X axis.
            </p>
            <p className="tut-callout__text">
              Similarly, when we rotate it around the Y axis, the head turns
              left or right.
            </p>
          </Callout>

          <h3 className="tut-h3">6.4. Check that our group exists</h3>

          <p className="tut-p">
            Before modifying the rotation, we need to check that our 3D object
            is already connected to the reference.
          </p>

          <p className="tut-p">
            Add the following line of code right after our <code>useFrame</code>{" "}
            call:
          </p>

          <CodeBlock lang="jsx">{`useFrame((state) => {
  if (!modelRef.current) return;

  // Rest of the code...
});`}</CodeBlock>

          <p className="tut-p">
            Remember that <code>modelRef</code> is our reference and{" "}
            <code>modelRef.current</code> contains the object it points to.
          </p>

          <p className="tut-p">
            The <code>!</code> symbol represents negation.
          </p>

          <p className="tut-p tut-p--xs">Therefore, this condition means:</p>

          <blockquote className="tut-quote">
            If we don't have access to the 3D group yet, exit this function
            execution.
          </blockquote>

          <p className="tut-p">
            This prevents us from trying to modify an object that isn't
            available yet.
          </p>

          <p className="tut-p">
            Now we can assign the rotation to our reference:
          </p>

          <CodeBlock lang="jsx">{`modelRef.current.rotation.y = targetRotY;
modelRef.current.rotation.x = targetRotX;`}</CodeBlock>

          <p className="tut-p tut-p--lg">
            And with that, we can already move our model using the cursor!
          </p>

          <h3 className="tut-h3">6.5. Two problems we need to fix</h3>

          <p className="tut-p">
            Now that we can rotate our model, we'll notice two problems.
          </p>

          <p className="tut-p">
            The first, and perhaps most obvious, is that our model has returned
            to its original position, with its forehead facing backward.
          </p>

          <p className="tut-p">
            It also rotates around its old origin point instead of rotating from
            the center of its head.
          </p>

          <p className="tut-p">
            The second problem is that we still can't control how much we want
            our model to rotate on either axis.
          </p>

          <p className="tut-p">
            Let's first fix the initial rotation and the origin point.
          </p>

          <p className="tut-p">
            Instead of assigning the reference directly to our{" "}
            <code>&lt;primitive&gt;</code>, we'll place a{" "}
            <code>&lt;group&gt;</code> around our model and assign the reference
            to that group.
          </p>

          <p className="tut-p">
            We'll also keep the <code>&lt;Center&gt;</code> component to center
            our model.
          </p>

          <p className="tut-p tut-p--sm">The structure will look like this:</p>

          <CodeBlock lang="jsx">{`<group ref={modelRef}>
  <Center>
    <primitive
      object={model.scene}
      rotation-y={rotation_y}
      position={[position_X, position_Y, position_Z]}
      scale={scale}
    />
  </Center>
</group>`}</CodeBlock>

          <p className="tut-p">
            This way, we use two different transformation groups:
          </p>

          <ul className="tut-list">
            <li>
              The <code>&lt;primitive&gt;</code> keeps the initial rotation that
              we control with our slider.
            </li>
            <li>
              The outer <code>&lt;group&gt;</code> receives the reference and
              controls the cursor movement.
            </li>
          </ul>

          <p className="tut-p">
            This prevents the two rotations from overwriting each other's
            values.
          </p>

          <p className="tut-p">
            In addition, <code>Center</code> moves the model so that its center
            matches the origin of the outer group. This allows us to use that
            group as the reference point for controlling cursor rotation.
          </p>

          <p className="tut-p">
            Our model should now keep its initial orientation and rotate around
            its center.
          </p>

          <p className="tut-p tut-p--lg">
            However, we still have a small problem: the X axis is inverted. In
            other words, when we move the cursor upward, the model seems to look
            downward, and when we move it downward, it looks upward. We'll fix
            this in the next section.
          </p>

          <h3 className="tut-h3">6.6. Intensity and Smoothness</h3>

          <p className="tut-p">
            When we move our model, what we're doing is assigning the current
            position of our cursor to the rotation axes of our reference.
          </p>

          <p className="tut-p">
            If you remember, the cursor coordinates range from <code>-1</code>{" "}
            to <code>1</code>. Therefore, our model can rotate within the same
            range on both axes.
          </p>

          <p className="tut-p">
            This is approximately 57.3 degrees in each direction if we use a
            range of one radian.
          </p>

          <p className="tut-p">
            We also have another issue: as mentioned earlier, when we move the
            cursor upward, <code>state.pointer.y</code> returns a positive
            value. However, to get the direction of movement we want, we need to
            invert that value.
          </p>

          <p className="tut-p">
            We can easily do this by changing the sign of our{" "}
            <code>targetRotX</code>.
          </p>

          <p className="tut-p">
            Now, to control how much our model can move with the cursor, we'll
            add two new debugging controls right before our{" "}
            <code>useFrame</code>.
          </p>

          <CodeBlock lang="jsx">{`const { intensity, smoothness } = useControls("Cursor Follow", {
  intensity: { value: 0.5, min: 0.1, max: 2, step: 0.1 },
  smoothness: { value: 0.2, min: 0.01, max: 0.5, step: 0.01 },
});`}</CodeBlock>

          <p className="tut-p tut-p--sm">
            In our case, we have two properties:
          </p>

          <p className="tut-label tut-label--bold">Intensity</p>

          <p className="tut-p">
            Determines how much our model rotates according to the cursor
            position. A low value produces a small movement, while a high value
            creates a more pronounced rotation.
          </p>

          <p className="tut-label tut-label--bold">Smoothness</p>

          <p className="tut-p">
            Determines how quickly the model reaches the desired rotation. A low
            value produces slower, more gradual movement. A high value allows
            the model to respond more quickly.
          </p>

          <p className="tut-p">
            Now we'll multiply the cursor coordinates by our{" "}
            <code>intensity</code> property inside <code>useFrame</code>:
          </p>

          <CodeBlock lang="jsx">{`const targetRotY = state.pointer.x * intensity;
const targetRotX = -state.pointer.y * intensity;`}</CodeBlock>

          <p className="tut-p">
            For example, let's say our intensity is <code>0.5</code> and our
            cursor is at the following coordinates:
          </p>

          <CodeBlock lang="jsx">{`state.pointer.x = 0.5;
state.pointer.y = 0.8;`}</CodeBlock>

          <p className="tut-p">Our results will be:</p>

          <CodeBlock lang="jsx">{`targetRotY = 0.25; // Approx. 14.3 degrees
targetRotX = -0.4; // Approx. -22.9 degrees`}</CodeBlock>

          <p className="tut-p tut-p--lg">
            These values represent the rotation angles we want to reach on the Y
            and X axes, respectively. This allows us to control how much our
            head moves using a single slider.
          </p>

          <h3 className="tut-h3">6.7. Use Lerp to smooth the movement</h3>

          <p className="tut-p">
            Now we need to prevent our model from changing its rotation
            abruptly.
          </p>

          <p className="tut-p">
            To do this, we'll use a mathematical function called{" "}
            <span className="tut-label--bold">Linear Interpolation</span>, also
            known as <em>Lerp</em>.
          </p>

          <p className="tut-p">Three.js provides this functionality through:</p>

          <CodeBlock lang="jsx">{`THREE.MathUtils.lerp(start, end, alpha);`}</CodeBlock>

          <p className="tut-p">
            This function calculates an intermediate value between two numbers.
          </p>

          <p className="tut-p tut-p--sm">Its arguments are:</p>

          <DataTable
            headers={["Argument", "Purpose"]}
            rows={[
              ["start", "The current value."],
              ["end", "The value we want to reach."],
              ["alpha", "The proportion of the distance we move through."],
            ]}
          />

          <p className="tut-p">
            Let's say our model is facing forward and we move the cursor to the
            right.
          </p>

          <p className="tut-p">
            Without Lerp, the rotation changes immediately from its current
            value to the desired value.
          </p>

          <p className="tut-p">
            With Lerp, however, the transition is gradual.
          </p>

          <p className="tut-p">
            For example, if we want to go from 0° to 90° and use an{" "}
            <code>alpha</code> of 0.1, the first values will be approximately:
          </p>

          <CodeBlock lang="jsx">{`0° → 9° → 17.1° → 24.4° → ...`}</CodeBlock>

          <p className="tut-p">
            With each frame, we get a little closer to the desired value, making
            the movement look much more natural.
          </p>

          <p className="tut-p">In our case:</p>

          <CodeBlock lang="jsx">{`modelRef.current.rotation.y = THREE.MathUtils.lerp(
  modelRef.current.rotation.y,
  targetRotY,
  smoothness,
);`}</CodeBlock>

          <p className="tut-p">We're using:</p>

          <ul className="tut-list">
            <li>The group's current rotation as the starting value.</li>
            <li>
              <code>targetRotY</code> as the desired value.
            </li>
            <li>
              <code>smoothness</code> to determine how much closer we get to the
              target on each frame.
            </li>
          </ul>

          <p className="tut-p">
            We'll do exactly the same thing for the X axis:
          </p>

          <CodeBlock lang="jsx">{`modelRef.current.rotation.x = THREE.MathUtils.lerp(
  modelRef.current.rotation.x,
  targetRotX,
  smoothness,
);`}</CodeBlock>

          <p className="tut-p">
            The result is a gradual and smooth movement that allows the head to
            follow the cursor more naturally.
          </p>

          <p className="tut-p">With this, our model is now functional!</p>

          <p className="tut-p">Congratulations if you've made it this far.</p>

          <p className="tut-p">
            As always, we can keep improving and adding things to make our
            project look better. That's up to you and whatever you come up with.
          </p>

          <p className="tut-p tut-p--lg">
            In my case, I want my model to have a black outline and a completely
            white face, almost like a drawing. Something similar to toon models
            that simulate a 2D aesthetic.
          </p>

          <hr className="tut-divider" />
        </div>

        <div id="outline">
          {/* 7. Create a Toon-style outline */}
          <h2 className="code-subtitle">7. Create a Toon-style outline</h2>

          <p className="tut-p">
            There are different ways to create a <em>toon-style</em> outline,
            also related to the term <em>cel shading</em>. Some solutions are
            quite complex and creative, such as using <em>backface culling</em>,
            special materials, or custom shaders.
          </p>

          <p className="tut-p">
            However, for this tutorial, I'm not going to make things too
            complicated.
          </p>

          <p className="tut-p">
            Since our model has a simple sphere as its base and black hair, I'm
            going to use a much simpler method.
          </p>

          <p className="tut-p">
            I'll create a black sphere, scale it so it's slightly larger than my
            model, and position it behind the model.
          </p>

          <p className="tut-p tut-p--lg">And that's it! Simple, right?</p>

          <p className="tut-p">
            First, we'll temporarily comment out the code for our 3D model
            inside the <code>return</code>:
          </p>

          <CodeBlock lang="jsx">{`return (
  <>
    <ambientLight intensity={1} />

    {/* <group ref={modelRef}>
      <Center>
        <primitive
          object={model.scene}
          rotation-y={rotation_y}
          position={[position_X, position_Y, position_Z]}
          scale={scale}
        />
      </Center>
    </group> */}
  </>
);`}</CodeBlock>

          <p className="tut-p">
            Then, below that code, we'll create a <code>&lt;mesh&gt;</code>{" "}
            component. Inside it, we'll add a sphere:
          </p>

          <CodeBlock lang="jsx">{`<mesh>
  <sphereGeometry />
</mesh>`}</CodeBlock>

          <Callout title="NOTE">
            <p className="tut-callout__text">
              Here's an interesting detail: if you're wondering why{" "}
              <code>&lt;Center /&gt;</code> starts with a capital letter while{" "}
              <code>&lt;mesh /&gt;</code> starts with a lowercase letter, it's
              because the first one is a React component created by Drei, while{" "}
              <code>mesh</code> represents a Three.js object that React Three
              Fiber allows us to use directly in JSX.
            </p>
          </Callout>

          <p className="tut-p">
            With this in place, you'll see a gray sphere on your screen.
          </p>

          <p className="tut-p">
            By default, our sphere uses a basic material. However, we can change
            its color to black using the following code:
          </p>

          <CodeBlock lang="jsx">{`<mesh>
  <sphereGeometry />
  <meshBasicMaterial color={"black"} />
</mesh>`}</CodeBlock>

          <p className="tut-p">
            Now you might be wondering: what are all these components?
          </p>

          <p className="tut-p">Let me explain.</p>

          <p className="tut-p">
            To create a 3D object in Three.js, we need, among other things, a
            geometry and a material.
          </p>

          <p className="tut-p">
            Think of a 2D shape. A triangle consists of three vertices—that is,
            three points—and three edges connecting those points. A square, on
            the other hand, consists of four vertices and four edges.
          </p>

          <p className="tut-p">
            In the 3D world, Three.js mainly uses triangles to build the
            surfaces of its objects.
          </p>

          <p className="tut-p">
            When we add a <code>&lt;sphereGeometry /&gt;</code> component, React
            Three Fiber creates a spherical geometry. By default, this sphere
            has a radius of 1, 32 horizontal segments, and 16 vertical segments.
          </p>

          <p className="tut-p">
            These segments divide the surface of the sphere into small faces
            made up of triangles.
          </p>

          <p className="tut-p">
            However, our geometry alone doesn't have a color or visual
            appearance. That's why we need a material.
          </p>

          <p className="tut-p">
            This is where <code>&lt;meshBasicMaterial /&gt;</code> comes in. It
            allows us to assign a color to our sphere.
          </p>

          <p className="tut-p">
            We can also add the <code>wireframe</code> property:
          </p>

          <CodeBlock lang="jsx">{`<mesh>
  <sphereGeometry />
  <meshBasicMaterial color={"black"} wireframe />
</mesh>`}</CodeBlock>

          <p className="tut-p">
            Now we can see the lines and triangles that make up our geometry.
          </p>

          <p className="tut-p tut-p--lg">
            These two elements—the geometry and the material—are combined inside
            what we call a <code>mesh</code>.
          </p>

          <h3 className="tut-h3">7.1. Adjust the radius and position</h3>

          <p className="tut-p">
            Now we need to modify the size of our sphere and its position.
          </p>

          <p className="tut-p">
            To do this, we'll create some more controls with Leva and assign
            them to our <code>&lt;mesh&gt;</code>.
          </p>

          <p className="tut-p tut-p--sm">
            First, we'll create a control to modify the radius:
          </p>

          <CodeBlock lang="jsx">{`const { radius } = useControls("Outline", {
  radius: {
    value: 3.25,
    min: 0.1,
    max: 5,
    step: 0.01,
  },
});`}</CodeBlock>

          <p className="tut-p">
            We also want to control its position along all three axes, so we'll
            add another group of controls:
          </p>

          <CodeBlock lang="jsx">{`const { outline_x, outline_y, outline_z } = useControls("Position Outline", {
  outline_x: { value: 0.03, min: -10, max: 10, step: 0.01 },
  outline_y: { value: -0.7, min: -10, max: 10, step: 0.01 },
  outline_z: { value: -3.8, min: -10, max: 10, step: 0.01 },
});`}</CodeBlock>

          <p className="tut-p tut-p--sm">
            As you can see, we're using three values to control its position:
          </p>

          <ul className="tut-list">
            <li>
              <code>outline_x</code>: horizontal position.
            </li>
            <li>
              <code>outline_y</code>: vertical position.
            </li>
            <li>
              <code>outline_z</code>: depth position.
            </li>
          </ul>

          <p className="tut-p">
            Now we assign these values to our <code>&lt;mesh&gt;</code>:
          </p>

          <CodeBlock lang="jsx">{`<mesh position={[outline_x, outline_y, outline_z]}>
  <sphereGeometry args={[radius]} />
  <meshBasicMaterial color={"black"} />
</mesh>`}</CodeBlock>

          <p className="tut-p">
            The <code>args</code> property allows us to pass arguments to the
            geometry's constructor. In this case, we're using{" "}
            <code>radius</code> to control the sphere's radius.
          </p>

          <p className="tut-p">
            Finally, uncomment the previous code for our 3D model.
          </p>

          <p className="tut-p">
            Now we can move our sphere as we like and position it right behind
            our model.
          </p>

          <p className="tut-p">
            If you notice that the outline looks too jagged or has very sharp
            angles, it's because our sphere needs more segments to create a
            smoother surface.
          </p>

          <p className="tut-p tut-p--sm">
            We can increase the number of segments like this:
          </p>

          <CodeBlock lang="jsx">{`<sphereGeometry args={[radius, 64, 64]} />`}</CodeBlock>

          <Callout title="NOTE">
            <p className="tut-callout__text">
              Be careful not to add too many unnecessary polygons, since this
              can affect your scene's performance. More polygons mean more
              vertices and faces for the computer to process.
            </p>
          </Callout>

          <h3 className="tut-h3">7.2. Increase the light intensity</h3>

          <p className="tut-p">
            Finally, we'll increase the intensity of our ambient light so that
            our model's face looks whiter instead of grayish and blends in a
            little more with the background.
          </p>

          <p className="tut-p">
            This will help us achieve an appearance that looks more like a
            drawing.
          </p>

          <CodeBlock lang="jsx">{`<ambientLight intensity={5} />`}</CodeBlock>

          <p className="tut-p">And that's it!</p>

          <p className="tut-p tut-p--lg">
            Although these values work for my model, you can experiment with the
            lighting until you get the result you like best.
          </p>

          <hr className="tut-divider" />
        </div>
        <div id="conclusion">
          {/* 8. Conclusion */}
          <h2 className="code-subtitle">8. Conclusion</h2>

          <p className="tut-p">
            With this project, we've explored some of the fundamental tools of
            React Three Fiber and Three.js.
          </p>

          <p className="tut-p">
            We learned how to load 3D models, work with geometries compressed
            using Draco, create interactive controls with Leva, and use{" "}
            <code>useFrame</code> to generate real-time animations.
          </p>

          <p className="tut-p tut-p--lg">
            The most interesting part is that this is only the beginning. We can
            keep experimenting with materials, lighting, shaders, and different
            interactions to turn a simple 3D head into a much more interesting
            web experience.
          </p>
        </div>
      </section>
    </>
  );
}

export default BigHeadTutorial;
