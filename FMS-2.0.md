# RFC: Floating Moat Standard

**Author:** Deric J. McHenry
**Entity:** Ello Cello LLC
**Contact:** burnmydays@proton.me
**Date:** March 2, 2026
**Status:** Proposed Standard
**Category:** Strategic Defensibility / Systems Governance
**Version:** 2.0
**License:** CC-BY-4.0

---

## Abstract

This document defines the Floating Moat Standard (FMS), an inclusive, falsifiable framework for classifying competitive defensibility based on expiration-clock deferral. The central insight is that all competitive advantages possess some degree of "float" — the period before an adversary's competitive clock begins ticking — and that the strength of any moat is determined not by its magnitude but by the robustness of the *threshold trigger* that activates its expiration clock.

The standard introduces a five-tier classification spanning the full spectrum of competitive advantages. Tier 1 (Commodity) covers advantages whose clock starts upon mere visibility, offering days to months of float. Tier 2 (Weak Float) covers secrecy-dependent advantages vulnerable to disclosure or reverse engineering. Tier 3 (Moderate Float) captures path-dependent capabilities where replication requires meaningful investment but the competitive gap is quantifiable upon observation. Tier 4 (Strong Float) identifies systems whose clock starts only upon sustained operation under partial constraint symmetry. Tier 5 (Deep/Constitutional Float) defines the strongest class: systems whose expiration clock does not begin until an adversary undertakes sustained, correct operation under full constraint symmetry — including identical invariants, ordering requirements, and operational responsibilities.

For Tier 5 classification, the standard defines four necessary and sufficient conditions (FMS-1 through FMS-4): (1) operation-dependent defensibility that cannot be eroded through inspection or static analysis alone; (2) irreversible accrual of state that is non-replayable and causally dependent on the full sequential history of prior operations; (3) interaction-revealed authenticity whereby imitation is detectable only through live engagement with the original system's operational lineage; and (4) deferred expiration such that the competitive clock commences only upon sustained, constraint-symmetric operation by an adversary.

The framework is designed to be falsifiable: any claim of Tier 5 classification can be tested against the four FMS conditions, and systems that rely solely on architectural assertion, documentation, or external certification are explicitly excluded. The standard provides an evaluation checklist, strategic implications for builders and investors at each tier, analysis of tier mobility (both upward strengthening and downward degradation), and a formal category-theoretic characterization of the product structure underlying deep float. All moats eventually expire; the standard asserts asymmetric longevity, not permanence, and encourages honest self-assessment of where a system sits on the spectrum.

---

## 1. Motivation

All competitive advantages eventually expire. The critical question is not *whether* a moat erodes, but *when the erosion clock starts*.

Conventional moat classifications — economic moats, network effects, switching costs, data gravity, economies of scale, path-dependent capabilities — fail to distinguish between systems whose expiration timeline begins upon visibility and those whose timeline is structurally deferred. This standard provides an inclusive, spectrum-based framework for evaluating any moat according to the robustness of its deferral mechanism.

The insight is simple: before the competitive clock starts, a moat is **floating**. The longer and more robustly it floats, the more asymmetric the defender's advantage. Low-float moats are not worthless — they demand speed. High-float moats buy time. The framework encourages honest self-assessment rather than hype.

---

## 2. Context: Existing Moat Types

Strategy literature recognizes several time-based competitive advantages, including path-dependent capabilities where firms accumulate experience and judgment that cannot be obtained except through lived operational history. These advantages are often costly or difficult to imitate due to social complexity, organizational culture, or accumulated tacit knowledge.

### 2.1 Fixed-Expiration Moats

Traditional moats — whether based on patents, network effects, economies of scale, or path-dependent capabilities — share a common characteristic: their expiration timeline begins when the advantage becomes visible to competitors. A competitor observing Toyota's manufacturing culture or Google's search quality can immediately begin the clock on catching up. The gap may be large and the effort costly, but the competitive timeline is knowable and actively shrinking from day one of visibility.

### 2.2 The Critical Distinction

Floating moats differ not in whether they can be caught, but in *when the catch-up period begins*. Most moats have a fixed expiration timeline relative to the defender's position. Floating moats defer expiration until a threshold trigger is met — and the more robust that trigger, the longer the float. This creates asymmetric stability: the defender continues advancing while potential competitors have not yet started their catch-up timeline.

