# Architecture Pattern Analysis (English)

> The copyleft scope of the AGPL depends on whether a given component constitutes a
> derivative work, which in turn depends on architectural coupling. The following
> twelve patterns are each accompanied by a determination.
> Chinese original: [../architecture-patterns.md](../architecture-patterns.md).
> Not legal advice.

## The four coupling dimensions

| Dimension | High coupling (leans derivative) | Low coupling (leans independent) |
|---|---|---|
| **Compilation** | Same compilation unit / build artifact | Separate builds, separate releases |
| **Linking** | Static linking, symbol resolution | Runtime loading, process boundary |
| **Memory** | Shared address space and objects | Separate address spaces |
| **Data** | Shared internal structures, private protocol | Standard protocols, serialization boundary |

High coupling on all four dimensions indicates an almost certain derivative work; low
coupling on all four usually indicates independence. A mixed result is indeterminate.

---

## 1. Dynamic linking of an AGPL library

```
client program ──dlopen/dynamic link──> libxxx.so (AGPL)
```

**Verdict**: ⚠️ **Very likely a derivative work**

**Reasoning**: The LGPL provides a dynamic-linking exemption; the **AGPL does not**.
The AGPL examines whether the parts are "intimate", and dynamic linking still shares
address space, symbols, and data structures.

**Risk**: High. This is the single most frequently encountered error, usually
because GPL/LGPL intuition is applied to the AGPL.

**Remedy**: a separate process, or a commercial license.

---

## 2. Static linking

```
client code + AGPL code ──compile──> one executable
```

**Verdict**: ❌ **Derivative work**

Same compilation unit, same executable. Not disputed.

**Remedy**: none technical. Open-sourcing of the work, replacement of the library, or
a commercial license.

---

## 3. Separate process with a command-line interface

```
client program ──fork/exec + argv──> agpl-tool
```

**Verdict**: ✅ **Usually not a derivative work**

A clean process boundary, a standard operating-system interface, and no shared
memory. This is the safest integration pattern.

**Cautions**:
- If internal data structures are exchanged over stdin/stdout rather than
  user-visible text, coupling increases.
- If `agpl-tool` is a thin shell and the real logic resides in the integrating
  program, the arrangement may be treated as circumvention.
- AGPL obligations for `agpl-tool` itself remain where that tool is distributed.

---

## 4. Separate process with HTTP or gRPC

**Verdict**: ⚠️ **Usually not, but contested**

A network boundary, a standard protocol, and a serialization boundary provide three
layers of separation. The contested point is the "intimate" criterion: where the two
services must be deployed together, share configuration, or share internal database
schemas, they may be treated as one work.

**Recommendations**:
- Deployments and upgrade cycles should be kept independent.
- Standard protocols (HTTP/JSON, gRPC/protobuf) should be used in place of private
  binary protocols.
- Internal tables in a database schema should not be shared.
- The boundary should be documented explicitly.

---

## 5. In-process plugin

```
client program ──dlopen / classloader──> AGPL plugin
```

**Verdict**: ❌ **Derivative work**

Same process, same address space, shared symbols. The same analysis applies in the
reverse direction: where the main program is AGPL, closed-source plugins are likewise
derivatives.

---

## 6. Microservices and containers

```
┌─────────────┐   ┌─────────────┐
│ client svc  │   │ AGPL svc    │
│ (closed)    │──>│ (container) │
└─────────────┘   └─────────────┘
```

**Verdict**: ✅ **Usually not**

Separate deployment units, processes, filesystems, and network communication.
Container isolation is a favorable signal but **not decisive**; what matters is
whether code and build are shared.

**Red lines**:
- ❌ one Dockerfile building both
- ❌ one git repo released together
- ❌ shared memory/files for internal structures
- ✅ separate builds, separate releases, API communication

---

## 7. Frontend with an AGPL backend

**Verdict**: ⚠️ **The most contested combination in AGPL**

| Reading | Reasoning | Result |
|---|---|---|
| **Permissive** | The frontend is a separate program over standard HTTP | Frontend may stay closed |
| **Moderate** | Frontend and backend are two parts of one product | Frontend should be open |
| **Strict** | Users interact through the frontend, so Section 13 covers the whole product | Frontend should be open |

**Risk**: **High.** This architecture is the most likely to draw a claim.

**Recommendations**:
1. A generic SPA containing no backend-specific logic and independently replaceable →
   independence may be argued, subject to documentation.
2. Shared type definitions or shared code built together → treat as one work.
3. **Where the position is uncertain, release the whole work under the AGPL or obtain
   a commercial license.** The question should not be left to chance.

---

## 8. Build-time tooling (CI and development tools)

**Verdict**: ✅ **Usually not**

Tool input and output are not a derivative work. This is an extension of the rule
that output is not covered.

**Cautions**: where the tool is distributed, AGPL distribution obligations apply.
Where the output embeds the tool's own runtime or template code, the case is analyzed
individually.

---

## 9. Code generators

**Verdict**: ⚠️ **Depends on whether the output embeds the generator's expression**

- Pure mechanical transformation (structure determined by input) → usually not a
  derivative.
- Output containing substantial fixed text or code from the generator → may be a
  derivative.

**Recommendation**: the output should be inspected for large blocks originating in
the generator.

---

## 10. Embedded systems and firmware

**Verdict**: ❌ **Distribution plus Installation Information**

Shipping is distribution (Section 6). Where the device is a User Product, Installation
Information is also required (anti-Tivoization).

**Risk**: **Extremely high.** This is the heaviest obligation set in the AGPL.

**Checklist**:
- [ ] Provide the Corresponding Source
- [ ] Provide Installation Information: flashing method, signing keys, unlock procedure
- [ ] Verify that users can **technically** install modified versions
- [ ] The bootloader must not be locked, or an official unlock path must be provided
- [ ] Display Appropriate Legal Notices in the UI

**Where these requirements cannot be met**: replacement of the component, or a
commercial license. Supplying the source does not constitute compliance; Section 6
requires the ability to install.

---

## 11. Shared database

**Verdict**: ✅ **Usually not**

Sharing data is not sharing code. Coupling increases where the services share internal
table structures and depend on each other's write ordering, but that is still usually
not a derivative work.

---

## 12. Serverless and FaaS

**Verdict**: ⚠️ **Depends on the layer**

- AGPL code invoked as a **separate process** → usually not a derivative.
- AGPL code **packaged into the function bundle** (same deployment unit) → derivative.

**Recommendation**: the assembly of the deployment package should be inspected.
Anything in the same zip file or layer is treated as a derivative.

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
| 7. Frontend + backend | ⚠️ Most contested | **High** | Open-source all, or obtain |
| 8. Build tooling | ✅ Usually no | Low | — |
| 9. Code generator | ⚠️ Depends | Medium | Inspect output |
| 10. Embedded firmware | ❌ Distribution + info | **Extreme** | Open-source all, or obtain |
| 11. Shared DB | ✅ Usually no | Low | — |
| 12. Serverless | ⚠️ Depends | Medium | Separate deployment |

## Decision order

1. **Whether the architecture can be changed to a clearly safe pattern** (separate
   process plus standard protocol) — less costly than any legal analysis.
2. **Whether the whole work can be open-sourced** — the AGPL permits commercial use.
3. **Otherwise, obtain a commercial license.** — the only remaining lawful path.
4. **The question must not be left to a reading of "probably not."** The downside is
   an entire product line.
