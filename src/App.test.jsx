import { existsSync } from "node:fs";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import emailjs from "@emailjs/browser";
import App from "./App.jsx";
import images from "./data/images.json";
import { posts } from "./data/posts.js";
import { projects } from "./data/projects.js";
import { pages } from "./data/seo.js";
import { newFromDashboard } from "./lib/projectsApi.js";

vi.mock("@emailjs/browser", () => ({ default: { sendForm: vi.fn() } }));

const open = (path) => render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>);

beforeEach(() => {
  window.scrollTo = vi.fn();
  emailjs.sendForm.mockReset();
  vi.stubGlobal("fetch", vi.fn(() => Promise.reject(new Error("offline"))));
});
afterEach(cleanup);

describe("pages", () => {
  it.each(Object.entries(pages))("%s has one h1 and its own title", (path, { title }) => {
    open(path);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(document.title).toBe(title);
  });

  it("shows the 404 page for unknown addresses and projects", () => {
    open("/nope");
    expect(screen.getByText("This page could not be found")).toBeInTheDocument();
    cleanup();
    open("/project/nope");
    expect(screen.getByText("This page could not be found")).toBeInTheDocument();
  });

  it("names every link and button", () => {
    open("/");
    for (const el of [...screen.getAllByRole("link"), ...screen.getAllByRole("button")]) expect(el).toHaveAccessibleName();
  });
});

describe("data", () => {
  it("has unique titles, slugs and existing local images", () => {
    const titles = Object.values(pages).map((p) => p.title);
    expect(new Set(titles).size).toBe(titles.length);
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
    for (const p of projects)
      for (const src of [p.image, ...(p.gallery ?? []).map((g) => g.src)].filter((s) => s?.startsWith("/")))
        {
          expect(existsSync(`public${src}`), src).toBe(true);
          expect(images[src], `${src}: run "npm run images"`).toBeDefined();
        }
  });

  it("lists posts newest first with real links", () => {
    expect(posts.length).toBeGreaterThan(0);
    expect(posts.map((p) => p.date)).toEqual(posts.map((p) => p.date).sort().reverse());
    for (const p of posts) expect(p.url).toMatch(/^https:\/\/(mahbub1\.medium\.com|dev\.to)\//);
  });

  it("gives every project its own picture, stored on this site", () => {
    for (const p of projects) expect(p.image, p.slug).toMatch(/^\/images\//);
  });

  it("adds only new dashboard projects", () => {
    const known = projects.find((p) => p.backendId).backendId;
    const list = newFromDashboard([{ descriptionId: known, title: "Old" }, { descriptionId: "new1", title: "New" }]);
    expect(list.map((p) => p.title)).toEqual(["New"]);
    expect(newFromDashboard({ error: true })).toEqual([]);
  });
});

it("closes the phone menu after choosing a page", () => {
  open("/");
  fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
  expect(screen.getByRole("button", { name: "Close menu" })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("link", { name: "Services" }));
  expect(screen.getByRole("button", { name: "Open menu" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Services" })).toHaveAttribute("aria-current", "page");
});

it("shows the personal number and both places on the contact page", () => {
  open("/contact");
  expect(screen.getByRole("link", { name: "+974 6601 7230" })).toHaveAttribute("href", "tel:+97466017230");
  expect(screen.getByText(/Lives in Doha, Qatar/)).toHaveTextContent("From Habiganj, Sylhet, Bangladesh");
});

it("shows a preview while a dashboard project loads", () => {
  vi.stubGlobal("fetch", vi.fn(() => new Promise(() => {})));
  open("/project/0123456789abcdef01234567");
  expect(screen.getByRole("status")).toHaveTextContent("Loading project");
});

describe("contact form", () => {
  const fill = (values) => {
    open("/contact");
    for (const [label, value] of Object.entries(values)) fireEvent.change(screen.getByLabelText(label), { target: { value } });
    fireEvent.submit(screen.getByLabelText("Your message").form);
  };
  const good = { "Your name": "Test", "Email address": "test@example.com", "Your message": "Hello, I need a website." };

  it("sends a message", async () => {
    emailjs.sendForm.mockResolvedValue({});
    fill(good);
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("has been sent"));
    expect(emailjs.sendForm).toHaveBeenCalledOnce();
  });

  it("says so when sending fails", async () => {
    emailjs.sendForm.mockRejectedValue(new Error("no"));
    fill(good);
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("could not be sent"));
  });

  it("does not send blank messages or bot messages", () => {
    fill({ ...good, "Your message": "   " });
    cleanup();
    fill({ ...good, "Leave this empty": "spam" });
    expect(emailjs.sendForm).not.toHaveBeenCalled();
  });
});
