import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import mongoose from "mongoose";
import { createApp } from "../server/app.js";
import { seedDatabase } from "../server/seed.js";

const TEST_MONGO_URI = "mongodb://127.0.0.1:27017/github_dev_portfolio_test";

let server;
let baseUrl;

before(async () => {
  await mongoose.connect(TEST_MONGO_URI);
  await mongoose.connection.dropDatabase();
  await seedDatabase();
  const app = createApp();
  await new Promise((resolve) => {
    server = app.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      baseUrl = `http://127.0.0.1:${addr.port}`;
      resolve();
    });
  });
});

after(async () => {
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
  await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
});

test("serves built GitHub Developer Profile React frontend and portrait image", async () => {
  const res = await fetch(`${baseUrl}/`);
  assert.equal(res.status, 200);
  const html = await res.text();
  assert.match(html, /Ricky27333/);

  const img = await fetch(`${baseUrl}/konduri-hero.jpg`);
  assert.equal(img.status, 200);
});

test("health and catalog reflect latest profile and 4 pinned repositories", async () => {
  const health = await (await fetch(`${baseUrl}/api/health`)).json();
  assert.equal(health.status, "ok");
  assert.equal(health.stack, "MERN");
  assert.equal(health.service, "github-dev-portfolio");
  assert.equal(health.projects_loaded, 4);

  const catalog = await (await fetch(`${baseUrl}/api/catalog`)).json();
  assert.equal(catalog.profile.name, "Konduri Sumiyonu");
  assert.equal(catalog.profile.username, "Ricky27333");
  assert.deepEqual(catalog.profile.emails, [
    "rickt2733@gmail.com",
    "sumiyonukonduri@gmail.com",
  ]);
  assert.equal(
    catalog.profile.hackerrank_url,
    "https://www.hackerrank.com/profile/ricky27333"
  );
  assert.equal("bytexl_score" in catalog.profile, false);
  assert.equal("bytexl_rank" in catalog.profile, false);

  assert.equal(catalog.projects.length, 4);
  assert.equal(catalog.skills.length, 8);
  assert.equal(catalog.experiences.length, 6);
  assert.equal(catalog.awards.length, 4);
  assert.equal(catalog.awards[0].college, "Chalapathi University");
  assert.match(catalog.awards[0].address, /522034/);
  assert.match(catalog.awards[3].address, /Ongole/);

  const cafe = await (await fetch(`${baseUrl}/api/projects/freelance-cafe-website`)).json();
  assert.equal(cafe.live_url, "https://anchor-cafe-google-one.onrender.com/");

  const ml = await (await fetch(`${baseUrl}/api/projects/skin-cancer-detection`)).json();
  assert.equal(
    ml.live_url,
    "https://huggingface.co/spaces/sumiyon/SkinCancerDetection123456789"
  );

  const removed = await fetch(`${baseUrl}/api/projects/arduino-radar-detection`);
  assert.equal(removed.status, 404);
});

test("seeding is idempotent with no duplicate skills or projects", async () => {
  await seedDatabase();
  await seedDatabase();
  const catalog = await (await fetch(`${baseUrl}/api/catalog`)).json();
  assert.equal(catalog.projects.length, 4);
  assert.equal(catalog.skills.length, 8);
  assert.equal(catalog.experiences.length, 6);
  assert.equal(catalog.awards.length, 4);
  assert.equal(catalog.awards[0].college, "Chalapathi University");
  assert.match(catalog.awards[0].address, /522034/);
  assert.match(catalog.awards[3].address, /Ongole/);
});

test("repository star toggle and inquiry submission persist in MongoDB", async () => {
  const sid = "dev_test_1";
  const initialProj = await (await fetch(`${baseUrl}/api/projects/aiot-vertical-farming`)).json();
  const starOn = await (
    await fetch(`${baseUrl}/api/stars/toggle`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ session_id: sid, slug: "aiot-vertical-farming" }),
    })
  ).json();
  assert.equal(starOn.starred, true);
  assert.equal(starOn.stars_count, initialProj.stars_count + 1);

  const starOff = await (
    await fetch(`${baseUrl}/api/stars/toggle`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ session_id: sid, slug: "aiot-vertical-farming" }),
    })
  ).json();
  assert.equal(starOff.starred, false);
  assert.equal(starOff.stars_count, initialProj.stars_count);

  const badInquiry = await fetch(`${baseUrl}/api/inquiries`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      sender_name: "HR",
      sender_email: "bad-email",
      subject: "Hi",
      body: "Hello there",
    }),
  });
  assert.equal(badInquiry.status, 422);

  const okInquiry = await fetch(`${baseUrl}/api/inquiries`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      sender_name: "Hiring Lead",
      sender_email: "lead@company.com",
      role_context: "Recruiter",
      subject: "MERN Full-Stack Role",
      body: "Great GitHub profile portfolio!",
      starred_repos: ["aiot-vertical-farming"],
    }),
  });
  assert.equal(okInquiry.status, 201);
  const created = await okInquiry.json();
  assert.equal("sender_email" in created, false);

  const listed = await (await fetch(`${baseUrl}/api/inquiries`)).json();
  assert.equal(listed.length, 1);
  assert.equal("sender_email" in listed[0], false);
});
