# Plan: become known for real work

## The rule

People do not recognize claims. They recognize proof.
You have no proof today. So the plan is to make proof, in public, one small post at a time.

A blog is a witness. GitHub is a second witness. You need both.

## The stack (zero cost, zero JavaScript)

| Word | What it means |
| --- | --- |
| domain | the name people type, like `example.com`. Costs money. You do not need it. |
| DNS | the phone book that points a domain at a server. You do not need it. |
| CMS | a program that edits pages in a browser (WordPress). You do not need it. |
| static site | ready-made files that a server just hands out. That is what this is. |
| Markdown | plain text with `#`, `**` and backticks. Turns into a web page. |

GitHub Pages hosts this repository as a website. Free. Address:
`https://<username>.github.io/moon999/`

## What to write

Do not write "how to make malware". Write the things only you can write:

1. what you learned the hard way
2. what failed, and why
3. why Windows does the strange thing it does

Every post needs one artifact. An artifact is something a reader can check:

- a small tool in its own repository, with a README
- a file, a log, a hexdump, a screenshot
- a table of results
- a short C snippet that explains one idea

The artifact is the proof. The post is the explanation of the proof.

## Ten post ideas

1. Three ways a process can inject a thread, and what each one leaves behind.
2. I read the PEB for the first time. Here is the structure, field by field.
3. Why my first shellcode loader crashed, and the two bugs behind it.
4. A 60-line tool that dumps loaded modules of a foreign process.
5. Hooking a function: the IAT, the EAT, and inline. A diagram and one example each.
6. What an antivirus sees when you look at a file. Static vs dynamic checks.
7. Building the same tool in C and in Rust. Time, size, and pain.
8. How I set up a lab with one VM and no money.
9. Reading a real malware report and checking every claim against the binary.
10. What I got wrong about Windows memory protection.

## Cadence

- One post per two weeks. Not more.
- 800 to 1500 words. Long enough to be useful, short enough to finish.
- Keep a file called `ideas.md`. One line per idea. Never lose one.
- Write the artifact first, then the post. The post is easier that way.

## Distribution (a blog alone is invisible)

Post the link, plus two sentences of summary, in the places where these people are:

- X/Twitter, same handle everywhere
- Reddit: r/ReverseEngineering, r/Malware, r/netsec (read the rules first)
- 0x00sec and similar small security forums
- Discord servers for RE and Windows internals

Do not spam. One place per post, then answer the comments. Comments are the real audience.

## Proof beyond the blog

- Every tool gets its own repository and a README with a screenshot and a usage line.
- Later: a CTF write-up, a bug report, a CVE, or a talk at a local BSides.
  BSides call-for-papers are beginner friendly and cost nothing to submit.

## Guardrail (this protects you)

Keep the writing educational: concepts, analysis, defensive value, your own lab.
Do not publish ready-to-run code that is aimed at other people's machines.
That is what gets a GitHub account banned, and worse. Analysis travels further than payloads.

## First 30 days

| Day | Task |
| --- | --- |
| 1 | Push this repository. Turn on Pages. Check the site loads. |
| 2 | Fill `ideas.md` with 20 ideas. Do not judge them. |
| 3-9 | Build one small artifact. Put it in its own repository. |
| 10-14 | Write post 1 about that artifact. Publish. Share in one place. |
| 15-21 | Pick idea 2. Build, then write. |
| 22-30 | Publish post 2. Reply to every comment. Update `ideas.md`. |

After day 30: repeat. That is the whole method.
