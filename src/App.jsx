import React, { useState } from "react";
import Counter from "./Counter";
import ProfileUpdater from "./ProfileUpdater";
import ThemeSwitcher from "./ThemeSwitcher";
import StudentRegistration from "./StudentRegistration";

function App() {

  const [project, setProject] = useState(0);

  return (
    <div>

      <h1>Mini Projects</h1>


      <button onClick={() => setProject(1)}>
        Project 1
      </button>

      <button onClick={() => setProject(2)}>
        Project 2
      </button>

      <button onClick={() => setProject(3)}>
        Project 3
      </button>

      <button onClick={() => setProject(4)}>
        Project 4
      </button>

      <hr />

      {project === 1 && <Counter />}


      {project === 2 && <ProfileUpdater />}


      {project === 3 && <ThemeSwitcher />}


      {project === 4 && <StudentRegistration />}

    </div>
  );
}

export default App;