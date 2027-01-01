import type { StaticImageData } from "next/image";
import aspnetCore from "@miroiu.dev/assets/images/tech/aspnet-core.webp";
import csharp from "@miroiu.dev/assets/images/tech/csharp.svg";
import css from "@miroiu.dev/assets/images/tech/css.svg";
import dapper from "@miroiu.dev/assets/images/tech/dapper.webp";
import docker from "@miroiu.dev/assets/images/tech/docker.svg";
import dotnet from "@miroiu.dev/assets/images/tech/dotnet.svg";
import elasticsearch from "@miroiu.dev/assets/images/tech/elasticsearch.svg";
import entityFrameworkCore from "@miroiu.dev/assets/images/tech/entity-framework-core.svg";
import git from "@miroiu.dev/assets/images/tech/git.svg";
import githubActions from "@miroiu.dev/assets/images/tech/github-actions.svg";
import hangfire from "@miroiu.dev/assets/images/tech/hangfire.webp";
import html from "@miroiu.dev/assets/images/tech/html.svg";
import javascript from "@miroiu.dev/assets/images/tech/javascript.svg";
import jest from "@miroiu.dev/assets/images/tech/jest.svg";
import mongodb from "@miroiu.dev/assets/images/tech/mongodb.svg";
import moq from "@miroiu.dev/assets/images/tech/moq.webp";
import mysql from "@miroiu.dev/assets/images/tech/mysql.svg";
import nextjs from "@miroiu.dev/assets/images/tech/nextjs.svg";
import nodejs from "@miroiu.dev/assets/images/tech/nodejs.svg";
import nunit from "@miroiu.dev/assets/images/tech/nunit.webp";
import postman from "@miroiu.dev/assets/images/tech/postman.svg";
import rabbitmq from "@miroiu.dev/assets/images/tech/rabbitmq.svg";
import reactNative from "@miroiu.dev/assets/images/tech/react-native.svg";
import reactTestingLibrary from "@miroiu.dev/assets/images/tech/react-testing-library.webp";
import react from "@miroiu.dev/assets/images/tech/react.svg";
import rest from "@miroiu.dev/assets/images/tech/rest.svg";
import signalr from "@miroiu.dev/assets/images/tech/signalr.webp";
import soap from "@miroiu.dev/assets/images/tech/soap.svg";
import sqlServer from "@miroiu.dev/assets/images/tech/sql-server.svg";
import tailwindCss from "@miroiu.dev/assets/images/tech/tailwind-css.svg";
import typescript from "@miroiu.dev/assets/images/tech/typescript.svg";
import xunit from "@miroiu.dev/assets/images/tech/xunit.webp";

interface Technology {
  name: string;
  logo: StaticImageData;
  /** Evens out the visual size of logos with different padding. */
  scale?: number;
  /** Thickens thin strokes that would fade at sticker size. */
  hasFineLines?: boolean;
}

interface TechnologyGroup {
  title: string;
  technologies: Technology[];
  columns: 2 | 3;
  className: string;
}

export const TECHNOLOGY_GROUPS: TechnologyGroup[] = [
  {
    title: "Frontend",
    className: "bg-pink",
    columns: 3,
    technologies: [
      { name: "React", logo: react, scale: 1.08 },
      { name: "Next.js", logo: nextjs },
      { name: "TypeScript", logo: typescript, scale: 0.93 },
      { name: "JavaScript", logo: javascript, scale: 0.93 },
      { name: "React Native", logo: reactNative, scale: 1.08 },
      { name: "HTML", logo: html, scale: 1.06 },
      { name: "CSS", logo: css, scale: 1.06 },
      { name: "Tailwind CSS", logo: tailwindCss, scale: 1.1 },
    ],
  },
  {
    title: "Backend",
    className: "bg-purple",
    columns: 3,
    technologies: [
      { name: "C#", logo: csharp, scale: 1.05 },
      { name: ".NET", logo: dotnet },
      { name: "ASP.NET Core", logo: aspnetCore, scale: 0.93 },
      { name: "Node.js", logo: nodejs, scale: 1.06 },
      { name: "REST", logo: rest, scale: 1.05 },
      { name: "SOAP", logo: soap, scale: 1.06 },
      { name: "SignalR", logo: signalr, scale: 0.93 },
      { name: "Hangfire", logo: hangfire },
      { name: "RabbitMQ", logo: rabbitmq },
    ],
  },
  {
    title: "Data",
    className: "bg-yellow",
    columns: 2,
    technologies: [
      { name: "SQL Server", logo: sqlServer, scale: 1.13, hasFineLines: true },
      { name: "MySQL", logo: mysql, scale: 1.11, hasFineLines: true },
      { name: "MongoDB", logo: mongodb, scale: 1.11, hasFineLines: true },
      { name: "Elasticsearch", logo: elasticsearch },
      { name: "Entity Framework Core", logo: entityFrameworkCore, scale: 0.93 },
      { name: "Dapper", logo: dapper, scale: 1.08 },
    ],
  },
  {
    title: "Testing & delivery",
    className: "bg-mint",
    columns: 3,
    technologies: [
      { name: "xUnit", logo: xunit },
      { name: "NUnit", logo: nunit },
      { name: "Moq", logo: moq },
      { name: "Jest", logo: jest, scale: 1.07 },
      { name: "React Testing Library", logo: reactTestingLibrary },
      { name: "Postman", logo: postman },
      { name: "Docker", logo: docker, scale: 1.1 },
      { name: "GitHub Actions", logo: githubActions, scale: 1.08 },
      { name: "Git", logo: git, scale: 1.04 },
    ],
  },
];