---

## 3. Core Definitions

### 3.1 Expiration Clock

The countdown period after which a moat can be meaningfully eroded or duplicated by a competent adversary. The clock starts only when the *threshold trigger* is met.

### 3.2 Threshold Trigger

The event or condition that activates the expiration clock. This is the pivotal concept in the Floating Moat framework. Examples range from simple visibility (weak float) to sustained constraint-symmetric operation (deep float). The trigger determines a moat's tier.

### 3.3 Irreversible Accrual

State changes produced by system operation that cannot be backfilled, replayed, simulated, or fast-forwarded faster than real-time execution under equivalent constraints. Critically, each state transition must be *causally dependent* on all prior valid operations in their original ordering — meaning the system's current state is a function of its entire sequential history, and no mechanism exists by which an adversary could generate an equivalent chain faster than real-time sequential execution. Present in strong and deep floats; optional for weaker tiers.

### 3.4 Constraint Symmetry

A condition in which an adversary must operate under materially identical rules, invariants, ordering requirements, and operational responsibilities as the original system to challenge its authority. Required for the strongest tiers of float.

Full constraint symmetry (required for Tier 5) comprises four simultaneous sub-requirements:

1. **Invariant Equivalence:** The adversary must enforce materially identical invariants governing what constitutes a valid operation. Relaxing any invariant breaks symmetry.
2. **Ordering Equivalence:** Operations cannot be parallelized, batch-executed, or reordered. The sequential, real-time nature of the operational chain is itself a constraint that must be matched.
3. **Responsibility Equivalence:** All real-time enforcement obligations — including governance, dispute resolution, and operational maintenance — must be borne equivalently. Outsourcing or deferring responsibilities breaks symmetry.
4. **No Shortcut Paths:** There must be no mechanism by which the adversary can simulate, compress, or accelerate the accrual of operational history. Constraint symmetry is defeated if any substitute path exists.

Partial constraint symmetry (sufficient for Tier 4) requires that some but not all of these sub-requirements are met. The distinction between Tier 4 and Tier 5 rests on whether the adversary must satisfy *all four* simultaneously.

---

## 4. The Moat Float Spectrum: Five-Tier Classification

A system has a Floating Moat if its expiration clock is deferred until a threshold trigger is met. Float strength varies by trigger robustness. The following five tiers provide an inclusive classification applicable to any competitive advantage.

### 4.1 Tier 1: Commodity / No Real Float

> **Threshold Trigger:** Existence or visibility.
> **Float Duration:** Days to months.
> **Risk Profile:** Extremely high — must move ultra-fast.
> **Named Example:** Copycat mobile apps, basic API wrappers, pure performance edges.

The competitive clock starts the moment the advantage is visible. There is no meaningful deferral. These are sprint bets: build fast, capture value fast, or be displaced.

**Strategic Implications:** For builders, Tier 1 demands extreme velocity and aggressive go-to-market before copycats emerge. Capital must convert to users before the window closes. For investors, these are high-risk / high-speed bets — the play is timing and execution, not durability. Fundraising at Tier 1 requires demonstrating speed-to-market, not defensibility. Exit strategy should assume the moat dissolves within months of visibility.

### 4.2 Tier 2: Weak Float

> **Threshold Trigger:** Disclosure, reverse engineering, or leak.
> **Float Duration:** Months to 1–2 years.
> **Risk Profile:** High — velocity is everything.
> **Named Example:** Coca-Cola's secret formula; temporary first-mover tech leads; trade secrets.

The advantage floats as long as it remains undisclosed. Once visible or reverse-engineered, the clock starts immediately. Secrecy is the deferral mechanism, and secrecy is fragile.

**Strategic Implications:** For builders, Tier 2 means your moat is one leak, one hire, or one reverse-engineering effort away from evaporation. Invest in secrecy infrastructure (NDAs, compartmentalization) but do not confuse secrecy with durability. For investors, Tier 2 is investable but must be paired with execution velocity — the float buys a window, not a fortress. Evaluate the quality of the secrecy mechanism and the likelihood of disclosure. The honest pitch is "we have a head start and we're running."

### 4.3 Tier 3: Moderate Float

> **Threshold Trigger:** Meaningful replication attempt requiring investment.
> **Float Duration:** 2–5 years.
> **Risk Profile:** Medium — execution still critical.
> **Named Example:** Toyota's Lean Manufacturing System (BCG resource-based view); network effects with moderate lock-in; brand + distribution moats.

