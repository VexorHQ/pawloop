# PawLoop OS — Fundraising Dispatch for Small Shelters

Small shelters rarely lack compassion. They lack staff time, data, and a credible way to turn attention into money for a specific animal. A rescuer posts manually, guesses which animal to push today, guesses the asking amount, then asks donors to trust the money was used well. Older, larger, unsterilised, poorly photographed animals quietly sink.

PawLoop OS is built on one rule: one animal, one profile, one ledger. Seven modules share one registry. ColonyCare flags where TNR and vaccination vouchers prevent the next litter. CareSplit breaks a veterinary bill into fundable milestones. FosterBridge matches foster homes and funds the kit that makes fostering possible. Story Studio turns registry data into a shareable page and poster. Community Quest unlocks a sponsor pool for verified engagement, with trust scoring and rate limits. Premium Pet Passport gives owners reminders and allocates part of each payment to shelters. Donor Match ranks concrete needs against a donor's budget and recommends the ask.

The loop is the product: find risk, fund treatment, place the animal, publish the story, unlock sponsor money, direct donors to a concrete need, record every milestone in the Trust Ledger, and feed outcomes back into tomorrow's priority queue.

## The model and the decision it drives

Long-Wait Risk estimates the probability that a listing waits over roughly 30 days, target AdoptionSpeed >= 3 in the official starter data. The model is HistGradientBoosting with sentiment and photo-metadata features, Platt-calibrated, and its exact 109 exported trees run in the browser. A high score raises promotion priority, lengthens the foster forecast, improves donor-match rank, informs the ask, and powers Scenario Lab counterfactuals. It never hides or rejects an animal, and a shelter override is recorded with its reason.

Supporting scores for medical urgency, foster deadlines, colony surge, donor fit and quest trust are transparent rules, labelled as such. CareSplit is not a diagnosis. Colony locations are regions, never exact coordinates.

## Validation without leakage

Training used 14,993 labelled profiles and 5,595 rescuer groups. Validation is 5-fold GroupKFold by RescuerID, so no rescuer appears on both sides of a fold; Platt calibration uses an inner group split. Sentiment coverage is 96.3% and photo-metadata coverage 97.7%. No competition data is redistributed.

Official out-of-fold results: AUC 0.6790, average precision 0.6726, Brier 0.2258. The logistic baseline on identical folds reaches AUC 0.6541, AP 0.6483, Brier 0.2319, so the gradient boosting model improves AUC by 0.0249 and AP by 0.0243 with better calibration error. Slice AUCs stay close: dogs 0.6799, cats 0.6691, male 0.6765, female 0.6812, mixed or unknown 0.6719. The weakest slice is only 0.0099 below overall AUC. Permutation importance is led by age x quantity, Breed1, sterilisation and photo label score.

The web profile does not collect every training field. Breed, colour, state, sentiment and photo metadata use the exported training median or mode, exactly as the notebook imputes missing values, and the Evidence page labels this openly. Metrics are therefore official notebook out-of-fold evidence, not a field-accuracy promise for a new shelter.

## Who pays, and how money reaches the rescuer

Donors fund concrete needs once or monthly. Sponsors fund foster kits, TNR vouchers and matching pools. Community and CSR sponsors fund the quest pool. Pet owners pay RM13 for Premium Pet Passport in the scenario below, part allocated to shelters. Shelters may pay for premium Story Studio tools.

In this submission money is simulated, labelled in the headbar, and no card details are collected. In production a licensed payment provider pays a verified shelter, rescuer, partner clinic or shelter-approved foster directly, released against milestones and receipts. PawLoop records status and evidence; it never holds funds. Quest money releases only after trust checks, and premium allocations appear in the same ledger donors see.

## Operating cost and margin per 1,000 active users

PawLoop is a static progressive web app. Fonts are self-hosted, inference runs in the browser from a 278 KB model file, data stays local, and the app works offline after first load. Hosting and inference cost approximately RM0 per 1,000 active users at this scale. The Evidence page includes a margin calculator so judges can move every assumption.

Default conservative scenario, labelled as assumption rather than traction: 20 donors giving RM35, 5 premium subscribers at RM13, and RM210 sponsor funding produce RM975 gross. Illustrative provider fees at 3% plus RM1.30 across 25 transactions are about RM62, leaving about RM913 before human support and moderation. Those people costs are real and stated separately. Even at one tenth of this conversion, compute remains near zero; verification, receipt moderation and support are the production costs that matter.

## Limits and what a judge can test

Profiles and photos in the submission are fictional and representative, labelled in the interface. Production needs shelter-supplied photos, verified organisations, a licensed provider, multi-tenant accounts and field validation with real outcomes. The public notebook, final video and identity gate remain submission steps, not claimed as finished here.

What already works end to end: add a fresh animal with no login, watch Long-Wait Risk, priority, foster weeks, kit cost, donor rank and ask change, fund a concrete need, and trace the simulated ringgit through one ledger at near-zero operating cost, with model limits printed beside the score.
