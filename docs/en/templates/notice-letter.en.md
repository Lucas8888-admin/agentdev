# Template: Compliance Notice Letter

> Send where AGPL-3.0 is violated. **The tone should be professional, not threatening**;
> most violations arise from ignorance rather than malice.

```
Subject: [Compliance Notice] AGPL-3.0 compliance of <product> regarding <project>

Dear Sir or Madam,

We are the maintainers of <project> (<repo URL>). It has come to our attention that
<product> (<URL>) uses code from our project without fulfilling the obligations of the
GNU Affero General Public License v3.0.

## Observations

1. <fact, with evidence>
   e.g. The Docker image <image:tag> contains our file `<path>`, identical to
   upstream version <version>.

2. <fact>
   e.g. The product interface provides no means to obtain the Corresponding Source.

## Relevant provisions

- AGPL-3.0 Section 13: where a modified version supports remote interaction over a
  network, users must be offered the opportunity to receive the Corresponding Source
  prominently.
- AGPL-3.0 Section 6: where object code is conveyed, the machine-readable
  Corresponding Source must be conveyed.

## Requested action

We would prefer to resolve this matter cooperatively. One of the following actions
should be taken within 30 days:

1. The complete Corresponding Source should be provided as required by AGPL-3.0
   (preferred);
2. A commercial license should be acquired (where open-sourcing is not feasible);
3. Use of our project should cease.

A reply confirming the action taken is requested. Verification will follow promptly.

Should the observations above be considered incorrect, the details should be provided;
we will review them.

## Note

Under AGPL-3.0 Section 8, where this constitutes the first notice of violation served
by us and the violation is cured within 30 days, the license is permanently reinstated.

Compliant use is greatly preferred to termination.

Yours faithfully,

<name>
Maintainer of <project>
<contact>
<date>
```

## Before sending

- [ ] Facts are accurate (evidence, not inference)
- [ ] The correct sections are cited
- [ ] A clear remediation deadline is given
- [ ] A record of the send time is kept
- [ ] No threatening language is used
- [ ] A communication channel is offered

## After sending

| Time | Action |
|---|---|
| 7 days | If no reply, one reminder is sent |
| 30 days | Where the matter is not remediated, escalate (platform complaint / demand letter) |
| Any time | If a reply arrives, move to negotiation |

**All correspondence should be retained**; it is important evidence in later litigation.