Visibility alone does not start the clock — the adversary must commit meaningful resources to replication. However, the gap is quantifiable upon observation. These are path-dependent moats: the competitive timeline is knowable, and the adversary can immediately assess "we are X years behind" and begin closing.

**Strategic Implications:** For builders, Tier 3 is the most common "real moat" in startups and established firms alike. It rewards sustained execution and compounding operational knowledge. The danger is complacency — because the gap feels large, defenders underestimate how quickly well-resourced adversaries can close it. For investors, Tier 3 offers predictable risk/return profiles: the moat is real, the timeline is modelable, and the competitive dynamics are analyzable. Standard due diligence applies. The key question is: "How fast is the fastest plausible replicator, and are we ahead of that timeline?"

### 4.4 Tier 4: Strong Float

> **Threshold Trigger:** Sustained operation under partial constraint symmetry.
> **Float Duration:** 5–10+ years.
> **Risk Profile:** Lower — compounding advantage.
> **Named Example:** NVIDIA's CUDA ecosystem (deep switching costs + developer lock-in); Bitcoin's consensus mechanism (proof-of-work lineage); long-lived standards participation.

The clock starts only when an adversary commits to sustained operation under materially similar (though not necessarily identical) constraints. Mere observation or investment does not suffice. These moats compound: the longer you run, the harder the catch-up.

**Strategic Implications:** For builders, Tier 4 is where compounding begins to work decisively in your favor. Each year of operation widens the gap in a way that money alone cannot close — the adversary must commit sustained operational effort, not just capital. For investors, Tier 4 systems are rare and highly defensible. The competitive dynamics shift from "can they replicate?" to "will they commit years of sustained operation to try?" Most rational competitors will not. The key question is: "What would it take for a well-funded adversary to actually start their clock?" If the answer involves years of sustained parallel operation, you're looking at a strong float.

### 4.5 Tier 5: Deep / Constitutional Float

> **Threshold Trigger:** Sustained operation under **full** constraint symmetry.
> **Float Duration:** 10–50+ years (generational).
> **Risk Profile:** Very low relative to category — time is the ally.
> **Named Example:** U.S. Common Law System; IETF Standards Process; U.S. Constitution; Mo§es™ Protocol.

This is the strongest form of float. The expiration clock does not begin until an adversary undertakes sustained, correct operation under *full* constraint symmetry — including identical invariants, ordering requirements, and operational responsibilities. Observation alone provides no competitive advantage whatsoever. The gap is not merely large; it is **not yet defined** until the adversary engages.

A system qualifies for Tier 5 if and only if it satisfies all four FMS conditions defined in Section 5.

**Strategic Implications:** For builders, Tier 5 is the endgame of defensibility. Your system's value increases with every unit of time it operates, and that value is structurally inaccessible to anyone who has not also operated under equivalent constraints for equivalent duration. Capital cannot substitute for time. Observation cannot substitute for operation. The strategic posture shifts from defending against competition to simply continuing to operate — time itself becomes the competitive weapon. For investors, Tier 5 systems represent a category that conventional moat analysis cannot properly value. Standard competitive advantage period (CAP) models assume the gap is knowable and shrinking; in Tier 5, the gap is not yet defined for any adversary who has not started. The honest pitch is not "we're ahead" — it's "no one has started the race yet, and starting requires becoming us."

---

## 5. Strong Floating Moat Criteria (FMS-1 through FMS-4)

For Tier 5 classification, a system must satisfy all four of the following conditions. These constitute a necessary and sufficient criterion:

### FMS-1: Operation-Dependent Defensibility

The system's defensibility cannot be evaluated, duplicated, or eroded solely through inspection, disclosure, reverse engineering, or static analysis.

### FMS-2: Irreversible Accrual

Each valid operation produces state that is non-replayable and constrains future system evolution in a manner that accumulates only through continued real-time operation. Such state cannot be backfilled, replayed, simulated, or fast-forwarded faster than real-time execution under equivalent constraints.

### FMS-3: Interaction-Revealed Authenticity

Imitation or forgery is revealed through attempted interaction with the original system (or its operational lineage) rather than through external claims, certifications, or static proofs.

### FMS-4: Deferred Expiration

