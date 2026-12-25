# PawLoop demo video script (under 3 minutes, judge criteria mapped)

Format: screen recording of the live app, burned-in English captions, no
presenter face needed. Each shot names the criterion it proves.

- 0:00–0:15 Problem (Impact 30%): "Small shelters guess which animal to
  push today, and donors are asked to trust the money was used well."
  On screen: Today dispatch queue.
- 0:15–0:45 Decision (Data Science 30%): queue ranked by Long-Wait Risk;
  open the top animal. "Risk raises promotion priority. It never hides an
  animal, and a shelter override is recorded with its reason."
- 0:45–1:10 Live rescore (Functionality & UX 20%): Add a fresh animal with
  no login; risk, priority, foster weeks, kit cost, donor rank and ask all
  change on screen.
- 1:10–1:35 Money trail (Impact 30%): Donor Match funds one concrete need;
  the pledge lands in the Trust Ledger awaiting receipt; confirm receipt.
  "Simulated here. In production a licensed provider pays the verified
  shelter or clinic directly. PawLoop never holds funds."
- 1:35–2:05 Evidence (Data Science 30%): official starter AUC 0.6790 vs
  logistic 0.6541, GroupKFold by rescuer so no rescuer leaks across folds,
  slice audit with the weakest group only 0.0099 below overall, exact-model
  lever deltas for the top animal, input coverage table.
- 2:05–2:30 Cost (Operating Cost & Margin 10%): move the margin calculator
  live — donors, gift, premium, sponsor, human support. Default RM975 gross,
  about RM62 fees, about RM913 net before support; hosting and browser
  inference RM0 per 1,000 users; break-even donors update on screen.
- 2:30–2:50 Close (Writeup & Video 10%): download the evidence pack.
  "One animal, one profile, one ledger. Simulated money, fictional profiles
  and model limits are labelled in the interface, not buried in a footnote."

Recording checklist: fresh browser profile, 1080p, captions burned in,
cursor visible, no personal data on screen, simulated-money label in the
headbar visible in every shot, total runtime under 3:00.
