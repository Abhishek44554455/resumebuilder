import { useState } from "react";

export default function App() {
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [skills, setSkills] = useState([]);
  const [projects, setProjects] = useState([]);
  const [skillInput, setSkillInput] = useState("");
  const [projectTitle, setProjectTitle] = useState("");
  const [projectDesc, setProjectDesc] = useState("");
  const [showPreview, setShowPreview] = useState(false);

  const addSkill = () => {
    if (!skillInput) return;
    setSkills([...skills, skillInput]);
    setSkillInput("");
  };

  const addProject = () => {
    if (!projectTitle || !projectDesc) return;
    setProjects([...projects, { title: projectTitle, desc: projectDesc }]);
    setProjectTitle("");
    setProjectDesc("");
  };

  if (showPreview) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-100 p-8">
        <div className="max-w-4xl mx-auto bg-white shadow-2xl rounded-2xl p-10 space-y-10">

          {/* Header */}
          <div className="text-center space-y-3">
            <h1 className="text-4xl font-extrabold text-gray-800">
              {name || "Your Name"}
            </h1>
            <p className="text-gray-600">
              {bio || "Your professional bio will appear here."}
            </p>
          </div>

          {/* Skills */}
          <div>
            <h2 className="text-2xl font-bold mb-4 text-indigo-600">Skills</h2>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div>
            <h2 className="text-2xl font-bold mb-6 text-indigo-600">
              Projects
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {projects.map((project, index) => (
                <div
                  key={index}
                  className="p-6 rounded-xl border border-gray-200 shadow-md hover:shadow-lg transition"
                >
                  <h3 className="text-xl font-semibold mb-2">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{project.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center">
            <button
              onClick={() => setShowPreview(false)}
              className="mt-6 bg-indigo-600 text-white px-6 py-3 rounded-xl hover:bg-indigo-700 transition"
            >
              Edit Portfolio
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 flex items-center justify-center p-6">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-2xl p-10 space-y-8">

        <h1 className="text-3xl font-bold text-center text-gray-800">
          Developer Portfolio Builder
        </h1>

        {/* Basic Info */}
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-4 border rounded-xl focus:ring-2 focus:ring-indigo-400 outline-none"
          />

          <textarea
            placeholder="Short Bio"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="w-full p-4 border rounded-xl focus:ring-2 focus:ring-indigo-400 outline-none"
          />
        </div>

        {/* Skills Section */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Add Skills</h2>
          <div className="flex gap-4">
            <input
              type="text"
              placeholder="Enter skill"
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              className="flex-1 p-3 border rounded-xl focus:ring-2 focus:ring-indigo-400 outline-none"
            />
            <button
              onClick={addSkill}
              className="bg-indigo-600 text-white px-6 rounded-xl hover:bg-indigo-700 transition"
            >
              Add
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {skills.map((skill, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Projects Section */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Add Projects</h2>

          <input
            type="text"
            placeholder="Project Title"
            value={projectTitle}
            onChange={(e) => setProjectTitle(e.target.value)}
            className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-indigo-400 outline-none"
          />

          <textarea
            placeholder="Project Description"
            value={projectDesc}
            onChange={(e) => setProjectDesc(e.target.value)}
            className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-indigo-400 outline-none"
          />

          <button
            onClick={addProject}
            className="bg-indigo-600 text-white px-6 py-3 rounded-xl hover:bg-indigo-700 transition"
          >
            Add Project
          </button>
        </div>

        <div className="text-center">
          <button
            onClick={() => setShowPreview(true)}
            className="mt-6 bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-8 py-3 rounded-xl hover:scale-105 transition duration-300 font-semibold"
          >
            Generate Portfolio
          </button>
        </div>
      </div>
    </div>
  );
}