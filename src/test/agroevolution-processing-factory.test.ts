import { describe, expect, it } from "vitest";
import { agpFactory, agpFunding, agpHome, agpNav } from "@/data/agroevolution-processing";

const visibleCopy = [
  agpFactory.headline,
  agpFactory.lead,
  agpFactory.note,
  ...agpFactory.grades.flat(),
  ...agpFactory.groupings.flatMap(g => [g.title, g.best, g.text]),
  agpHome.factory.title,
  agpHome.factory.text,
];

describe("AgroEvolution Processing value addition factory", () => {
  it("adds the factory to the Processing menu", () => {
    expect(agpNav.some(n => n.slug === "value-addition-factory")).toBe(true);
  });

  it("names all four groupings in order", () => {
    expect(agpFactory.groupings.map(g => g.title)).toEqual(["Roastery", "Agri Commodities", "Botanicals", "Dry Goods"]);
  });

  it("keeps the owner supplied reasoning for each grouping", () => {
    expect(agpFactory.groupings[0].text).toContain("thermal roasting, shelling, grinding and packaging");
    expect(agpFactory.groupings[0].text).toContain("peanuts, cashews, macadamia and coffee");
    expect(agpFactory.groupings[1].text).toContain("softs on commodity exchanges");
    expect(agpFactory.groupings[1].text).toContain("macadamia, cashews, groundnuts and coffee");
    expect(agpFactory.groupings[2].text).toContain("pastes, oils, flours, extracts or flavour bases");
    expect(agpFactory.groupings[3].text).toContain("HACCP");
    expect(agpFactory.groupings[3].text).toContain("without cold chain infrastructure");
  });

  it("covers low to high grade processing of packed foods", () => {
    expect(agpFactory.lead).toContain("low to high grade processing of packed foods");
    expect(agpFactory.grades.map(g => g[0])).toEqual(["Low grade processing", "Medium grade processing", "High grade processing"]);
  });

  it("keeps the house style with no hyphens or dashes in visible factory copy", () => {
    for (const text of visibleCopy) expect(text).not.toMatch(/[-–—]/);
  });

  it("leaves the Processing funding ask unchanged", () => {
    expect(agpFunding.amountUsd).toBe(850_000);
  });
});
