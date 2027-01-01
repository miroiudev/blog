import type { StaticImageData } from "next/image";
import aspnetCore from "@miroiu.dev/assets/images/tech-stickers/aspnet-core.webp";
import csharp from "@miroiu.dev/assets/images/tech-stickers/csharp.webp";
import css from "@miroiu.dev/assets/images/tech-stickers/css.webp";
import dapper from "@miroiu.dev/assets/images/tech-stickers/dapper.webp";
import docker from "@miroiu.dev/assets/images/tech-stickers/docker.webp";
import dotnet from "@miroiu.dev/assets/images/tech-stickers/dotnet.webp";
import elasticsearch from "@miroiu.dev/assets/images/tech-stickers/elasticsearch.webp";
import entityFrameworkCore from "@miroiu.dev/assets/images/tech-stickers/entity-framework-core.webp";
import git from "@miroiu.dev/assets/images/tech-stickers/git.webp";
import githubActions from "@miroiu.dev/assets/images/tech-stickers/github-actions.webp";
import hangfire from "@miroiu.dev/assets/images/tech-stickers/hangfire.webp";
import html from "@miroiu.dev/assets/images/tech-stickers/html.webp";
import javascript from "@miroiu.dev/assets/images/tech-stickers/javascript.webp";
import jest from "@miroiu.dev/assets/images/tech-stickers/jest.webp";
import mongodb from "@miroiu.dev/assets/images/tech-stickers/mongodb.webp";
import moq from "@miroiu.dev/assets/images/tech-stickers/moq.webp";
import mysql from "@miroiu.dev/assets/images/tech-stickers/mysql.webp";
import nextjs from "@miroiu.dev/assets/images/tech-stickers/nextjs.webp";
import nodejs from "@miroiu.dev/assets/images/tech-stickers/nodejs.webp";
import nunit from "@miroiu.dev/assets/images/tech-stickers/nunit.webp";
import postman from "@miroiu.dev/assets/images/tech-stickers/postman.webp";
import rabbitmq from "@miroiu.dev/assets/images/tech-stickers/rabbitmq.webp";
import reactNative from "@miroiu.dev/assets/images/tech-stickers/react-native.webp";
import reactTestingLibrary from "@miroiu.dev/assets/images/tech-stickers/react-testing-library.webp";
import react from "@miroiu.dev/assets/images/tech-stickers/react.webp";
import rest from "@miroiu.dev/assets/images/tech-stickers/rest.webp";
import signalr from "@miroiu.dev/assets/images/tech-stickers/signalr.webp";
import soap from "@miroiu.dev/assets/images/tech-stickers/soap.webp";
import sqlServer from "@miroiu.dev/assets/images/tech-stickers/sql-server.webp";
import tailwindCss from "@miroiu.dev/assets/images/tech-stickers/tailwind-css.webp";
import typescript from "@miroiu.dev/assets/images/tech-stickers/typescript.webp";
import xunit from "@miroiu.dev/assets/images/tech-stickers/xunit.webp";

interface Technology {
  name: string;
  sticker: StaticImageData;
  /** Evens out the visual size of logos with different padding. */
  scale?: number;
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
      { name: "React", sticker: react, scale: 1.08 },
      { name: "Next.js", sticker: nextjs },
      { name: "TypeScript", sticker: typescript, scale: 0.93 },
      { name: "JavaScript", sticker: javascript, scale: 0.93 },
      { name: "React Native", sticker: reactNative, scale: 1.08 },
      { name: "HTML", sticker: html, scale: 1.06 },
      { name: "CSS", sticker: css, scale: 1.06 },
      { name: "Tailwind CSS", sticker: tailwindCss, scale: 1.1 },
    ],
  },
  {
    title: "Backend",
    className: "bg-purple",
    columns: 3,
    technologies: [
      { name: "C#", sticker: csharp, scale: 1.05 },
      { name: ".NET", sticker: dotnet },
      { name: "ASP.NET Core", sticker: aspnetCore, scale: 0.93 },
      { name: "Node.js", sticker: nodejs, scale: 1.06 },
      { name: "REST", sticker: rest, scale: 1.05 },
      { name: "SOAP", sticker: soap, scale: 1.06 },
      { name: "SignalR", sticker: signalr, scale: 0.93 },
      { name: "Hangfire", sticker: hangfire },
      { name: "RabbitMQ", sticker: rabbitmq },
    ],
  },
  {
    title: "Data",
    className: "bg-yellow",
    columns: 2,
    technologies: [
      { name: "SQL Server", sticker: sqlServer, scale: 1.13 },
      { name: "MySQL", sticker: mysql, scale: 1.11 },
      { name: "MongoDB", sticker: mongodb, scale: 1.11 },
      { name: "Elasticsearch", sticker: elasticsearch },
      {
        name: "Entity Framework Core",
        sticker: entityFrameworkCore,
        scale: 0.93,
      },
      { name: "Dapper", sticker: dapper, scale: 1.08 },
    ],
  },
  {
    title: "Testing & delivery",
    className: "bg-mint",
    columns: 3,
    technologies: [
      { name: "xUnit", sticker: xunit },
      { name: "NUnit", sticker: nunit },
      { name: "Moq", sticker: moq },
      { name: "Jest", sticker: jest, scale: 1.07 },
      { name: "React Testing Library", sticker: reactTestingLibrary },
      { name: "Postman", sticker: postman },
      { name: "Docker", sticker: docker, scale: 1.1 },
      { name: "GitHub Actions", sticker: githubActions, scale: 1.08 },
      { name: "Git", sticker: git, scale: 1.04 },
    ],
  },
];