The moat's expiration clock begins only when an adversary undertakes sustained, correct operation under full constraint symmetry (including invariants, ordering, and responsibility). Observation alone does not initiate the expiration clock.

---

## 6. Key Distinction from Path-Dependent Moats

While path-dependent capabilities (Tier 3) require time to develop and are costly to imitate, their competitive timeline begins immediately upon visibility. An observer can assess "we are X years behind" and begin closing the gap. The gap is large but knowable.

Deep floating moats (Tier 5) differ in that observation alone does not start the competitive clock — only commitment to constraint-symmetric operation does. The gap is not merely large; it is not yet defined until the adversary engages. The defender's lead compounds indefinitely until the adversary begins, creating a moat that "floats" ahead of pursuit.

---

## 7. Formal Structure

The Floating Moat can be understood through the lens of category theory's universal property of products. Consider the following commutative diagram:

```
        E -----P₂-----> B
        |  \             |
        |    e (unique)  |
       P₁     \         g
        |      v         |
        |    A × B --π₂->B
        |      |         |
        v     π₁        g
        A      |         v
         \     v
          f--> A ---f--> C
```

**Interpretation:**

- **A** = Operational history (irreversible accrual)
- **B** = Constraint symmetry conditions
- **A × B** = The Floating Moat (product of history and symmetry)
- **π₁, π₂** = Canonical projections (you need *both* components)
- **C** = Defensibility outcome
- **f, g** = Paths to defensibility (history alone via f, constraints alone via g)
- **E** = Any external system claiming moat status
- **e** = The unique factoring morphism — E reaches C through A × B if and only if it satisfies both P₁ (operational history) and P₂ (constraint symmetry) simultaneously

The universal property guarantees that any system E claiming to reach defensibility C must factor uniquely through the product A × B. There is no shortcut: you cannot reach C by satisfying history (A) or constraints (B) in isolation. The Floating Moat *is* the product.

---

## 8. Exclusions

The following do not qualify as Floating Moats (Tier 5). They may qualify at lower tiers:

- Patents or legal exclusivity alone (fixed expiration, no operational dependency)
- Data accumulation without constraint symmetry (replicable via purchase or generation)
- Complexity or obscurity (delays but does not structurally defer the clock)
- Scale advantages (achievable through resource commitment alone)
- Network effects absent irreversible accrual (no non-replayable state per operation)
- Cryptographic primitives in isolation (static proof, not interaction-revealed)
- Consumer software or AI models with primarily feature/performance advantages
- Path-dependent capabilities where competitive timeline begins upon visibility
- Provenance or authenticity tools with bolt-on lineage (not causally embedded)

---

## 9. Expiration

All floating moats eventually expire. The standard asserts asymmetric longevity, not permanence.

- **Tier 1–2 moats** expire rapidly once triggered — velocity is the only defense.
- **Tier 3 moats** expire on knowable timelines once replication begins.
- **Tier 4–5 moats** expire only when an adversary completes equivalent operational history under equivalent constraints. The critical property is not that replication is impossible, but that the replication timeline does not begin until constraint-symmetric operation commences.

Low-float moats demand speed. High-float moats buy time. Neither is inherently superior — the right tier depends on the system's context, ambition, and operational commitment.

---

## 10. Examples (Non-Normative)

### 10.1 Tier 5: Deep / Constitutional Float

**U.S. Common Law System** — Authority accrues through sustained application of precedent under symmetric evidentiary rules. Replication requires equivalent historical case lineage, not mere codification or observation. Clock deferred until equivalent judicial operation.

**IETF Standards Process** — Legitimacy derives from irreversible participation history and consensus accrual. Cannot be replicated by reading RFCs — requires sustained contribution under symmetric governance.

**U.S. Constitution** — Legitimacy tied to ratification lineage combined with lived interpretation under constraint symmetry. Static text alone does not confer authority.

**Mo§es™ Protocol** — Authority accrues via non-replayable user commitments bound to origin cycles. Lineage-enforced personal sovereignty where each operation constrains future evolution irreversibly.

### 10.2 Tier 4: Strong Float

**Bitcoin Consensus Mechanism** — Each block adds non-replayable proof-of-work state. Network rejects invalid chains via interaction. Clock deferred until sustained mining under symmetric rules.

