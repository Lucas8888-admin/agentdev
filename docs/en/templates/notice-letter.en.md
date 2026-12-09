# Template: Compliance Notice Letter

> Send when someone violates AGPL-3.0. **Be professional, not threatening** — most
> violations are ignorance, not malice.

```
Subject: [Compliance Notice] AGPL-3.0 compliance of <product> regarding <project>

Hello,

We are the maintainers of <project> (<repo URL>). We have noticed that <product>
(<URL>) uses code from our project without fulfilling the obligations of the GNU
Affero General Public License v3.0.

## Observations

1. <fact, with evidence>
   e.g. The Docker image <image:tag> contains our file `<path>`, identical to
   upstream version <version>.

2. <fact>
   e.g. The product interface provides no means to obtain the Corresponding Source.

## Relevant provisions

- AGPL-3.0 Section 13: if a modified version supports remote interaction over a
  network, you must offer users the opportunity to receive the Corresponding Source
  prominently.
- AGPL-3.0 Section 6: when conveying object code, you must convey the machine-readable
  Corresponding Source.

## Requested action

We would prefer to resolve this cooperatively. Please take one of the following
actions within 30 days:

1. Provide the complete Corresponding Source as required by AGPL-3.0 (preferred);
2. Contact us to purchase a commercial license (if open-sourcing is not feasible);
3. Cease use of our project.

Please reply to confirm once you have taken action. We will verify promptly.

If you believe our observations are incorrect, please let us know the details — we
are happy to review.

## Note

Under AGPL-3.0 Section 8, if this is your first notice of violation from us and you
cure the violation within 30 days, your license is permanently reinstated.

We would much rather see compliant use than termination.

Regards,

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
- [ ] No threatening language
- [ ] A communication channel is offered

## After sending

| Time | Action |
|---|---|
| 7 days | If no reply, send one reminder |
| 30 days | If not remediated, escalate (platform complaint / demand letter) |
| Any time | If they reply, move to negotiation |

**Keep all correspondence** — it is important evidence in later litigation.
