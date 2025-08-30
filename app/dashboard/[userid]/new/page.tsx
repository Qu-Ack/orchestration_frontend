"use client";
import { useState } from "react";

export default function New() {
  const [deploymentType, setDeploymentType] = useState("");

  function handleChoice(choice: string) {
    setDeploymentType(choice);
  }

  return (
    <div className="flex flex-col items-center">
      <ChooseDeploymentType handleChoice={handleChoice}></ChooseDeploymentType>
      <div className="h-[70%] flex justify-center">
        <RenderFormBasedOnDeploymentType
          deploymentType={deploymentType}
        ></RenderFormBasedOnDeploymentType>
      </div>
    </div>
  );
}

function RenderFormBasedOnDeploymentType({
  deploymentType,
}: {
  deploymentType: string;
}) {
  switch (deploymentType) {
    case "next":
      return (
        <div className="flex flex-col w-[100%] flex-wrap">
          <DefaultForm></DefaultForm>
          <h1>
            Service will search for{" "}
            <span className="font-bold">next.config.*</span> file in your root
          </h1>
        </div>
      );
    case "golang":
      return (
        <div className="flex flex-col w-[100%] flex-wrap">
          <DefaultForm></DefaultForm>
          <h1>
            Service will search for <span className="font-bold">go.mod</span>{" "}
            file in your root
          </h1>
        </div>
      );
    case "node":
      return (
        <div className="flex flex-col w-[100%] flex-wrap">
          <DefaultForm></DefaultForm>
          <h1>
            Service will search for{" "}
            <span className="font-bold">package.json</span> file in your root
          </h1>
        </div>
      );
    case "next_prisma":
      return (
        <div className="flex flex-col w-[100%] flex-wrap">
          <DefaultForm></DefaultForm>
          <h1>
            Service will search for{" "}
            <span className="font-bold">prisma/schema.prisma </span> file in
            your root
          </h1>
        </div>
      );
    case "docker_file":
      return (
        <div className="flex flex-col w-[100%] flex-wrap">
          <DockerForm></DockerForm>
          <h1>
            Service will search for{" "}
            <span className="font-bold">Dockerfile</span> in your root
          </h1>
        </div>
      );
    case "docker_compose":
      return (
        <div className="flex flex-col w-[100%] flex-wrap">
          <DockerForm></DockerForm>
          <h1>
            Service will search for{" "}
            <span className="font-bold">docker-compose.yml</span> in your root
          </h1>
        </div>
      );
    case "vite_react":
      return (
        <div className="flex flex-col w-[100%] flex-wrap">
          <DefaultForm></DefaultForm>
          <h1>
            Service will search for{" "}
            <span className="font-bold">vite.config.* </span> file in your root
          </h1>
        </div>
      );
    default:
      return <div>invalid</div>;
  }
}

function DockerForm() {
  return (
    <form className="flex flex-col gap-5 mt-10 mb-10 w-[100%]">
      <input
        type="text"
        name="name"
        id="name"
        className="input-form"
        placeholder="name"
      />
      <input
        type="text"
        name="repo"
        id="repo"
        className="input-form"
        placeholder="clone url"
      />
      <input
        type="text"
        name="branch"
        id="branch"
        className="input-form"
        placeholder="repo branch"
      />
    </form>
  );
}

function DefaultForm() {
  return (
    <form className="flex flex-col gap-5 mt-10 mb-10 w-[100%]">
      <input
        type="text"
        name="name"
        id="name"
        className="input-form"
        placeholder="name"
      />
      <input
        type="text"
        name="repo"
        id="repo"
        placeholder="clone url"
        className="input-form"
      />
      <input
        type="text"
        name="branch"
        id="branch"
        placeholder="repo branch"
        className="input-form"
      />
      <input
        type="text"
        name="file_path"
        id="file_path"
        className="input-form"
        placeholder="entry point for your project"
      />
    </form>
  );
}

function ChooseDeploymentType({
  handleChoice,
}: {
  handleChoice: (choice: string) => void;
}) {
  const deployments = [
    "next",
    "golang",
    "node",
    "docker_compose",
    "docker_file",
    "next_prisma",
    "vite_react",
  ];

  return (
    <div className="w-[30%] flex gap-4 flex-wrap">
      {deployments.map((dep, index) => (
        <button
          key={index}
          className="border border-gray-200 rounded-xl pt-1 pb-1 pl-2 pr-2 hover:bg-yellow-300 hover:text-black hover:cursor-pointer"
          onClick={() => handleChoice(dep)}
        >
          {dep}
        </button>
      ))}
    </div>
  );
}