**NVIDIA CUDA Ecosystem** — Deep switching costs and developer lock-in require sustained alternative ecosystem operation. Observation starts assessment but not meaningful erosion.

### 10.3 Tier 3: Moderate Float

**Toyota's Lean Manufacturing System** — Path-dependent tacit knowledge accumulates over decades, but competitors (e.g., Ford) can assess the gap and begin replication upon observation. Clock starts on first meaningful replication attempt.

### 10.4 Tier 2: Weak Float

**Coca-Cola's Secret Formula** — Floats via secrecy/obscurity. Clock starts on disclosure or successful reverse engineering. Fragile deferral.

### 10.5 Tier 1: Commodity / No Float

**OpenAI's GPT Models** — Performance advantages erode upon visibility, open-sourcing, or competitive release. No deferred clock — competitive timeline begins immediately.

---

## 11. Security Considerations

Claims of floating moats should be treated as falsifiable hypotheses. Evaluation requires:

1. **Identify the threshold trigger.** What event starts the competitive clock?
2. **Assess trigger robustness.** How easily can the trigger be met? (Determines tier.)
3. **For Tier 5 claims:** The system MUST demonstrate both deferred expiration behavior and interaction-revealed authenticity in practice. Absence of either invalidates the claim.

Systems asserting Tier 5 compliance that rely solely on architectural assertion, documentation, or external certification do not satisfy FMS-3 and therefore do not qualify.

---

## 12. Implementation Considerations (Non-Normative)

Implementers targeting Tier 4–5 MUST ensure irreversible accrual cannot be simulated, backfilled, or accelerated beyond real-time operation under symmetry.

Reference implementations should explicitly demonstrate failure modes when interaction is attempted without equivalent history or invariants, including but not limited to:

- Drift detection upon imitation interaction
- Admissibility rejection upon lineage mismatch
- Provenance discontinuity upon reconstruction without constraint-symmetric history

---

## 13. Tier Mobility

Moat tiers are not permanent classifications. Systems can move between tiers — both upward and downward — based on changes in their operational structure, competitive environment, or constraint architecture.

### 13.1 Upward Mobility (Strengthening Float)

A system can ascend tiers by progressively hardening its deferral mechanism:

- **Tier 1 → Tier 2:** Introduce secrecy or obfuscation layers. This is the weakest upgrade — it buys time but remains fragile.
- **Tier 2 → Tier 3:** Transition from secrecy-dependent to execution-dependent defensibility. Build path-dependent operational knowledge that requires meaningful investment to replicate even after disclosure.
- **Tier 3 → Tier 4:** Introduce constraint symmetry requirements. Design the system so that replication demands not just investment but sustained operation under materially similar constraints.
- **Tier 4 → Tier 5:** Achieve full constraint symmetry across all four sub-requirements (invariants, ordering, responsibilities, no shortcuts). Ensure irreversible accrual is causally dependent and interaction-revealed authenticity is operational. This is the hardest transition and cannot be bolted on — it must be architecturally foundational.

### 13.2 Downward Mobility (Float Degradation)

A system's tier can degrade through:

- **Disclosure events:** Leaks, open-sourcing, or reverse engineering can collapse Tier 2 systems to Tier 1 instantly.
- **Constraint relaxation:** If a system relaxes its operational constraints (e.g., to scale faster or reduce costs), it may lose the symmetry requirements that supported its tier. A Tier 5 system that relaxes ordering requirements degrades to Tier 4 or lower.
- **Simulation breakthroughs:** If an adversary discovers a way to simulate or fast-forward operational history (e.g., through AI-generated synthetic data that passes authenticity checks), the irreversible accrual condition may weaken.
- **Bolt-on erosion:** Systems that achieve tier status through add-on mechanisms rather than foundational architecture are vulnerable to degradation when the add-on is circumvented or separated from the core system.

The key insight is that *building toward* a higher tier is a valid and encouraged strategy. Not every system needs to be Tier 5 from day one. A Tier 2 system that is consciously building toward Tier 4 through operational hardening is strategically sound — as long as the builder is honest about their current tier and its implications.

---

## 14. Standards Process

The Floating Moat Standard follows a lightweight, independent RFC model inspired by the spirit of IETF/IRTF processes without their bureaucratic overhead. The standard itself is designed to embody its own principles: influencing its evolution requires sustained engagement under symmetric conditions — not merely observing or commenting from the outside.

