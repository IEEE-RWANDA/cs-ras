# IEEE CS/RAS Rwanda Joint Chapter

[csras.ieeerwanda.org](https://csras.ieeerwanda.org) is the website of the IEEE Computer Society and IEEE Robotics and Automation Society Joint Chapter under the IEEE Rwanda Subsection.

## Local development

Run `npm ci` followed by `npm run dev`. Open [localhost:3000](http://localhost:3000).

Run `npm run lint` and `npm run build` to check changes before pushing.

## Content

- [Chapter information](src/site.ts) contains the navigation, society links, officers, upcoming events and technical topics.
- [Event archive](src/archive.json) contains event details, photo credits and album links.
- [LinkedIn graphics](linkedin) can be regenerated with `node linkedin/render.mjs` from the repository root.

## Deployment

Vercel builds the site directly from this GitHub repository. Pushes to `main` deploy to [csras.ieeerwanda.org](https://csras.ieeerwanda.org).
