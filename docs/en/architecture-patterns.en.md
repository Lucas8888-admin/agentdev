# Architecture Pattern Analysis (English)

> AGPL's copyleft scope depends on whether something is a derivative work, and that
> depends on architectural coupling. Twelve patterns, each with a verdict.
> Chinese original: [../architecture-patterns.md](../architecture-patterns.md).
> Not legal advice.

## The four coupling dimensions

| Dimension | High coupling (leans derivative) | Low coupling (leans independent) |
|---|---|---|
| **Compilation** | Same compilation unit / build artifact | Separate builds, separate releases |
| **Linking** | Static linking, symbol resolution | Runtime loading, process boundary |
| **Memory** | Shared address space and objects | Separate address spaces |
| **Data** | Shared internal structures, private protocol | Standard protocols, serialization boundary |

All four high → almost certainly a derivative work. All four low → usually not.
Mixed → grey.

---

## 1. Dynamic linking an AGPL library

```
your program ──dlopen/dynamic link──> libxxx.so (AGPL)
```

**Verdict**: ⚠️ **Very likely a derivative work**

**Reasoning**: LGPL has the dynamic-linking exemption; **AGPL does not**. AGPL looks
at whether the parts are "intimate" — dynamic linking still shares address space,
symbols, and data structures.

**Risk**: High. This is the single most common trap, usually because people apply
GPL/LGPL intuition to AGPL.

**Remedy**: separate process, or a commercial license.

---

## 2. Static linking

```
your code + AGPL code ──compile──> one executable
```

**Verdict**: ❌ **Derivative work**

Same compilation unit, same executable. Not disputed.

**Remedy**: none technical. Open-source, replace the library, or buy a license.

---

## 3. Separate process + CLI

```
your program ──fork/exec + argv──> agpl-tool
```

**Verdict**: ✅ **Usually not a derivative work**

Clean process boundary, standard OS interface, no shared memory. The safest
integration pattern.

**Cautions**:
- If you exchange internal data structures over stdin/stdout (rather than
  user-visible text), coupling rises.
- If `agpl-tool` is a thin shell and the real logic is in your code, it may be
  treated as circumvention.
- You still owe AGPL obligations for `agpl-tool` itself if you distribute it.

---

## 4. Separate process + HTTP / gRPC

**Verdict**: ⚠️ **Usually not, but contested**

Network boundary + standard protocol + serialization boundary = three layers of
separation. The contested point is "intimate": if the two services must be
deployed together, share configuration, or share internal database schemas, they
may be treated as one work.

**Recommendations**:
- Keep deployments and upgrade cycles independent.
- Use standard protocols (HTTP/JSON, gRPC/protobuf), not private binary protocols.
- Do not share internal tables in a database schema.
- Document the boundary explicitly.

---

## 5. In-process plugin

```
your program ──dlopen / classloader──> AGPL plugin
```

**Verdict**: ❌ **Derivative work**

Same process, same address space, shared symbols. This cuts both ways: if your
main program is AGPL, closed-source plugins are also derivatives.

---

## 6. Microservices / containers

```
┌─────────────┐   ┌─────────────┐
│ your svc    │   │ AGPL svc    │
│ (closed)    │──>│ (container) │
└─────────────┘   └─────────────┘
```

**Verdict**: ✅ **Usually not**

Separate deployment units, processes, filesystems, network communication.
Container isolation is a favorable signal but **not decisive** — what matters is
whether code and build are shared.

**Red lines**:
- ❌ one Dockerfile building both
- ❌ one git repo released together
- ❌ shared memory/files for internal structures
- ✅ separate builds, separate releases, API communication

---

## 7. Frontend + AGPL backend

**Verdict**: ⚠️ **The most contested combination in AGPL**

| Reading | Reasoning | Result |
|---|---|---|
| **Permissive** | The frontend is a separate program over standard HTTP | Frontend may stay closed |
| **Moderate** | Frontend and backend are two parts of one product | Frontend should be open |
| **Strict** | Users interact through the frontend, so Section 13 covers the whole product | Frontend should be open |

**Risk**: **High.** This architecture is the most likely to draw a claim.

**Recommendations**:
1. Generic SPA with no backend-specific logic and independently replaceable →
   argue independence, but document it.
2. Shared type definitions, shared code, built together → treat as one work.
3. **When unsure, open-source the whole thing or buy a license.** Do not gamble.

---

## 8. Build-time tooling (CI / dev tools)

**Verdict**: ✅ **Usually not**

Tool input/output is not a derivative work. An extension of "output is not covered".

**Cautions**: if you distribute the tool, AGPL distribution obligations apply. If
the output embeds the tool's own runtime or template code, analyze case by case.

---

## 9. Code generators

**Verdict**: ⚠️ **Depends on whether the output embeds the generator's expression**

- Pure mechanical transformation (structure determined by input) → usually not a derivative.
- Output containing substantial fixed text/code from the generator → may be a derivative.

**Recommendation**: inspect the output for large blocks originating in the generator.

---

## 10. Embedded / firmware

**Verdict**: ❌ **Distribution + Installation Information**

Shipping is distribution (Section 6). If the device is a User Product, Installation
Information is also required (anti-Tivoization).

**Risk**: **Extremely high.** The heaviest obligation set in AGPL.

**Checklist**:
- [ ] Provide the Corresponding Source
- [ ] Provide Installation Information: flashing method, signing keys, unlock procedure
- [ ] Ensure users can **technically** install modified versions
- [ ] Do not lock the bootloader, or provide an official unlock path
- [ ] Display Appropriate Legal Notices in the UI

**If you can't**: replace the component, or buy a license. "We gave them the source"
is not compliance — Section 6 requires the ability to install.

---

## 11. Shared database

**Verdict**: ✅ **Usually not**

Sharing data is not sharing code. Coupling rises if the services share internal
table structures and depend on each other's write ordering, but that is still
usually not a derivative work.

---

## 12. Serverless / FaaS

**Verdict**: ⚠️ **Depends on the layer**

- AGPL code invoked as a **separate process** → usually not a derivative.
- AGPL code **packaged into your function bundle** (same deployment unit) → derivative.

**Recommendation**: inspect how the deployment package is assembled. Anything in
the same zip/layer is treated as a derivative.

---

## Summary

| Pattern | Verdict | Risk | Mitigation |
|---|---|---|---|
| 1. Dynamic link | ⚠️ Likely | High | Separate process |
| 2. Static link | ❌ Yes | Certain | No technical fix |
| 3. Process + CLI | ✅ Usually no | Low | — |
| 4. Process + HTTP | ⚠️ Usually no | Medium | Independent deployment |
| 5. In-process plugin | ❌ Yes | Certain | Separate process |
| 6. Microservices | ✅ Usually no | Low–medium | No shared build |
| 7. Frontend + backend | ⚠️ Most contested | **High** | Open-source all, or buy |
| 8. Build tooling | ✅ Usually no | Low | — |
| 9. Code generator | ⚠️ Depends | Medium | Inspect output |
| 10. Embedded firmware | ❌ Distribution + info | **Extreme** | Open-source all, or buy |
| 11. Shared DB | ✅ Usually no | Low | — |
| 12. Serverless | ⚠️ Depends | Medium | Separate deployment |

## Decision order

1. **Can you change the architecture to a clearly safe pattern?** (separate process
   + standard protocol) — cheaper than any legal analysis.
2. **Can you open-source the whole work?** — AGPL allows commercial use.
3. **Otherwise buy a commercial license.** — the only remaining lawful path.
4. **Do not gamble on "probably not."** The downside is an entire product line.
