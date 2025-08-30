"use client";
import { useState } from "react";

export default function New() {
  const [deploymentType, setDeploymentType] = useState("");

  function handleChoice(choice: string) {
    setDeploymentType(choice);
  }
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);

    const name = data.get("name") as string;
    const repo = data.get("repo") as string;
    const branch = data.get("branch") as string;

    const body = {
      name,
      repo,
      branch,
    };
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/v2/deployment/validate`,
        {
          method: "POST",
          body: JSON.stringify(body),
        },
      );

      if (!response.ok) {
        // set error
      }
    } catch (err) {}
  }

  return (
    <div className="flex flex-col items-center">
      <ChooseDeploymentType handleChoice={handleChoice}></ChooseDeploymentType>
      <div className="h-[70%] flex justify-center">
        <RenderFormBasedOnDeploymentType
          deploymentType={deploymentType}
          handleSubmit={handleSubmit}
        ></RenderFormBasedOnDeploymentType>
      </div>
    </div>
  );
}

function RenderFormBasedOnDeploymentType({
  deploymentType,
  handleSubmit,
}: {
  deploymentType: string;
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
}) {
  switch (deploymentType) {
    case "next":
      return (
        <div className="flex flex-col w-[100%] flex-wrap">
          <DefaultForm handleSubmit={handleSubmit}></DefaultForm>
          <h1>
            Service will search for{" "}
            <span className="font-bold">next.config.*</span> file in your root
          </h1>
        </div>
      );
    case "golang":
      return (
        <div className="flex flex-col w-[100%] flex-wrap">
          <DefaultForm handleSubmit={handleSubmit}></DefaultForm>
          <h1>
            Service will search for <span className="font-bold">go.mod</span>{" "}
            file in your root
          </h1>
        </div>
      );
    case "node":
      return (
        <div className="flex flex-col w-[100%] flex-wrap">
          <DefaultForm handleSubmit={handleSubmit}></DefaultForm>
          <h1>
            Service will search for{" "}
            <span className="font-bold">package.json</span> file in your root
          </h1>
        </div>
      );
    case "next_prisma":
      return (
        <div className="flex flex-col w-[100%] flex-wrap">
          <DefaultForm handleSubmit={handleSubmit}></DefaultForm>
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
          <DefaultForm handleSubmit={handleSubmit}></DefaultForm>
          <h1>
            Service will search for{" "}
            <span className="font-bold">Dockerfile</span> in your root
          </h1>
        </div>
      );
    case "docker_compose":
      return (
        <div className="flex flex-col w-[100%] flex-wrap">
          <DefaultForm handleSubmit={handleSubmit}></DefaultForm>
          <h1>
            Service will search for{" "}
            <span className="font-bold">docker-compose.yml</span> in your root
          </h1>
        </div>
      );
    case "vite_react":
      return (
        <div className="flex flex-col w-[100%] flex-wrap">
          <DefaultForm handleSubmit={handleSubmit}></DefaultForm>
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

function DefaultForm({
  handleSubmit,
}: {
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <form className="flex flex-col gap-5 mt-10 mb-10" onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        id="name"
        className="input-form w-full"
        placeholder="name"
      />
      <input
        type="text"
        name="repo"
        id="repo"
        className="input-form w-full"
        placeholder="clone url"
      />
      <input
        type="text"
        name="branch"
        id="branch"
        className="input-form w-full"
        placeholder="repo branch"
      />
      <button
        type="submit"
        className="hover:bg-yellow-300 hover:text-black p-3 cursor-pointer"
      >
        Start
      </button>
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
