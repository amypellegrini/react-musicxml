import { describe, it, expect } from "vitest";
import parse from "../parse";
import jsonFixture from "./fixture.json";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

describe("parser", () => {
  it("parses xml string input and returns a JSON object", () => {
    const xml = readFileSync(join(__dirname, "fixture.musicxml"), "utf8");
    console.log(JSON.stringify(parse(xml), null, 2));
    expect(parse(xml)).toEqual(jsonFixture);
  });
});