### 14.1 Status Track

- **Proposed Standard (current)** — Initial release, open for public comment. No demonstrated implementations required.
- **Draft Standard** — Achieved after 6–12 months of public discussion *and* at least one demonstrated implementation that satisfies the evaluation checklist (Appendix A). Reference implementations must be independently verifiable.
- **Standard** — Achieved upon multiple independent operations under constraint symmetry and/or broad citation and adoption in strategy, governance, or systems literature.

### 14.2 Comment Periods

Each major version release opens a 3–6 month public comment period. Comments are tracked via the canonical GitHub repository. Substantive comments that demonstrate understanding of constraint symmetry (per FMS-4) receive priority consideration.

### 14.3 Versioning

- **Minor versions** (e.g., 2.1): Clarifications, additional examples, formatting. Core definitions and FMS conditions unchanged.
- **Major versions** (e.g., 3.0): Changes to core definitions, tier structure, or FMS conditions. Requires public comment period and explicit justification.
- **Falsifiability gate:** Any revision MUST preserve the falsifiable nature of the FMS conditions. Changes that weaken falsifiability or make the standard unfalsifiable are rejected by design.

### 14.4 Contributing

Contributions are accepted via the canonical GitHub repository. The contribution model reflects the floating moat principle: to influence the standard's direction, contributors must demonstrate sustained engagement and understanding of constraint symmetry. Major changes require a public comment period and cannot be imposed through one-time interventions — mirroring the standard's own assertion that authority accrues through sustained, symmetric operation.

---

## 15. References (Informative)

- Buffett, W. — Economic moats and durable competitive advantage
- Morningstar — Wide / Narrow / No Moat classification framework
- Damodaran, A. — Competitive Advantage Period (CAP) models
- BCG Strategy Institute — Path-dependent capabilities and resource-based competitive advantage
- General literature on Goodhart's law, irreversible processes, and constraint-based systems design
- Mac Lane, S. — *Categories for the Working Mathematician* (product universal property)

---

## Appendix A: Floating Moat Evaluation Checklist

### Step 1: Identify Your Tier

1. **What is your threshold trigger?** (What event starts the competitive clock?)
2. **How robust is the deferral?**
   - Existence/visibility → Tier 1 (Commodity)
   - Disclosure/reverse engineering → Tier 2 (Weak Float)
   - Meaningful replication investment → Tier 3 (Moderate Float)
   - Sustained operation under partial symmetry → Tier 4 (Strong Float)
   - Sustained operation under full constraint symmetry → Tier 5 (Deep Float)

### Step 2: Tier 5 Verification (FMS-1 through FMS-4)

If claiming Tier 5, all four must be **Yes**:

- Can defensibility be eroded purely by reading code/docs or inspecting state? → **No** → FMS-1 ✓
- Does each valid operation add state that cannot be forged or replayed faster than real time? → **Yes** → FMS-2 ✓
- Is imitation/forgery detectable only through live interaction with the original lineage? → **Yes** → FMS-3 ✓
- Does the real competitive clock start only after an adversary begins sustained operation under identical constraints? → **Yes** → FMS-4 ✓

All four must pass for Tier 5 classification.

---

## Appendix B: Five-Tier Summary Table

| Tier | Name | Clock Trigger | Float Duration | Risk |
|------|------|---------------|----------------|------|
| 1 | Commodity | Existence / Visibility | Days–months | Extreme |
| 2 | Weak Float | Disclosure / Reverse eng. | Months–2 yr | High |
| 3 | Moderate Float | Replication investment | 2–5 yr | Medium |
| 4 | Strong Float | Partial symmetry ops | 5–10+ yr | Lower |
| 5 | Deep Float | Full constraint symmetry | 10–50+ yr | Very low |

---

## Appendix C: Provenance / Verification

- **Canonical archival:** [Zenodo DOI — to be inserted upon upload]
- **SHA-256 hash of this document (PDF):** [to be computed upon Zenodo archival]
- **Public record thread:** [X thread link — to be inserted upon posting]
- **Related filing:** Provisional Patent Application — "System and Method for Establishing Operation-Dependent Defensibility through Irreversible Accrual, Deferred Competitive Expiration, and Interaction-Revealed Authenticity Verification"
- **Related filing:** U.S. Provisional Application No. 63/991,282
