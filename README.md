# Portfolio — Fong-Yu (Yang) Lin

A responsive personal portfolio website showcasing my robot learning and software projects and professional experience.

[**View portfolio**](https://yanglin14.github.io/portfolio/) · [Browse the original portfolio (v1)](https://yanglin14.github.io/portfolio/archive/v1/) · [View v1 source](https://github.com/YangLin14/portfolio/tree/archive/portfolio-v1)

## Tech Stack

- **HTML5** — Semantic markup
- **CSS3** — Custom properties, CSS Grid, Flexbox, responsive breakpoints
- **JavaScript** — Timeline filters, grid view, photo viewer and San Diego clock
- **Typography** — System serif and sans-serif fonts

## Structure

```
├── index.html          # Main portfolio page
├── style.css           # Global styles & theming
├── script.js           # Interactions & live clock
├── projects/           # Individual project detail pages (19)
├── experience/         # Individual experience detail pages (9)
├── archive/v1/         # Original site preserved at bf96a42
├── assets/
│   ├── data/           # G1 simulation results (CSV)
│   ├── images/         # Project screenshots & photos
│   └── videos/         # Demo videos
└── docs/               # Project documentation files
```

## Featured Projects

- **[Agent Working Pattern](https://yanglin14.github.io/portfolio/projects/agent-working-pattern.html)** — A Python toolkit for handing off work between Claude Code and Codex, with an interactive review example and a delivery planning experiment.
- **Autonomous Rover Coverage** — A shared ROS 2 controller for simulated and physical runs, with five reports and demo videos.
- **[Unitree G1 Ping-Pong](https://yanglin14.github.io/portfolio/projects/g1-pingpong.html)** covers whole-body control with Triton Droids, including consecutive simulated feeds, two-robot rallies, an interactive bounce map and downloadable results (Isaac Lab, MuJoCo, PPO).
- **URKL T800 Multi-Motion Tracking**: one policy that chains kick, dodge, and punch on EngineAI's T800 (mjlab, MuJoCo, PPO)
- **Humanoid Robot Teleoperation**: wearable IMU teleoperation for a custom 10-DOF humanoid, CSE 145 (IsaacLab, MuJoCo, Holosoma)
- **LLM Spatial Grounding (Talk-to-Robot)**: where LLMs fail at turning language into robot goals (MuJoCo, SAC+HER, Gemini)
- **More Than Words**: Mandarin conversation card game with solo play and real-time multiplayer (Next.js, TypeScript, Supabase)
- **Ink & Light**: bilingual photography portfolio with per-photo link previews and a local publishing Studio (JavaScript, Cloudflare Workers, D1) — [inkandlight.page](https://inkandlight.page)
- **Love Ability Gym**: emotional intelligence training app (React, Vite, Supabase)
- **NewLedger**: cross-platform expense tracker (Flutter, Firebase, ML Kit)

## Other Projects

- **PromptGuard**: prompt-injection testing and system-prompt hardening for LLM products (Python)
- **Flashy**: AI flashcard platform (Next.js, Groq)
- The timeline includes all 19 projects, nine roles and three scholarships.

## Development

```bash
# Serve locally (any static server)
npx serve .
```

No build step required — this is a static HTML/CSS/JS site.

## License

© Fong-Yu (Yang) Lin. All Rights Reserved.
